import './Certifications.css'

import { ExternalLink } from 'lucide-react'
import React from 'react'
import { useProfileDataContext } from '../../../context/ProfileDataContext'
import { CertificateDetails } from '../../../types/profileDataTypes'
import { sectionDetails } from '../../Molecules/LeftPane/leftPaneData'
import SectionTitle from '../../Atoms/SectionTitle/SectionTitle'
import SectionWrapper from '../../Molecules/SectionWrapper/SectionWrapper'

const Certifications = () => {
    const {
        profileData: { certifications },
    } = useProfileDataContext()
    return (
        <>
            <SectionTitle section={sectionDetails.certifications} />
            <div className="subsection certifications-content">
                {certifications.map((certificateDetail: CertificateDetails) => {
                    return (
                        <div
                            className="subsection-data"
                            key={certificateDetail.name}
                        >
                            <h3 className="grey1 bold h3" data-testid="name">
                                <a
                                    href={certificateDetail.urlToCertificate}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="certificate-link"
                                >
                                    <span>{certificateDetail.name}</span>
                                    <ExternalLink
                                        size="1rem"
                                        aria-hidden="true"
                                    />
                                </a>
                            </h3>
                            <div className="body-text certificate-issuer">
                                {certificateDetail.summary}
                            </div>
                        </div>
                    )
                })}
            </div>
        </>
    )
}

export default SectionWrapper(
    Certifications,
    sectionDetails.certifications.class
)
