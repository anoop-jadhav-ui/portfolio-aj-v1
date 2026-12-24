import React from 'react'
import { useTranslation } from 'react-i18next'
import { useProfileDataContext } from '../../../context/ProfileDataContext'
import { sectionDetails } from '../../Molecules/LeftPane/leftPaneData'
import SectionTitle from '../../Atoms/SectionTitle/SectionTitle'
import SectionWrapper from '../../Molecules/SectionWrapper/SectionWrapper'

function Hobbies() {
    const {
        profileData: { hobbies },
    } = useProfileDataContext()
    const { t } = useTranslation()
    return (
        <>
            <SectionTitle section={sectionDetails.hobbies} />
            <div className="subsection">
                {hobbies.map((hobby) => {
                    return (
                        <div className="subsection-data" key={hobby.name}>
                            <h3 className="h3 grey1 bold">{hobby.name}</h3>
                            <div className="mt-2 grey-1 body-text">
                                {hobby.summary}
                            </div>
                        </div>
                    )
                })}
            </div>
        </>
    )
}

export default SectionWrapper(Hobbies, sectionDetails.hobbies.class)
