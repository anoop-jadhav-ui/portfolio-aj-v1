import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import React from 'react'
import { afterEach, expect, it, vi, describe } from 'vitest'
import AlertBannerProvider from '../../../context/AlertBannerContext'
import axiosInstance from '../../../helpers/axios'
import TranslationSeed from '../../../testUtils/TranslationSeed'
import MessageForm from './MessageForm'

vi.mock('../../../helpers/axios')

const ComponentUnderTest = () => {
    return (
        <AlertBannerProvider>
            <TranslationSeed>
                <MessageForm />
            </TranslationSeed>
        </AlertBannerProvider>
    )
}
describe('<MessageForm/>', () => {
    afterEach(() => {
        vi.clearAllMocks()
    })

    it('shows translated validation errors without sending an empty form', async () => {
        render(<ComponentUnderTest />)

        fireEvent.click(screen.getByRole('button', { name: /Send/i }))

        expect(
            await screen.findByText('Please enter your Full Name')
        ).toBeInTheDocument()
        expect(
            screen.getByText('Please enter your Email Address')
        ).toBeInTheDocument()
        expect(
            screen.getByText('Please enter your Message')
        ).toBeInTheDocument()
        expect(axiosInstance.post).not.toHaveBeenCalled()
    })

    it('ties each validation error to its field for assistive technology', async () => {
        render(<ComponentUnderTest />)

        fireEvent.click(screen.getByRole('button', { name: /Send/i }))

        const nameInput = screen.getByLabelText(/Full Name/i)
        const error = await screen.findByText('Please enter your Full Name')

        expect(nameInput).toBeRequired()
        expect(nameInput).toHaveAttribute('aria-invalid', 'true')
        expect(nameInput).toHaveAccessibleDescription(
            'Please enter your Full Name'
        )
        expect(error).toHaveAttribute('role', 'alert')
        expect(nameInput).toHaveAttribute('autocomplete', 'name')
    })

    it('rejects an invalid email before submitting', async () => {
        render(<ComponentUnderTest />)
        fireEvent.change(screen.getByLabelText(/Full Name/i), {
            target: { value: 'John Doe' },
        })
        fireEvent.change(screen.getByLabelText(/Email Address/i), {
            target: { value: 'not-an-email' },
        })
        fireEvent.change(screen.getByLabelText(/Message/i), {
            target: { value: 'Hello, world!' },
        })

        fireEvent.click(screen.getByRole('button', { name: /Send/i }))

        expect(
            await screen.findByText('Email address must be a valid address')
        ).toBeInTheDocument()
        expect(axiosInstance.post).not.toHaveBeenCalled()
    })

    it('shows success banner after successful submission', async () => {
        vi.spyOn(axiosInstance, 'post').mockResolvedValue({
            data: { msg: 'success' },
        })
        render(<ComponentUnderTest />)

        fireEvent.change(screen.getByLabelText(/Full Name/i), {
            target: { value: 'John Doe' },
        })
        fireEvent.change(screen.getByLabelText(/Email Address/i), {
            target: { value: 'john@example.com' },
        })
        fireEvent.change(screen.getByLabelText(/Message/i), {
            target: { value: 'Hello, world!' },
        })

        fireEvent.click(screen.getByRole('button', { name: /Send/i }))

        await waitFor(() =>
            expect(screen.getByTestId('banner')).toBeInTheDocument()
        )

        expect(screen.getByTestId('banner')).toHaveTextContent(
            /Message sent successfully/i
        )
    })

    it('shows error banner after failed submission', async () => {
        vi.spyOn(axiosInstance, 'post').mockResolvedValue({
            data: { msg: 'fail' },
        })

        render(<ComponentUnderTest />)

        fireEvent.change(screen.getByLabelText(/Full Name/i), {
            target: { value: 'John Doe' },
        })
        fireEvent.change(screen.getByLabelText(/Email Address/i), {
            target: { value: 'john@example.com' },
        })
        fireEvent.change(screen.getByLabelText(/Message/i), {
            target: { value: 'Hello, world!' },
        })
        fireEvent.click(screen.getByRole('button', { name: /Send/i }))

        await waitFor(() =>
            expect(screen.getByTestId('banner')).toBeInTheDocument()
        )

        expect(screen.getByTestId('banner')).toHaveTextContent(
            /Sorry, we couldn't send your message. Please try again later./i
        )
    })

    it('shows error banner after api fails', async () => {
        vi.spyOn(axiosInstance, 'post').mockRejectedValue('Error')

        render(<ComponentUnderTest />)

        fireEvent.change(screen.getByLabelText(/Full Name/i), {
            target: { value: 'John Doe' },
        })
        fireEvent.change(screen.getByLabelText(/Email Address/i), {
            target: { value: 'john@example.com' },
        })
        fireEvent.change(screen.getByLabelText(/Message/i), {
            target: { value: 'Hello, world!' },
        })
        fireEvent.click(screen.getByRole('button', { name: /Send/i }))

        await waitFor(() =>
            expect(screen.getByTestId('banner')).toBeInTheDocument()
        )

        expect(screen.getByTestId('banner')).toHaveTextContent(
            /Sorry, we couldn't send your message. Please try again later./i
        )
    })
})
