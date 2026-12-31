import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'
import Loader from './Loader'

describe('Loader', () => {
    it('gives each instance its own mask ids so they cannot clip each other', () => {
        const { container } = render(
            <>
                <Loader />
                <Loader variant="panel" />
            </>
        )
        const logos = [...container.querySelectorAll('.loader-logo svg')]
        const ids = logos.flatMap((svg) =>
            [...svg.querySelectorAll('mask')].map((mask) => mask.id)
        )

        expect(logos).toHaveLength(2)
        expect(new Set(ids).size).toBe(ids.length)
        logos.forEach((svg) => {
            const masked = [...svg.querySelectorAll('[mask]')]
            expect(masked.length).toBeGreaterThan(0)
            masked.forEach((path) => {
                const target = path.getAttribute('mask')!.slice(5, -1)
                expect(svg.querySelector(`mask[id="${target}"]`)).not.toBeNull()
            })
        })
    })
})
