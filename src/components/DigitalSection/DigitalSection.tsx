"use client";

import React from 'react';
import styles from './DigitalSection.module.css';
import { useLanguage } from '@/context/LanguageContext';

const DigitalSection = () => {
    const { t } = useLanguage();

    const products = [
        {
            id: "kodex-ai",
            title: t('digital.card.kodex.title'),
            category: t('digital.card.kodex.category'),
            description: t('digital.card.kodex.desc'),
            size: "large",
            link: t('digital.card.kodex.link')
        },
        {
            id: "officere",
            title: t('digital.card.officere.title'),
            category: t('digital.card.officere.category'),
            description: t('digital.card.officere.desc'),
            size: "medium",
            link: t('digital.card.officere.link')
        },
        {
            id: "equj5",
            title: t('digital.card.equj5.title'),
            category: t('digital.card.equj5.category'),
            description: t('digital.card.equj5.desc'),
            size: "medium",
            link: t('digital.card.equj5.link')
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
                <source src="https://videos.pexels.com/video-files/3129957/3129957-uhd_2560_1440_25fps.mp4" type="video/mp4" />
            </video>
            <div className={styles.videoOverlay}></div>

            <div className={styles.dataLines}>
                <div className={styles.line}></div>
                <div className={styles.line}></div>
                <div className={styles.line}></div>
            </div>

            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>{t('digital.title')}</h2>
                    <p className={styles.subtitle}>
                        {t('digital.subtitle')}
                    </p>
                </div>

                <div className={styles.grid}>
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className={`${styles.card} ${styles[product.size]}`}
                        >
                            <div className={styles.cardContent}>
                                <span className={styles.category}>{product.category}</span>
                                <h3 className={styles.cardTitle}>{product.title}</h3>
                                <p className={styles.description}>{product.description}</p>
                                <div className={styles.footer}>
                                    <a href="#" className={styles.btnLink}>{product.link} →</a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DigitalSection;
