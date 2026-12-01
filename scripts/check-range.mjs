// Self-check for isRange against the built bundle. Run: npm run build && node scripts/check-range.mjs
import assert from "node:assert/strict";
import { isRange } from "../dist/validate.es.js";

const ok = { isValid: true, errorMessage: null };

// min / max (delegated to isNumber)
assert.deepEqual(isRange({ element: "1200", config: { min: 2000 } }), {
    isValid: false,
    errorMessage: "The value must be greater than or equal to 2000.",
});
assert.equal(isRange({ element: "6000", config: { max: 5000 } }).isValid, false);
assert.deepEqual(isRange({ element: "3500", config: { min: 2000, max: 5000 } }), ok);

// step is counted from min
assert.deepEqual(isRange({ element: "650", config: { min: 500, step: 100 } }), {
    isValid: false,
    errorMessage: "The value must be a multiple of 100, counting from 500.",
});
assert.deepEqual(isRange({ element: "700", config: { min: 500, step: 100 } }), ok);
// step with no min counts from 0
assert.equal(isRange({ element: "30", config: { step: 25 } }).errorMessage, "The value must be a multiple of 25, counting from 0.");
assert.deepEqual(isRange({ element: "50", config: { step: 25 } }), ok);
// float steps are safe
assert.deepEqual(isRange({ element: "0.3", config: { min: 0, step: 0.1 } }), ok);
assert.equal(isRange({ element: "0.35", config: { min: 0, step: 0.1 } }).isValid, false);

// empty value: only fails when required
assert.deepEqual(isRange({ element: "", config: { step: 5 } }), ok);
assert.equal(isRange({ element: "", config: { required: true, step: 5 } }).errorMessage, "The value is required.");

// custom validation: receives a Number, runs last, skipped when an earlier rule failed
let calls = 0;
let received;
const customValidation = (v) => {
    calls++;
    received = v;
    return { isValid: v % 2 === 0, errorMessage: "even" };
};
assert.deepEqual(isRange({ element: "37", config: { customValidation } }), { isValid: false, errorMessage: "even" });
assert.equal(received, 37);
assert.equal(calls, 1);
isRange({ element: "1", config: { min: 10, customValidation } });
isRange({ element: "15", config: { min: 10, step: 10, customValidation } });
assert.equal(calls, 1);

// custom messages
assert.equal(isRange({ element: "650", config: { min: 500, step: 100, customMessage: { step: "Steps of 100." } } }).errorMessage, "Steps of 100.");
assert.equal(isRange({ element: "1", config: { min: 10, customMessage: { min: "Too low." } } }).errorMessage, "Too low.");

// callback receives the result
let cbResult;
const returned = isRange({ element: "5", config: {}, callback: (r) => (cbResult = r) });
assert.deepEqual(cbResult, ok);
assert.deepEqual(returned, ok);

console.log("isRange ok");
