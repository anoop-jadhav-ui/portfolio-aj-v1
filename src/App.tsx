import './translations/i18next-config' // This import should be always at the top of the file

import Clarity from '@microsoft/clarity'
import React, { type ComponentType, lazy, Suspense, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import PageScrollProgressBar from 'react-page-scroll-progress-bar'
import { Route, Routes } from 'react-router'
import ErrorBoundary from './components/Molecules/ErrorBoundary/ErrorBoundary'
import LandingPage from './components/Pages/LandingPage/LandingPage'
import AlertBannerProvider from './context/AlertBannerContext'
import { ROUTES } from './utils/routes'

// The decorative WebGL backdrop loads after the content so it never blocks it,
// and a failed chunk load must not replace the page with the error screen.
const Stars = lazy<ComponentType>(() =>
    import('./components/Molecules/Stars/Stars').catch(() => ({
        default: () => null,
    }))
)

const PageNotFoundRedirect = lazy(
    () =>
        import('./components/Organisms/PageNotFoundRedirect/PageNotFoundRedirect')
)
const DownloadCVPage = lazy(
    () => import('./components/Pages/DownloadCVPage/DownloadCVPage')
)
const NotFoundPage = lazy(
    () => import('./components/Pages/NotFoundPage/NotFoundPage')
)

Clarity.init(import.meta.env.VITE_CLARITY_ID)

export const App = () => {
    const { t } = useTranslation()
    const AppRef = useRef<HTMLDivElement>(null)

    return (
        <ErrorBoundary errorMessage={t('pageLoadError')}>
            <AlertBannerProvider>
                <PageScrollProgressBar
                    container={AppRef.current}
                    bgColor="transparent"
                    color="var(--primary-color)"
                />
                <Suspense fallback={null}>
                    <Stars />
                </Suspense>
                <div className="app-container" ref={AppRef}>
                    <Routes>
                        <Route index element={<LandingPage />} />
                        <Route
                            path={ROUTES.DOWNLOAD_CV}
                            element={<DownloadCVPage />}
                        />
                        <Route
                            path={ROUTES.NOT_FOUND}
                            element={<NotFoundPage />}
                        />
                        <Route path="*" element={<PageNotFoundRedirect />} />
                    </Routes>
                </div>
            </AlertBannerProvider>
        </ErrorBoundary>
    )
}

export default App
