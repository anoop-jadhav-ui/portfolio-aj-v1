import './Projects.css'

import React, { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useProfileDataContext } from '../../../context/ProfileDataContext'
import ProjectCard from '../../Molecules/ProjectCard/ProjectCard'
import { sectionDetails } from '../../Molecules/LeftPane/leftPaneData'
import SectionTitle from '../../Atoms/SectionTitle/SectionTitle'
import SectionWrapper from '../../Molecules/SectionWrapper/SectionWrapper'

function Projects() {
    const {
        profileData: { projects },
    } = useProfileDataContext()

    const { t } = useTranslation()

    const sortedProjects = useMemo(() => {
        return projects.sort((a, b) => a.priority - b.priority)
    }, [projects])

    return (
        <>
            <SectionTitle section={sectionDetails.projects} />
            <div className="subsection project-section-body">
                {sortedProjects.map((projectDetails) => {
                    return (
                        <ProjectCard
                            key={projectDetails.projectName}
                            projectDetails={projectDetails}
                        />
                    )
                })}
            </div>
        </>
    )
}

export default SectionWrapper(Projects, sectionDetails.projects.class)
