import * as matchers from '@testing-library/jest-dom/matchers'
import { expect } from 'vitest'

if (typeof window !== 'undefined') {
    await import('vitest-canvas-mock')
}

expect.extend(matchers)
