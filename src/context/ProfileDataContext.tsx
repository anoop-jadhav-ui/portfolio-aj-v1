import React, {
    createContext,
    lazy,
    useContext,
    useEffect,
    useMemo,
    useState,
} from 'react'
import getFilteredLeftPaneData, {
    LeftPaneMenuItem,
} from '../components/Molecules/LeftPane/leftPaneData'
import { initialProfileData } from '../helpers/defaultValues'
import fetchProfileData from '../helpers/fetchProfileData'
import holdLoader from '../helpers/holdLoader'
import { ProfileData } from '../types/profileDataTypes'

interface ProfileDataContextType {
    profileData: ProfileData
    leftPaneData: Array<LeftPaneMenuItem>
    isLoadingProfile: boolean
}
type ProfileDataContextProps = {
    children: React.ReactNode
}
const defaultGobalContext: ProfileDataContextType = {
    profileData: initialProfileData,
    leftPaneData: [],
    isLoadingProfile: true,
}

const ProfileDataContext =
    createContext<ProfileDataContextType>(defaultGobalContext)
export const useProfileDataContext = () => useContext(ProfileDataContext)

const MinimumLoaderTimeContext = createContext<React.ComponentType>(() => null)
// Rendering this component suspends until the minimum loader time is up.
export const useMinimumLoaderTime = () => useContext(MinimumLoaderTimeContext)

export const ProfileDataContextProvider = ({
    children,
}: ProfileDataContextProps) => {
    const [profileData, setProfileData] =
        useState<ProfileData>(initialProfileData)
    const [isLoadingProfile, setLoadingProfile] = useState(true)
    // Created here, above the router, so the wait happens once per visit rather
    // than on every return to Home. The timer runs alongside loading.
    const [MinimumLoaderTime] = useState(() => {
        const elapsed = holdLoader()
        return lazy(() => elapsed.then(() => ({ default: () => null })))
    })
    const leftPaneData = useMemo(
        () => getFilteredLeftPaneData(profileData.appFeatureAvailability),
        [profileData]
    )

    useEffect(() => {
        let active = true
        fetchProfileData().then((profileData) => {
            if (!active) return
            setProfileData(profileData)
            setLoadingProfile(false)
        })
        return () => {
            active = false
        }
    }, [])

    return (
        <ProfileDataContext.Provider
            value={{
                profileData,
                leftPaneData,
                isLoadingProfile,
            }}
        >
            <MinimumLoaderTimeContext.Provider value={MinimumLoaderTime}>
                {children}
            </MinimumLoaderTimeContext.Provider>
        </ProfileDataContext.Provider>
    )
}
