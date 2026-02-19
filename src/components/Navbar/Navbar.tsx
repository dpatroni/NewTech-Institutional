"use client";

import React, { useState } from 'react';
import styles from './Navbar.module.css';
import { useLanguage } from '@/context/LanguageContext';
import { Language } from '@/translations';
import LoginModal from '../LoginModal/LoginModal';

const Navbar = () => {
    const { language, setLanguage, t } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleLanguageChange = (lang: Language) => {
        setLanguage(lang);
    };

    return (
        <nav className={styles.navbar}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <span className={styles.brand}>NEWTECH</span>
                    <span className={styles.subBrand}>FOR LATAM</span>
                </div>

                <div className={styles.navLinks}>
                    <div className={styles.langSwitcher}>
                        <button
                            className={`${styles.langBtn} ${language === 'EN' ? styles.active : ''}`}
                            onClick={() => handleLanguageChange('EN')}
                        >
                            EN
                        </button>
                        <span className={styles.divider}>|</span>
                        <button
                            className={`${styles.langBtn} ${language === 'ES' ? styles.active : ''}`}
                            onClick={() => handleLanguageChange('ES')}
                        >
                            ES
                        </button>
                        <span className={styles.divider}>|</span>
                        <button
                            className={`${styles.langBtn} ${language === 'PT' ? styles.active : ''}`}
                            onClick={() => handleLanguageChange('PT')}
                        >
                            PT
                        </button>
                    </div>

                    <button className="btn-banking" onClick={() => setIsModalOpen(true)}>
                        {t('nav.investor_login')}
                    </button>
                </div>
            </div>
            <LoginModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </nav>
    );
};

export default Navbar;
