import { X } from 'lucide-react'
import React, { useEffect, useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import LocalAlertBannerProvider from '../../../context/LocalAlertBannerContext'
import DownloadReasonForm from '../../Molecules/DownloadReasonForm/DownloadReasonForm'
import './DownloadDialog.css'

type DialogProps = {
    open: boolean
    onClose: () => void
    onDownload: () => Promise<void>
}

const DownloadDialog = ({ open, onClose, onDownload }: DialogProps) => {
    const { t } = useTranslation()
    const dialogRef = useRef<HTMLDialogElement>(null)
    // The dialog mounts when opened, so this is the control that opened it.
    const [opener] = useState(
        () => document.activeElement as HTMLElement | null
    )
    const titleId = useId()
    const descriptionId = useId()

    useEffect(() => {
        if (open) {
            dialogRef.current?.showModal()
        } else {
            dialogRef.current?.close()
        }
    }, [open])

    const closeDialog = () => dialogRef.current?.close()

    return (
        <dialog
            className="dialog"
            ref={dialogRef}
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            onClose={() => {
                dialogRef.current?.close()
                opener?.focus()
                onClose()
            }}
        >
            <header>
                <h2 id={titleId} className="title">
                    {t('downloadDialog.title')}
                </h2>
                <button
                    type="button"
                    className="close-button"
                    aria-label={t('accessibility.closeDialog')}
                    onClick={closeDialog}
                >
                    <X
                        className="close-icon"
                        color="var(--primary-color)"
                        size="1.25rem"
                        aria-hidden="true"
                    />
                </button>
            </header>
            <p id={descriptionId} className="subsection-title body-text">
                {t('downloadDialog.description')}
            </p>
            <LocalAlertBannerProvider>
                <DownloadReasonForm
                    onDownload={onDownload}
                    closeDialog={closeDialog}
                />
            </LocalAlertBannerProvider>
        </dialog>
    )
}

export default DownloadDialog
