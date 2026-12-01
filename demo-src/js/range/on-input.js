import { Form } from '@andresclua/validate'
import '../layout.js'
import '../../scss/demo.scss'

document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('hook-range')
    const wrapper = document.getElementById('hook-wrapper')
    const status = document.getElementById('hook-status')

    new Form({
        element: document.getElementById('hook-form'),
        submitButtonSelector: '#validate-btn',
        fields: [{
            element: slider,
            validationFunction: 'isRange',
            config: { min: 2000, max: 5000, step: 100 },
            on: null, // validate on submit only
            onInput: ({ value }) => { status.textContent = `Adjusting… ${value}` }, // still runs on every move
        }],
        onSubmit: () => { status.textContent = 'Valid ✓' },
    })

    // Releasing the thumb is the native "change" event
    slider.addEventListener('change', () => { status.textContent = `Set to ${slider.value}` })

    document.getElementById('reset-btn').addEventListener('click', () => {
        slider.value = slider.defaultValue
        document.getElementById('hook-title').textContent = slider.value
        wrapper.classList.remove('c--form-range-a--error', 'c--form-range-a--valid')
        document.getElementById('hook-error').textContent = ''
        status.textContent = 'Drag the slider…'
    })
})
