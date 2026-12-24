import { useCallback, useMemo, useState } from 'react'

export type AlertType = 'success' | 'info' | 'error'

export interface AlertBannerState {
    isAlertBannerVisible: boolean
    type: AlertType
    message: string
    showAlertBanner: (type: AlertType, message: string) => void
    hideAlertBanner: () => void
}

/** State machine shared by the global and the dialog-scoped alert banners. */
export const useAlertBannerState = (): AlertBannerState => {
    const [isAlertBannerVisible, setVisible] = useState(false)
    const [type, setType] = useState<AlertType>('info')
    const [message, setMessage] = useState('')

    const showAlertBanner = useCallback(
        (nextType: AlertType, nextMessage: string) => {
            setVisible(true)
            setType(nextType)
            setMessage(nextMessage)
        },
        []
    )

    const hideAlertBanner = useCallback(() => setVisible(false), [])

    return useMemo(
        () => ({
            isAlertBannerVisible,
            type,
            message,
            showAlertBanner,
            hideAlertBanner,
        }),
        [isAlertBannerVisible, type, message, showAlertBanner, hideAlertBanner]
    )
}
