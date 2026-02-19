"use client";

import React from 'react';
import styles from './BentoGrid.module.css';
import { useLanguage } from '@/context/LanguageContext';

const BentoGrid = () => {
    const { t } = useLanguage();

    const divisions = [
        {
            title: t('bento.card.vc.title'),
            description: t('bento.card.vc.desc'),
            size: "large",
            link: t('bento.card.vc.link')
        },
        {
            title: t('bento.card.re.title'),
            description: t('bento.card.re.desc'),
            size: "medium",
            link: t('bento.card.re.link')
        },
        {
            title: t('bento.card.fintech.title'),
            description: t('bento.card.fintech.desc'),
            size: "medium",
            link: t('bento.card.fintech.link')
        }
    ];

    return (
        <section className={styles.section}>
            <video
                className={styles.videoBackground}
                autoPlay
                muted
                loop
                playsInline
            >
                <source src="https://videos.pexels.com/video-files/3121138/3121138-uhd_2560_1440_24fps.mp4" type="video/mp4" />
            </video>
            <div className={styles.videoOverlay}></div>

            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>{t('bento.title')}</h2>
                    <p className={styles.subtitle}>{t('bento.subtitle')}</p>
                </div>

                <div className={styles.grid}>
                    {divisions.map((div, index) => (
                        <div
                            key={index}
                            className={`${styles.item} ${styles[div.size]}`}
                        >
                            <div className={styles.content}>
                                <h3 className={styles.itemTitle}>{div.title}</h3>
                                <p className={styles.itemDescription}>{div.description}</p>
                                <a href="#" className={styles.link}>{div.link} →</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BentoGrid;
