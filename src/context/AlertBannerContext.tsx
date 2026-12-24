import React, { useContext } from 'react'
import Banner from '../components/Atoms/Banner/Banner'
import {
    AlertBannerState,
    useAlertBannerState,
} from '../hooks/useAlertBannerState'

export type { AlertType } from '../hooks/useAlertBannerState'

export const AlertBannerContext = React.createContext<AlertBannerState>({
    isAlertBannerVisible: false,
    type: 'info',
    message: '',
} as AlertBannerState)

const AlertBannerProvider = ({ children }: { children: React.ReactNode }) => {
    const alertBanner = useAlertBannerState()

    return (
        <AlertBannerContext.Provider value={alertBanner}>
            <Banner />
            {children}
        </AlertBannerContext.Provider>
    )
}

export default AlertBannerProvider
export const useAlertBanner = () => useContext(AlertBannerContext)
