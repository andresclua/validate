# isRange — design (short)

**Date:** 2026-12-01
**Status:** Approved by the user in conversation

## Intent
A validator for the native `<input type="range">` (single thumb, like Bootstrap's `form-range`), so range sliders work with the same API as the other validators and with `Form`.

## Goals
- `isRange({ element, config, callback, debug })` -> `{ isValid, errorMessage }`.
- Rules: `required`, `min`, `max`, `step`, `customMessage`, `customValidation`.
- Works with `Form` using `validationFunction: 'isRange'`.
- While dragging, `Form` keeps `__title` in sync and calls a per-field hook `onInput({ value, element, event })` on every `input` event (e.g. an "in progress" state). Independent of `on`; runs before validation.
- New BEM component `c--form-range-a` with `__item` (the input) and `__title` (live value).

## Non-goals
- Dual-thumb (from/to) ranges.
- "Touched" detection (would need `Form` to pass the element, not the value).
- Custom thumb/track CSS per browser (use `accent-color`).

## Approaches
- **A. Thin wrapper over `isNumber` + `step` check** — chosen. Shortest diff, no duplicated logic. Trade-off: coupled to `isNumber` messages.
- B. Standalone `isRange` duplicating rules. More self-contained, more code.
- C. A + touched detection. Requires changing how `Form` calls validators; not needed now.

## Design
- `src/js/utils/isRange.js`: calls `isNumber` for required / valid number / `min` / `max` / `customValidation`, then checks `step` (`(value - min) / step` is an integer, with float tolerance; `min` defaults to 0). Default messages in English like the rest.
- `src/js/index.js`: export `isRange`.
- `src/js/utils/Form.js`: register `isRange` in `validators`; add `range: "c--form-range-a"` to `DEFAULT_CLASS_NAMES`; in `updateFieldState`, `input[type=range]` uses the `range` wrapper (closest `.c--form-range-a`), same pattern as file inputs. Overridable via `classNames`. In `initializeFields`, before the `on === null` early return, range inputs get their own `input` listener that writes `input.value` into `.c--form-range-a__title` and calls `field.onInput?.(...)`. Not included: onStart / onEnd (YAGNI until a real case).
- Validate on `input` (a range never blurs while dragging).
- Markup: `.c--form-group-a > label.c--label-a + .c--form-range-a > (input.c--form-range-a__item + span.c--form-range-a__title) + span.c--form-error-a`. Modifiers `--error` / `--valid` on `.c--form-range-a`; `accent-color` follows state. `__title` is documented as "current value".
- Docs: `demo-src/range/{basic,minmax,step,custom-fn}.html` + `demo-src/js/range/*.js`, entry in `nav-config.js`, a case in `examples/`, `Form` page mention, home count ("7" -> "8 validators"), readme and `docs/range.md`.

## Left to the builder
Exact CSS, float tolerance for `step`, demo copy, whether the home slider gets a range card.
