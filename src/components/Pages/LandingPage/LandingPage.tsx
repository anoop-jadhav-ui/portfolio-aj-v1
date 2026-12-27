import './LandingPage.css'

import DOMPurify from 'dompurify'
import parse from 'html-react-parser'
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    Github,
    Instagram,
    Linkedin,
    Mail,
    Plus,
} from 'lucide-react'
import moment from 'moment'
import React, { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router'
import { useProfileDataContext } from '../../../context/ProfileDataContext'
import { useRecentArticleContext } from '../../../context/RecentArticleContext'
import { useSectionInViewContext } from '../../../context/SectionInViewContext'
import { skillOptions } from '../../../data/skillOptions'
import { hashnodeBlogUrl } from '../../../helpers/hashnodeApi'
import Loader from '../../Atoms/Loader/Loader'
import DownloadCVButton from '../../Molecules/DownloadCVButton/DownloadCVButton'
import Header from '../../Molecules/Header/Header'
import MessageForm from '../../Molecules/MessageForm/MessageForm'
import ProjectArtwork from '../../Molecules/ProjectArtwork/ProjectArtwork'
import portrait from '/images/portfolio-app-img.webp'

const externalLink = { target: '_blank', rel: 'noopener noreferrer' } as const

export const LandingPage = () => {
    const { t } = useTranslation()
    const { profileData, isLoadingProfile } = useProfileDataContext()
    const { recentArticles, isLoadingArticles } = useRecentArticleContext()
    const { setCurrentSectionInView } = useSectionInViewContext()
    const location = useLocation()
    const {
        appFeatureAvailability: features,
        overview,
        projects,
        experience,
        skills,
        education,
        certifications,
        hobbies,
        contactDetails,
    } = profileData
    const sortedProjects = useMemo(
        () => [...projects].sort((a, b) => a.priority - b.priority),
        [projects]
    )
    const totalYears = useMemo(() => {
        let validDates = 0
        const years = experience.reduce((total, role) => {
            const from = moment(
                role.fromDate,
                ['D MMMM YYYY', 'DD MMMM YYYY', moment.ISO_8601],
                true
            )
            const to =
                role.toDate === 'Present'
                    ? moment()
                    : moment(
                          role.toDate,
                          ['D MMMM YYYY', 'DD MMMM YYYY', moment.ISO_8601],
                          true
                      )
            if (!from.isValid() || !to.isValid() || to.isBefore(from)) {
                console.warn('Invalid experience date range:', role.name)
                return total
            }
            validDates += 1
            return total + to.diff(from, 'years', true)
        }, 0)
        return validDates === experience.length && validDates > 0
            ? Math.floor(years)
            : null
    }, [experience])
    const summary = overview.summary.replace(
        '{totalYearsOfExperience}',
        totalYears === null
            ? t('portfolio.yearsExperience')
            : t('portfolio.years', { count: totalYears })
    )
    const currentRole = experience.find((role) => role.toDate === 'Present')
    const contactTarget = features.getInTouch ? 'getInTouch' : 'contactDetails'

    useEffect(() => {
        if (isLoadingProfile || !location.hash) return
        const frame = requestAnimationFrame(() => {
            const target = document.getElementById(location.hash.slice(1))
            target?.scrollIntoView({ block: 'start' })
            target?.focus({ preventScroll: true })
        })
        return () => cancelAnimationFrame(frame)
    }, [isLoadingProfile, location.hash, location.key])

    useEffect(() => {
        if (isLoadingProfile || typeof IntersectionObserver === 'undefined')
            return
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.find((entry) => entry.isIntersecting)
                if (visible) setCurrentSectionInView(visible.target.id)
            },
            { rootMargin: '-15% 0px -60% 0px' }
        )
        document
            .querySelectorAll('.portfolio-section[id]')
            .forEach((section) => observer.observe(section))
        return () => observer.disconnect()
    }, [isLoadingProfile, features, setCurrentSectionInView])

    return (
        <>
            <Header />
            <main className="portfolio" id="portfolio-content" tabIndex={-1}>
                {isLoadingProfile ? (
                    <div className="portfolio-loading">
                        <Loader message={t('loadingProfile')} />
                    </div>
                ) : (
                    <>
                        {(features.overview || features.summary) && (
                            <section
                                className="portfolio-hero portfolio-section"
                                id="summary"
                                aria-labelledby="hero-title"
                                tabIndex={-1}
                            >
                                <div className="hero-copy">
                                    <h1 id="hero-title">
                                        {overview.name}
                                        <span className="hero-period">.</span>
                                    </h1>
                                    {features.overview && (
                                        <p className="hero-role">
                                            <span className="role-line" />
                                            {overview.title}
                                        </p>
                                    )}
                                    {features.summary && (
                                        <div className="hero-description">
                                            {parse(DOMPurify.sanitize(summary))}
                                        </div>
                                    )}
                                    <div className="hero-actions">
                                        {features.projects && (
                                            <a
                                                className="gallery-button"
                                                href="#projects"
                                            >
                                                {t('portfolio.exploreWork')}
                                                <ArrowDown
                                                    size={18}
                                                    aria-hidden="true"
                                                />
                                            </a>
                                        )}
                                        <DownloadCVButton />
                                    </div>
                                    {features.experience && currentRole && (
                                        <p className="hero-current">
                                            {t('portfolio.currentlyAt')}{' '}
                                            <strong>{currentRole.name}</strong>
                                        </p>
                                    )}
                                </div>
                                <div className="hero-art">
                                    <div className="portrait-frame">
                                        <div
                                            className="portrait-orbit"
                                            aria-hidden="true"
                                        />
                                        <img
                                            src={portrait}
                                            alt={overview.name}
                                            width="512"
                                            height="512"
                                            loading="eager"
                                        />
                                        <span
                                            className="portrait-cross"
                                            aria-hidden="true"
                                        >
                                            <Plus size={38} strokeWidth={1} />
                                        </span>
                                        <div className="portrait-caption">
                                            <span>
                                                {t('portfolio.designMind')}
                                            </span>
                                            <span>
                                                {t('portfolio.engineeringMind')}
                                            </span>
                                        </div>
                                    </div>
                                    <p className="hero-art-caption">
                                        {t('portfolio.humanBehind')}
                                        <ArrowUpRight
                                            size={18}
                                            aria-hidden="true"
                                        />
                                    </p>
                                </div>
                            </section>
                        )}

                        {features.projects && (
                            <section
                                className="portfolio-section work-section"
                                id="projects"
                                aria-labelledby="work-title"
                                tabIndex={-1}
                            >
                                <div className="gallery-section-heading">
                                    <h2 id="work-title">
                                        {t('portfolio.selectedWork')}
                                        <span className="heading-dot">.</span>
                                    </h2>
                                    <p>{t('portfolio.workIntro')}</p>
                                </div>
                                {sortedProjects.length === 0 ? (
                                    <p className="gallery-empty">
                                        {t('portfolio.noProjects')}
                                    </p>
                                ) : (
                                    <div className="project-gallery">
                                        {sortedProjects.map(
                                            (project, index) => (
                                                <article
                                                    className="gallery-project"
                                                    key={project.projectName}
                                                >
                                                    {project.url ? (
                                                        <a
                                                            className="project-art-link"
                                                            href={project.url}
                                                            {...externalLink}
                                                            aria-label={t(
                                                                'portfolio.exploreProject',
                                                                {
                                                                    name: project.projectName,
                                                                }
                                                            )}
                                                        >
                                                            <ProjectArtwork
                                                                name={
                                                                    project.projectName
                                                                }
                                                                variant={
                                                                    index % 2
                                                                }
                                                            />
                                                            <span className="project-open">
                                                                <ArrowUpRight
                                                                    size={24}
                                                                    aria-hidden="true"
                                                                />
                                                            </span>
                                                        </a>
                                                    ) : (
                                                        <ProjectArtwork
                                                            name={
                                                                project.projectName
                                                            }
                                                            variant={index % 2}
                                                        />
                                                    )}
                                                    <div className="project-title-row">
                                                        <h3>
                                                            {project.url ? (
                                                                <a
                                                                    href={
                                                                        project.url
                                                                    }
                                                                    {...externalLink}
                                                                >
                                                                    {
                                                                        project.projectName
                                                                    }
                                                                </a>
                                                            ) : (
                                                                project.projectName
                                                            )}
                                                        </h3>
                                                        {project.github && (
                                                            <a
                                                                className="icon-button"
                                                                href={
                                                                    project.github
                                                                }
                                                                {...externalLink}
                                                                aria-label={t(
                                                                    'accessibility.viewSource',
                                                                    {
                                                                        name: project.projectName,
                                                                    }
                                                                )}
                                                            >
                                                                <Github
                                                                    size={18}
                                                                    aria-hidden="true"
                                                                />
                                                            </a>
                                                        )}
                                                    </div>
                                                    <p className="project-description">
                                                        {project.description}
                                                    </p>
                                                    <ul className="project-technologies">
                                                        {project.tags.map(
                                                            (tag) => (
                                                                <li key={tag}>
                                                                    {tag}
                                                                </li>
                                                            )
                                                        )}
                                                    </ul>
                                                    {project.status && (
                                                        <span className="project-status">
                                                            {project.status}
                                                        </span>
                                                    )}
                                                </article>
                                            )
                                        )}
                                    </div>
                                )}
                            </section>
                        )}

                        {features.experience && (
                            <section
                                className="portfolio-section experience-section"
                                id="experience"
                                aria-labelledby="experience-title"
                                tabIndex={-1}
                            >
                                <div className="experience-intro">
                                    <h2 id="experience-title">
                                        {t('portfolio.experienceTitle')}
                                        <span className="heading-dot">.</span>
                                    </h2>
                                    <p>{t('portfolio.experienceIntro')}</p>
                                    {(features.getInTouch ||
                                        features.contactDetails) && (
                                        <a
                                            href={`#${contactTarget}`}
                                            className="gallery-text-link"
                                        >
                                            {t('portfolio.letsTalk')}
                                            <ArrowUpRight
                                                size={18}
                                                aria-hidden="true"
                                            />
                                        </a>
                                    )}
                                </div>
                                <div className="experience-list">
                                    {experience.map((role, index) => (
                                        <details
                                            className="experience-entry"
                                            key={`${role.name}-${role.fromDate}`}
                                            open={index === 0}
                                        >
                                            <summary>
                                                <div>
                                                    <h3>{role.name}</h3>
                                                    <p>
                                                        {role.fromDate} &mdash;{' '}
                                                        {role.toDate}
                                                    </p>
                                                </div>
                                                <Plus
                                                    size={22}
                                                    aria-hidden="true"
                                                />
                                            </summary>
                                            <div className="experience-body">
                                                {parse(
                                                    DOMPurify.sanitize(
                                                        role.summary
                                                    )
                                                )}
                                            </div>
                                        </details>
                                    ))}
                                </div>
                            </section>
                        )}

                        {features.skills && (
                            <section
                                className="portfolio-section skills-section"
                                id="skills"
                                aria-labelledby="skills-title"
                                tabIndex={-1}
                            >
                                <div className="gallery-section-heading">
                                    <h2 id="skills-title">
                                        {t('portfolio.toolbox')}
                                        <span className="heading-dot">.</span>
                                    </h2>
                                    <p>{t('skillsSectionMessage')}</p>
                                </div>
                                <ul className="toolbox-grid">
                                    {skillOptions.map((skill) => (
                                        <li key={skill.id}>
                                            <a
                                                href={skill.link}
                                                {...externalLink}
                                            >
                                                <img
                                                    src={skill.image}
                                                    alt=""
                                                    width="28"
                                                    height="28"
                                                    loading="lazy"
                                                />
                                                {skill.name}
                                                <ArrowUpRight
                                                    size={15}
                                                    aria-hidden="true"
                                                />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                                <div className="skill-specialties">
                                    {[skills.development, skills.design].map(
                                        (group, index) => (
                                            <div
                                                key={
                                                    index === 0
                                                        ? 'development'
                                                        : 'design'
                                                }
                                            >
                                                <h3>
                                                    {t(
                                                        index === 0
                                                            ? 'development'
                                                            : 'design'
                                                    )}
                                                </h3>
                                                <p>
                                                    {group
                                                        .map(
                                                            (skill) =>
                                                                skill.skillName
                                                        )
                                                        .join(' / ')}
                                                </p>
                                            </div>
                                        )
                                    )}
                                </div>
                            </section>
                        )}

                        {features.recentArticles && (
                            <section
                                className="portfolio-section writing-section"
                                id="recentArticles"
                                aria-labelledby="writing-title"
                                tabIndex={-1}
                            >
                                <div className="gallery-section-heading">
                                    <h2 id="writing-title">
                                        {t('portfolio.notes')}
                                        <span className="heading-dot">.</span>
                                    </h2>
                                    <a
                                        className="gallery-text-link"
                                        href={hashnodeBlogUrl}
                                        {...externalLink}
                                    >
                                        {t('portfolio.allArticles')}
                                        <ArrowUpRight
                                            size={18}
                                            aria-hidden="true"
                                        />
                                    </a>
                                </div>
                                {isLoadingArticles ? (
                                    <p role="status" className="gallery-empty">
                                        {t('portfolio.loadingArticles')}
                                    </p>
                                ) : recentArticles.length === 0 ? (
                                    <p className="gallery-empty">
                                        {t('portfolio.articlesUnavailable')}
                                    </p>
                                ) : (
                                    <div className="writing-list">
                                        {recentArticles
                                            .slice(0, 3)
                                            .map((article) => (
                                                <a
                                                    className="writing-entry"
                                                    href={article.url}
                                                    {...externalLink}
                                                    key={article.url}
                                                >
                                                    <time
                                                        dateTime={
                                                            article.publishedAt
                                                        }
                                                    >
                                                        {new Date(
                                                            article.publishedAt
                                                        ).toLocaleDateString(
                                                            'en',
                                                            {
                                                                month: 'short',
                                                                year: 'numeric',
                                                            }
                                                        )}
                                                    </time>
                                                    <h3>{article.title}</h3>
                                                    <ArrowUpRight
                                                        size={25}
                                                        aria-hidden="true"
                                                    />
                                                </a>
                                            ))}
                                    </div>
                                )}
                            </section>
                        )}

                        {(features.education || features.certifications) && (
                            <div className="credentials-layout">
                                {features.education && (
                                    <section
                                        className="portfolio-section"
                                        id="education"
                                        aria-labelledby="education-title"
                                        tabIndex={-1}
                                    >
                                        <h2 id="education-title">
                                            {t('sectionName.education')}
                                            <span className="heading-dot">
                                                .
                                            </span>
                                        </h2>
                                        {education.map((item) => (
                                            <div
                                                className="education-entry"
                                                key={`${item.institute}-${item.type}`}
                                            >
                                                <h3>{item.type}</h3>
                                                <p>
                                                    {item.institute},{' '}
                                                    {item.place}
                                                </p>
                                            </div>
                                        ))}
                                    </section>
                                )}
                                {features.certifications && (
                                    <section
                                        className="portfolio-section"
                                        id="certifications"
                                        aria-labelledby="certifications-title"
                                        tabIndex={-1}
                                    >
                                        <h2 id="certifications-title">
                                            {t('portfolio.credentials')}
                                            <span className="heading-dot">
                                                .
                                            </span>
                                        </h2>
                                        <div className="certification-list">
                                            {certifications.map((item) => (
                                                <a
                                                    href={item.urlToCertificate}
                                                    {...externalLink}
                                                    key={item.name}
                                                >
                                                    <span>
                                                        <strong>
                                                            {item.name}
                                                        </strong>
                                                        <span>
                                                            {item.summary}
                                                        </span>
                                                    </span>
                                                    <ArrowUpRight
                                                        size={18}
                                                        aria-hidden="true"
                                                    />
                                                </a>
                                            ))}
                                        </div>
                                    </section>
                                )}
                            </div>
                        )}

                        {features.hobbies && (
                            <section
                                className="portfolio-section"
                                id="hobbies"
                                aria-labelledby="hobbies-title"
                                tabIndex={-1}
                            >
                                <h2 id="hobbies-title">
                                    {t('sectionName.hobbiesAndInterests')}
                                </h2>
                                <div className="hobbies-list">
                                    {hobbies.map((hobby) => (
                                        <article key={hobby.name}>
                                            <h3>{hobby.name}</h3>
                                            <p>{hobby.summary}</p>
                                        </article>
                                    ))}
                                </div>
                            </section>
                        )}

                        {(features.getInTouch || features.contactDetails) && (
                            <section
                                className="portfolio-section contact-section"
                                id={contactTarget}
                                aria-labelledby="contact-title"
                                tabIndex={-1}
                            >
                                <div className="contact-intro">
                                    <h2 id="contact-title">
                                        {t('portfolio.contactTitle')}
                                        <span className="heading-dot">.</span>
                                    </h2>
                                    <p>{t('contactDetailsMessage')}</p>
                                    {features.contactDetails && (
                                        <div
                                            id={
                                                features.getInTouch
                                                    ? 'contactDetails'
                                                    : undefined
                                            }
                                            tabIndex={-1}
                                        >
                                            {contactDetails.emailId && (
                                                <a
                                                    className="contact-email"
                                                    href={`mailto:${contactDetails.emailId}`}
                                                >
                                                    {contactDetails.emailId}
                                                    <ArrowUpRight
                                                        size={20}
                                                        aria-hidden="true"
                                                    />
                                                </a>
                                            )}
                                            <div className="contact-socials">
                                                {[
                                                    {
                                                        label: 'GitHub',
                                                        url: contactDetails.github,
                                                        Icon: Github,
                                                    },
                                                    {
                                                        label: 'LinkedIn',
                                                        url: contactDetails.linkedin,
                                                        Icon: Linkedin,
                                                    },
                                                    {
                                                        label: 'Instagram',
                                                        url: contactDetails.instaId
                                                            ? `https://www.instagram.com/${contactDetails.instaId}`
                                                            : '',
                                                        Icon: Instagram,
                                                    },
                                                ]
                                                    .filter((link) => link.url)
                                                    .map(
                                                        ({
                                                            label,
                                                            url,
                                                            Icon,
                                                        }) => (
                                                            <a
                                                                href={url}
                                                                {...externalLink}
                                                                key={label}
                                                            >
                                                                <Icon
                                                                    size={18}
                                                                    aria-hidden="true"
                                                                />
                                                                {label}
                                                            </a>
                                                        )
                                                    )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                                {features.getInTouch && (
                                    <div className="contact-form-panel">
                                        <h3>
                                            <Mail
                                                size={20}
                                                aria-hidden="true"
                                            />
                                            {t('portfolio.sendNote')}
                                        </h3>
                                        <MessageForm />
                                    </div>
                                )}
                            </section>
                        )}

                        <footer className="gallery-footer">
                            <p>
                                &copy; {new Date().getFullYear()}{' '}
                                {overview.name}
                            </p>
                            <a href="#portfolio-content">
                                {t('portfolio.backTop')}
                                <ArrowRight size={16} aria-hidden="true" />
                            </a>
                        </footer>
                    </>
                )}
            </main>
        </>
    )
}

export default LandingPage
