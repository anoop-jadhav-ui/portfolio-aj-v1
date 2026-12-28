import './Education.css'

import React from 'react'
import { useProfileDataContext } from '../../../context/ProfileDataContext'
import { sectionDetails } from '../../Molecules/LeftPane/leftPaneData'
import SectionTitle from '../../Atoms/SectionTitle/SectionTitle'
import SectionWrapper from '../../Molecules/SectionWrapper/SectionWrapper'

function Education() {
    const {
        profileData: { education },
    } = useProfileDataContext()
    return (
        <>
            <SectionTitle section={sectionDetails.education} />
            <ul className="subsection education-content" role="list">
                {education.map(({ institute, type, place }) => (
                    <li className="education-item" key={`${institute}-${type}`}>
                        <h3 className="h3 grey1 bold">{type}</h3>
                        <p className="education-details grey5">
                            {institute}
                            {place && `, ${place}`}
                        </p>
                    </li>
                ))}
            </ul>
        </>
    )
}
export default SectionWrapper(Education, sectionDetails.education.class)
