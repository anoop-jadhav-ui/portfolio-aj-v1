import './Skills.css'

import React from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../../Atoms/SectionTitle/SectionTitle'
import SectionVisibilityHOC from '../../Molecules/SectionWrapper/SectionWrapper'
import { skillOptions } from '../../../data/skillOptions'
import SkillPill from '../../Atoms/SkillPill/SkillPill'
import { sectionDetails } from '../../Molecules/LeftPane/leftPaneData'

const Skills = () => {
    const { t } = useTranslation()

    return (
        <>
            <div className="skills-section-header">
                <SectionTitle section={sectionDetails.skills} />
            </div>
            <div className="subsection">
                <div className="subsection-data">
                    <p className="subsection-title body-text">
                        {t('skillsSectionMessage')}
                    </p>
                    <div className="skill-pills">
                        {skillOptions.map((skill) => {
                            return <SkillPill key={skill.id} skill={skill} />
                        })}
                    </div>
                </div>
            </div>
        </>
    )
}

export default SectionVisibilityHOC(Skills, sectionDetails.skills.class)
