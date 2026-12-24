import React from 'react'
import { useTranslation } from 'react-i18next'
import ContactIcons from '../../Molecules/ContactIcons/ContactIcons'
import { sectionDetails } from '../../Molecules/LeftPane/leftPaneData'
import SectionTitle from '../../Atoms/SectionTitle/SectionTitle'
import SectionWrapper from '../../Molecules/SectionWrapper/SectionWrapper'

const Contact = () => {
    const { t } = useTranslation()
    return (
        <>
            <SectionTitle section={sectionDetails.contactDetails} />
            <div className="subsection">
                <div>{t('contactDetailsMessage')}</div>
                <ContactIcons className="" />
            </div>
        </>
    )
}

export default SectionWrapper(Contact, sectionDetails.contactDetails.class)
