"use client";

import React, { useState } from 'react';
import styles from './Footer.module.css';
import { useLanguage } from '@/context/LanguageContext';
import LoginModal from '../LoginModal/LoginModal';

const Footer = () => {
    const { t } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.topSection}>
                    <div className={styles.brandColumn}>
                        <h2 className={styles.logo}>NEWTECH</h2>
                        <p className={styles.description}>
                            {t('footer.desc')}
                        </p>
                        <div className={styles.trustBadges}>
                            <div className={styles.badge} title="SAP Cloud Built">
                                <span className={styles.badgeIcon}>☁️</span>
                                <span>SAP CLOUD</span>
                            </div>
                            <div className={styles.badge} title="AI Powered">
                                <span className={styles.badgeIcon}>🤖</span>
                                <span>AI LAYER</span>
                            </div>
                            <div className={styles.badge} title="Sustainability Certified">
                                <span className={styles.badgeIcon}>🌱</span>
                                <span>SUSTAINABILITY</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.linksGrid}>
                        <div className={styles.column}>
                            <h3 className={styles.columnTitle}>{t('footer.institutional')}</h3>
                            <ul className={styles.list}>
                                <li>{t('footer.address')}</li>
                                <li><a href="#">{t('footer.compliance')}</a></li>
                                <li><a href="#">{t('footer.report')}</a></li>
                                <li><a href="#">{t('footer.terms')}</a></li>
                            </ul>
                        </div>
                        <div className={styles.column}>
                            <h3 className={styles.columnTitle}>{t('footer.partners')}</h3>
                            <ul className={styles.list}>
                                <li>IBE (International Business Enterprise)</li>
                            </ul>
                        </div>
                        <div className={styles.column}>
                            <h3 className={styles.columnTitle}>{t('footer.access')}</h3>
                            <a
                                href="#"
                                className={styles.investorBtn}
                                onClick={(e) => {
                                    e.preventDefault();
                                    setIsModalOpen(true);
                                }}
                            >
                                {t('footer.investor_btn')}
                            </a>
                        </div>
                    </div>
                </div>

                <div className={styles.bottomSection}>
                    <p className={styles.copyright}>
                        {t('footer.copyright')}
                    </p>
                    <div className={styles.complianceNote}>
                        {t('footer.compliance_note')}
                    </div>
                </div>
            </div>
            <LoginModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </footer>
    );
};

export default Footer;
