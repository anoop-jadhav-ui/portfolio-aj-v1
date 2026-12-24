import './GetInTouch.css'

import React from 'react'
import { useTranslation } from 'react-i18next'
import MessageForm from '../../Molecules/MessageForm/MessageForm'
import { sectionDetails } from '../../Molecules/LeftPane/leftPaneData'
import SectionTitle from '../../Atoms/SectionTitle/SectionTitle'
import SectionWrapper from '../../Molecules/SectionWrapper/SectionWrapper'

export const GetInTouch = () => {
    const { t } = useTranslation()
    return (
        <>
            <SectionTitle section={sectionDetails.getInTouch} />
            <div id="contact-form" className="subsection message-content">
                <div className="subsection-data">
                    <p className="subsection-title body-text">
                        {t('messageFormSubtitle')}
                    </p>
                    <MessageForm />
                </div>
            </div>
        </>
    )
}

export default SectionWrapper(GetInTouch, sectionDetails.getInTouch.class)
