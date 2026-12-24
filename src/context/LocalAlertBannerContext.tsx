import React, { useContext } from 'react'
import {
    AlertBannerState,
    useAlertBannerState,
} from '../hooks/useAlertBannerState'

export const LocalAlertBannerContext = React.createContext<AlertBannerState>({
    isAlertBannerVisible: false,
    type: 'info',
    message: '',
} as AlertBannerState)

const LocalAlertBannerProvider = ({
    children,
}: {
    children: React.ReactNode
}) => {
    const alertBanner = useAlertBannerState()

    return (
        <LocalAlertBannerContext.Provider value={alertBanner}>
            {children}
        </LocalAlertBannerContext.Provider>
    )
}

export default LocalAlertBannerProvider
export const useLocaleAlertBanner = () => useContext(LocalAlertBannerContext)
