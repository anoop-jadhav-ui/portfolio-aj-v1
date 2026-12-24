import React from 'react'
import { useTranslation } from 'react-i18next'
import { useProfileDataContext } from '../../../context/ProfileDataContext'
import { sectionDetails } from '../../Molecules/LeftPane/leftPaneData'
import SectionTitle from '../../Atoms/SectionTitle/SectionTitle'
import SectionWrapper from '../../Molecules/SectionWrapper/SectionWrapper'

function Education() {
    const {
        profileData: { education },
    } = useProfileDataContext()
    const { t } = useTranslation()

    return (
        <>
            <SectionTitle section={sectionDetails.education} />
            <div className="subsection education-content">
                {education.map((educationDetail) => {
                    return (
                        <div
                            className="subsection-wrappers"
                            key={`${educationDetail.institute}-${educationDetail.type}`}
                        >
                            <div className="subsection-title uppercase body-text grey5 letterspacing-1">
                                {educationDetail.type}
                            </div>
                            <div className="subsection-data">
                                <span className="h3 grey1 bold">
                                    {educationDetail.institute}
                                </span>
                                <span className="h3 grey5 light">
                                    , {educationDetail.place}
                                </span>
                            </div>
                        </div>
                    )
                })}
            </div>
        </>
    )
}
export default SectionWrapper(Education, sectionDetails.education.class)
