import React from 'react'

interface SectionTitleProps {
    section: { label: string; icon: React.ReactNode }
}

/** The semantic h2 heading shared by every landing-page section. */
const SectionTitle = ({ section }: SectionTitleProps) => (
    <h2 className="section-title h2 bold">
        {section.label}
        {section.icon}
    </h2>
)

export default SectionTitle
