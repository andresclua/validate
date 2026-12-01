import { setupRangePage } from './shared.js'

setupRangePage({
    min: 0,
    max: 100,
    customValidation: (value) => ({
        isValid: value % 2 === 0,
        errorMessage: 'Pick an even number.',
    }),
})
