import './MainBody.css'

import React, { lazy, Suspense, useDeferredValue } from 'react'
import { useTranslation } from 'react-i18next'
import {
    useMinimumLoaderTime,
    useProfileDataContext,
} from '../../../context/ProfileDataContext'
import { useRecentArticleContext } from '../../../context/RecentArticleContext'
import Loader from '../../Atoms/Loader/Loader'
import Header from '../Header/Header'
import { preloadCaricatureArtwork } from '../InteractiveCaricature/caricatureAssets'
import LeftPane from '../LeftPane/LeftPane'

const Skills = lazy(() => import('../../Organisms/Skills/Skills'))
const Summary = lazy(async () => {
    const [summary] = await Promise.all([
        import('../../Organisms/Summary/Summary'),
        preloadCaricatureArtwork(),
    ])
    return summary
})
const Education = lazy(() => import('../../Organisms/Education/Education'))
const WorkExperience = lazy(
    () => import('../../Organisms/WorkExperience/WorkExperience')
)
const Certifications = lazy(
    () => import('../../Organisms/Certifications/Certifications')
)
const Hobbies = lazy(() => import('../../Organisms/Hobbies/Hobbies'))
const GetInTouch = lazy(() => import('../../Organisms/GetInTouch/GetInTouch'))
const Contact = lazy(() => import('../../Organisms/Contact/Contact'))
const Projects = lazy(() => import('../../Organisms/Projects/Projects'))
const RecentArticles = lazy(
    () => import('../../Organisms/RecentArticles/RecentArticles')
)

export interface SectionProps {
    sectionRef: HTMLDivElement
}

const MainBody = () => {
    const {
        profileData: { appFeatureAvailability },
        leftPaneData,
        isLoadingProfile,
    } = useProfileDataContext()
    const { isLoadingArticles } = useRecentArticleContext()
    const { t } = useTranslation()

    const {
        projects,
        experience,
        education,
        certifications,
        hobbies,
        getInTouch,
        contactDetails,
        recentArticles,
        skills,
    } = appFeatureAvailability

    const MinimumLoaderTime = useMinimumLoaderTime()

    // Keep the loader mounted while section code and hero artwork suspend.
    const showLoadingContent = useDeferredValue(
        isLoadingProfile || (recentArticles && isLoadingArticles)
    )

    return (
        <div className="main-body">
            <Suspense fallback={<Loader message={t('loadingProfile')} />}>
                {showLoadingContent ? (
                    <Loader message={t('loadingProfile')} />
                ) : (
                    <>
                        <Header />
                        {leftPaneData.length > 0 && <LeftPane />}
                        <Summary />
                        {recentArticles && <RecentArticles />}
                        {projects && <Projects />}
                        {experience && <WorkExperience />}
                        {skills && <Skills />}
                        {education && <Education />}
                        {certifications && <Certifications />}
                        {hobbies && <Hobbies />}
                        {getInTouch && <GetInTouch />}
                        {contactDetails && <Contact />}
                        <MinimumLoaderTime />
                    </>
                )}
            </Suspense>
        </div>
    )
}

export default MainBody
