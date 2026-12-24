import { Github, Link } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { ProjectDetails } from '../../../types/profileDataTypes'
import Tag from '../../Atoms/Tag/Tag'
import './ProjectCard.css'

const ProjectCard = ({
    projectDetails,
}: {
    projectDetails: ProjectDetails
}) => {
    const { t } = useTranslation()

    return (
        <div className="project-card">
            <div>
                <h3 className="h4 bold">
                    {projectDetails.url ? (
                        <a
                            className="project-link"
                            href={projectDetails.url}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {projectDetails.projectName}
                        </a>
                    ) : (
                        projectDetails.projectName
                    )}
                </h3>
                <div className="tags">
                    {projectDetails.tags?.map((ele, index) => {
                        return <Tag label={ele} key={String(index)} />
                    })}
                </div>
                <div className="description">{projectDetails.description}</div>
            </div>
            <div className="footer">
                <div className="projectlinks">
                    {projectDetails.github && (
                        <a
                            className="link"
                            href={projectDetails.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={t('accessibility.viewSource', {
                                name: projectDetails.projectName,
                            })}
                        >
                            <Github className="contactimg" aria-hidden="true" />
                        </a>
                    )}
                    {projectDetails.url && (
                        <span className="link" aria-hidden="true">
                            <Link className="contactimg" />
                        </span>
                    )}
                </div>
                {/* <div className={`projectstatus ${projectDetails.status}`}>
                    <div className="statuscircle" />
                    <div className="label">{projectDetails.status}</div>
                </div> */}
            </div>
        </div>
    )
}

export default ProjectCard
