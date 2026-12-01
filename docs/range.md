# isRange

The isRange function validates the value of a native `<input type="range">` (a single-thumb slider). It reuses the numeric rules of `isNumber` and adds a `step` rule, with the same call shape and result object as every other validator.

A range input always has a value, so the useful rules are about *which* values you accept: a minimum or maximum stricter than what the slider physically allows, a step, or your own rule.

# Features
- **Required Validation**: Ensures the value is provided.
- **Min / Max Validation**: The values you accept, which can be stricter than the HTML `min` / `max`.
- **Step Validation**: The value must land on a step, counted from `min`. Float steps are safe.
- **Custom Validation**: Allows user-defined validation rules for advanced scenarios.
- **Debug Mode**: Logs validation details for easier debugging.
- **Callback Support**: Provides a way to handle validation results programmatically.

# Parameters

| **Parameter**       | **Type**              | **Description**                                                                                       |
|---------------------|-----------------------|-------------------------------------------------------------------------------------------------------|
| `element`           | `string \| number`    | The value to validate (`input.value`).                                                                |
| `config`            | `object` (optional)   | An optional object to customize validation behavior.                                                  |
| `required`          | `boolean` (optional)  | Ensures the value is provided. Default: `false`.                                                      |
| `min`               | `number` (optional)   | Minimum value required.                                                                               |
| `max`               | `number` (optional)   | Maximum value required.                                                                               |
| `step`              | `number` (optional)   | The value must be `min + n * step`. When `min` is not set, steps are counted from `0`.                 |
| `customMessage`     | `object` (optional)   | Custom messages for `required`, `invalid`, `min`, `max` and `step`.                                   |
| `customValidation`  | `function` (optional) | Receives the value as a number, runs after every other rule. Returns `{ isValid, errorMessage }`.     |
| `callback`          | `function` (optional) | Called with the validation result.                                                                    |
| `debug`             | `boolean` (optional)  | Logs the element, config and result. Default: `false`.                                                |

> **Keep `min` on the slider's own steps.** `step` is counted from the config `min`, not from the HTML `min`. With `<input type="range" min="500" step="200">` the slider reaches 500, 700, … 2100, 2300; a config of `{ min: 2000, step: 200 }` would expect 2000, 2200, … and reject every value the slider can produce. Pick a config `min` the slider can land on (here 2100), or leave `step` out of the config and let the HTML `step` do the work.

Rules run in this order and stop at the first failure: `required`, valid number, `min`, `max`, `step`, `customValidation`.

# Return Value

The function returns an object with the following properties:

- **`isValid`** (`boolean`):
  `true` if the value passes all validations, otherwise `false`.

- **`errorMessage`** (`string | null`):
  The error message if validation fails. Returns `null` if the value is valid.

# Examples

### Basic Range Validation
```js
const result = isRange({
  element: "42",
});

console.log(result);
// Output:
// { isValid: true, errorMessage: null }
```

### Accepted Range Stricter Than the Slider
```js
// <input type="range" min="500" max="5000">, but at least 2000 is required
const result = isRange({
  element: "1200",
  config: { min: 2000, max: 5000 },
});

console.log(result);
// Output:
// { isValid: false, errorMessage: "The value must be greater than or equal to 2000." }
```

### Step
```js
// Steps are counted from min
isRange({ element: "650", config: { min: 500, step: 100 } });
// { isValid: false, errorMessage: "The value must be a multiple of 100, counting from 500." }

isRange({ element: "700", config: { min: 500, step: 100 } });
// { isValid: true, errorMessage: null }

// Float steps are safe
isRange({ element: "0.3", config: { min: 0, step: 0.1 } });
// { isValid: true, errorMessage: null }
```

### Custom Validation and Messages
```js
const result = isRange({
  element: "37",
  config: {
    min: 0,
    max: 100,
    customMessage: {
      min: "Too low.",
      max: "Too high.",
      step: "Move in steps of 5.",
    },
    customValidation: (value) => ({
      isValid: value % 2 === 0,
      errorMessage: "Pick an even number.",
    }),
  },
});

console.log(result);
// Output:
// { isValid: false, errorMessage: "Pick an even number." }
```

# Markup

The validator never touches the DOM, so the markup is yours. This is the structure the docs and the `Form` helper use:

```html
<div class="c--form-group-a">
  <label class="c--label-a" for="budget">Budget</label>
  <div class="c--form-range-a">
    <input class="c--form-range-a__item" type="range" id="budget" min="500" max="5000" step="100" value="1200">
    <span class="c--form-range-a__title">1200</span>
  </div>
  <span class="c--form-error-a"></span>
</div>
```

| **Class**                  | **Role**                                                             |
|----------------------------|----------------------------------------------------------------------|
| `c--form-range-a`          | Wrapper. Receives the `--error` / `--valid` modifiers.               |
| `c--form-range-a__item`    | The range input.                                                     |
| `c--form-range-a__title`   | The current value, shown next to the slider.                         |

```css
.c--form-range-a { display: flex; align-items: center; gap: 0.875em; padding: 0.5em 0.875em; border: 1px solid #ccc; border-radius: 0.25em; }
.c--form-range-a--error { border-color: red; background: #ffe6e6; }
.c--form-range-a--valid { border-color: green; background: #e6ffe6; }

/* accent-color tints the track and the thumb, no vendor pseudo-elements needed */
.c--form-range-a__item { flex: 1; min-width: 0; accent-color: #333; }
.c--form-range-a--error .c--form-range-a__item { accent-color: red; }
.c--form-range-a--valid .c--form-range-a__item { accent-color: green; }

.c--form-range-a__title { min-width: 4.5ch; text-align: right; font-variant-numeric: tabular-nums; }
```

### Validation While Dragging

A range input does not blur while you drag it, so listen to `input`:

```js
const input = document.querySelector("#budget");
const wrapper = input.closest(".c--form-range-a");
const title = wrapper.querySelector(".c--form-range-a__title");
const error = input.closest(".c--form-group-a").querySelector(".c--form-error-a");

input.addEventListener("input", () => {
  title.textContent = input.value; // live value

  const result = isRange({
    element: input.value,
    config: { min: 2000, max: 5000, step: 100 },
  });

  wrapper.classList.toggle("c--form-range-a--valid", result.isValid);
  wrapper.classList.toggle("c--form-range-a--error", !result.isValid);
  error.textContent = result.errorMessage ?? "";
});
```

# With the Form helper

`Form` knows `isRange` by name. For range inputs it also:

- toggles `--error` / `--valid` on the `c--form-range-a` wrapper (override the class with `classNames.range`),
- keeps `c--form-range-a__title` in sync with the slider,
- calls the field's `onInput({ value, element, event })` on every move of the slider, before validating and whatever `on` is. Use it for an "in progress" state.

```js
import { Form } from "@andresclua/validate";

const slider = document.querySelector("#budget");
const status = document.querySelector("#status");

new Form({
  element: document.querySelector("#contact"),
  submitButtonSelector: "#send",
  fields: [
    {
      element: slider,
      validationFunction: "isRange",
      config: { min: 2000, max: 5000, step: 100 },
      on: "input", // validate while dragging. Use null to validate on submit only
      onInput: ({ value }) => {
        status.textContent = `Adjusting… ${value}`;
      },
    },
  ],
  onSubmit: () => console.log("Form is valid"),
});

// Releasing the thumb is the native "change" event
slider.addEventListener("change", () => {
  status.textContent = `Set to ${slider.value}`;
});
```
