import React, {
    createContext,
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

export const ProfileDataContextProvider = ({
    children,
}: ProfileDataContextProps) => {
    const [profileData, setProfileData] =
        useState<ProfileData>(initialProfileData)
    const [isLoadingProfile, setLoadingProfile] = useState(true)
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
            {children}
        </ProfileDataContext.Provider>
    )
}
