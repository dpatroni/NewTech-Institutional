"use client";

import React from 'react';
import styles from './PropertiesSection.module.css';
import { useLanguage } from '@/context/LanguageContext';

const PropertiesSection = () => {
    const { t } = useLanguage();

    const assets = [
        { title: t('prop.asset.residential'), icon: "🏙️" },
        { title: t('prop.asset.corporate'), icon: "🏢" },
        { title: t('prop.asset.shopping'), icon: "🏬" }
    ];

    return (
        <section className={styles.section}>
            <video
                className={styles.videoBackground}
                src="https://videos.pexels.com/video-files/5653757/5653757-hd_1920_1080_24fps.mp4"
                autoPlay
                muted
                loop
                playsInline
            />
            <div className={styles.overlay}></div>

            <div className={styles.container}>
                <div className={styles.content}>
                    <h2 className={styles.title}>{t('prop.title')}</h2>
                    <p className={styles.description}>
                        {t('prop.desc1')} <br />
                        {t('prop.desc2')}
                    </p>

                    <div className={styles.assetGrid}>
                        {assets.map((asset, index) => (
                            <div key={index} className={styles.assetItem}>
                                <span className={styles.assetIcon}>{asset.icon}</span>
                                <h3 className={styles.assetTitle}>{asset.title}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PropertiesSection;
