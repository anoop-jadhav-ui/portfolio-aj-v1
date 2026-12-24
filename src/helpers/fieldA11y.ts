export const fieldErrorId = (fieldId: string) => `${fieldId}-error`

/** Accessibility attributes that tie a required input to its inline error. */
export const fieldA11y = (fieldId: string, error?: string) => ({
    id: fieldId,
    'aria-required': true as const,
    'aria-invalid': error ? (true as const) : undefined,
    'aria-describedby': error ? fieldErrorId(fieldId) : undefined,
})
