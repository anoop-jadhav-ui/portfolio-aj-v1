import styles from './NotFoundPage.module.css'

import { ArrowUpRight } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import Header from '../../Molecules/Header/Header'

const NotFound = () => {
    const { t } = useTranslation()
    return (
        <>
            <Header />
            <main
                className={styles.pageContainer}
                id="portfolio-content"
                tabIndex={-1}
            >
                <p className={styles.code}>404</p>
                <h1>{t('portfolio.notFoundTitle')}</h1>
                <p className={styles.message}>
                    {t('portfolio.notFoundDescription')}
                </p>
                <Link to="/" className={styles.link}>
                    {t('portfolio.backWork')}
                    <ArrowUpRight size={20} aria-hidden="true" />
                </Link>
            </main>
        </>
    )
}

export default NotFound
