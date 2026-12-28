import './Certifications.css'

import { ExternalLink } from 'lucide-react'
import React from 'react'
import { useProfileDataContext } from '../../../context/ProfileDataContext'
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
            <ul className="subsection certifications-content" role="list">
                {certifications.map(({ name, summary, urlToCertificate }) => (
                    <li className="certificate-item" key={name}>
                        <a
                            href={urlToCertificate}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="certificate-link"
                        >
                            <div className="certificate-details">
                                <h3
                                    className="h3 bold certificate-title"
                                    data-testid="name"
                                >
                                    {name}
                                </h3>
                                <p className="certificate-issuer">{summary}</p>
                            </div>
                            <ExternalLink
                                aria-hidden="true"
                                className="reveal-link-icon"
                                size={20}
                            />
                        </a>
                    </li>
                ))}
            </ul>
        </>
    )
}

export default SectionWrapper(
    Certifications,
    sectionDetails.certifications.class
)
