"use client";

import React from 'react';
import styles from './Hero.module.css';
import { useLanguage } from '@/context/LanguageContext';

const Hero = () => {
    const { t } = useLanguage();

    return (
        <section className={styles.hero}>
            <div className={styles.videoOverlay}></div>
            <video
                className={styles.videoBackground}
                autoPlay
                muted
                loop
                playsInline
            >
                <source src="https://videos.pexels.com/video-files/3141208/3141208-uhd_2560_1440_25fps.mp4" type="video/mp4" />
            </video>

            <div className={styles.content}>
                <div className={styles.container}>
                    <h1 className={styles.title}>
                        {t('hero.title')} <br />
                        <span className={styles.accent}>{t('hero.accent')}</span>
                    </h1>
                    <p className={styles.subtitle}>
                        {t('hero.subtitle')}
                    </p>
                    <div className={styles.actions}>
                        <button className="btn-banking">{t('hero.explore')}</button>
                        <button className={styles.btnSecondary}>{t('hero.access')}</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
