import { Download } from 'lucide-react'
import React, { useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { downloadCV } from '../../../helpers/downloadCV'
import Button from '../../Atoms/Button/Button'
import Header from '../../Molecules/Header/Header'
import styles from './DownloadCVPage.module.css'

const DownloadCVPage = () => {
    const { t } = useTranslation()
    const [isDownloading, setDownloading] = useState(false)
    const [downloadError, setDownloadError] = useState(false)
    const startDownload = useCallback(async () => {
        setDownloading(true)
        setDownloadError(false)
        try {
            await downloadCV()
        } catch (error) {
            console.error('Error downloading CV:', error)
            setDownloadError(true)
        } finally {
            setDownloading(false)
        }
    }, [])

    useEffect(() => {
        void startDownload()
    }, [startDownload])

    return (
        <>
            <Header />
            <main
                className={styles.pageContent}
                id="portfolio-content"
                tabIndex={-1}
            >
                <h1>{t('portfolio.resumeTitle')}</h1>
                <p>{t('portfolio.resumeDescription')}</p>
                {downloadError && (
                    <p role="alert">{t('portfolio.resumeError')}</p>
                )}
                <Button
                    onClick={startDownload}
                    disabled={isDownloading}
                    variant="brand"
                    endIcon={<Download />}
                    label={t('button.downloadCv')}
                />
            </main>
        </>
    )
}

export default DownloadCVPage
