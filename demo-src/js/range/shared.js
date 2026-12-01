import { isRange } from '@andresclua/validate'
import '../layout.js'
import '../../scss/demo.scss'

// Wires the two playground sliders every range page has: "input-*" validates while
// dragging, "submit-*" validates when the Validate button is clicked.
export function setupRangePage(config) {
    document.addEventListener('DOMContentLoaded', () => {
        const parts = (prefix) => ({
            input: document.getElementById(`${prefix}-range`),
            wrapper: document.getElementById(`${prefix}-wrapper`),
            title: document.getElementById(`${prefix}-title`),
            error: document.getElementById(`${prefix}-error`),
        })
        const live = parts('input')
        const onSubmit = parts('submit')

        const validate = ({ input, wrapper, error }) => {
            const result = isRange({ element: input.value, config })
            wrapper.classList.toggle('c--form-range-a--valid', result.isValid)
            wrapper.classList.toggle('c--form-range-a--error', !result.isValid)
            error.textContent = result.errorMessage ?? ''
        }

        live.input.addEventListener('input', () => {
            live.title.textContent = live.input.value
            validate(live)
        })
        onSubmit.input.addEventListener('input', () => { onSubmit.title.textContent = onSubmit.input.value })
        document.getElementById('validate-btn').addEventListener('click', () => validate(onSubmit))

        document.getElementById('reset-btn').addEventListener('click', () => {
            ;[live, onSubmit].forEach(({ input, wrapper, title, error }) => {
                input.value = input.defaultValue
                title.textContent = input.value
                wrapper.classList.remove('c--form-range-a--error', 'c--form-range-a--valid')
                error.textContent = ''
            })
        })
    })
}
