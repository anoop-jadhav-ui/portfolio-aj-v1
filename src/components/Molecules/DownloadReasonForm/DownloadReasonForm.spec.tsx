import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import React from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import LocalAlertBannerProvider from '../../../context/LocalAlertBannerContext'
import axiosInstance from '../../../helpers/axios'
import TranslationSeed from '../../../testUtils/TranslationSeed'
import DownloadReasonForm from './DownloadReasonForm'

vi.mock('../../../helpers/axios')

const mockOnDownload = vi.fn()
const mockOnCloseDialog = vi.fn()

const ComponentUnderTest = () => {
    return (
        <LocalAlertBannerProvider>
            <TranslationSeed>
                <DownloadReasonForm
                    onDownload={mockOnDownload}
                    closeDialog={mockOnCloseDialog}
                />
            </TranslationSeed>
        </LocalAlertBannerProvider>
    )
}

describe('<DownloadReasonForm/>', () => {
    afterEach(() => {
        vi.clearAllMocks()
    })

    it('shows translated validation errors without starting a download', async () => {
        render(<ComponentUnderTest />)

        fireEvent.click(screen.getByRole('button', { name: /Download/i }))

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
        expect(mockOnDownload).not.toHaveBeenCalled()
        expect(mockOnCloseDialog).not.toHaveBeenCalled()
    })

    it('shows success banner after successful submission and close the dialog', async () => {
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

        fireEvent.click(screen.getByRole('button', { name: /Download/i }))

        await waitFor(() =>
            expect(screen.getByTestId('banner')).toBeInTheDocument()
        )

        expect(screen.getByTestId('banner')).toHaveTextContent(
            /Message sent successfully/i
        )

        expect(mockOnDownload).toBeCalled()
        expect(mockOnCloseDialog).toBeCalled()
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
        fireEvent.click(screen.getByRole('button', { name: /Download/i }))

        await waitFor(() =>
            expect(screen.getByTestId('banner')).toBeInTheDocument()
        )

        expect(screen.getByTestId('banner')).toHaveTextContent(
            /Sorry, we couldn't send your message. Please try again later./i
        )

        expect(mockOnDownload).not.toBeCalled()
        expect(mockOnCloseDialog).not.toBeCalled()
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
        fireEvent.click(screen.getByRole('button', { name: /Download/i }))

        await waitFor(() =>
            expect(screen.getByTestId('banner')).toBeInTheDocument()
        )

        expect(screen.getByTestId('banner')).toHaveTextContent(
            /Sorry, we couldn't send your message. Please try again later./i
        )
    })
})
