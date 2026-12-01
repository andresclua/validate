import { isNumber } from "@js/utils/isNumber.js";
import { handleDebug, handleValidationResult } from "@js/utils/helper.js";

/**
 * Validates the value of an `<input type="range">`.
 * Reuses `isNumber` for required / valid number / min / max and adds `step`.
 *
 * @param {Object} options - Configuration parameters for the validation.
 * @param {string|number} options.element - The range value (`input.value`).
 * @param {Object} [options.config={}] - Configuration object for custom validation.
 * @param {boolean} [options.config.required=false] - Whether the value is required.
 * @param {number} [options.config.min] - Minimum value required (can be stricter than the HTML `min`).
 * @param {number} [options.config.max] - Maximum value required.
 * @param {number} [options.config.step] - The value must be `min + n * step` (`min` defaults to 0).
 * @param {Object} [options.config.customMessage] - Custom error messages: `required`, `invalid`, `min`, `max`, `step`.
 * @param {Function} [options.config.customValidation] - Receives the number, runs after every other rule.
 *   - Should return an object: `{ isValid: boolean, errorMessage: string }`.
 * @param {Function|null} [options.callback=null] - Callback function to handle the validation result.
 * @param {boolean} [options.debug=false] - If true, enables debug mode to log additional information.
 *
 * @returns {Object} - Validation result object:
 *   - `isValid`: `true` if the value passes validation, otherwise `false`.
 *   - `errorMessage`: Error message if validation fails, otherwise `null`.
 *
 * @example
 * // HTML range is 500–5000, but at least 2000 is required
 * isRange({ element: slider.value, config: { min: 2000, max: 5000, step: 100 } });
 */
export function isRange({ element, config = {}, callback = null, debug = false }) {
    const { step, customValidation, customMessage = {} } = config;
    const stepBase = config.min ?? 0;

    // required / valid number / min / max (custom validation runs later, after step)
    let result = isNumber({ element, config: { ...config, customValidation: undefined } });

    // step, counted from min. The tolerance keeps float steps like 0.1 from failing
    if (result.isValid && step > 0 && element !== "" && element !== null && element !== undefined) {
        const steps = (Number(element) - stepBase) / step;
        if (Math.abs(steps - Math.round(steps)) > 1e-9) {
            result = {
                isValid: false,
                errorMessage: customMessage.step || `The value must be a multiple of ${step}, counting from ${stepBase}.`,
            };
        }
    }

    if (result.isValid && typeof customValidation === "function") {
        const customResult = customValidation(Number(element));
        if (!customResult.isValid) {
            result = { isValid: false, errorMessage: customResult.errorMessage };
        }
    }

    handleDebug({ element, config, result, debug });
    return handleValidationResult(result, callback);
}
