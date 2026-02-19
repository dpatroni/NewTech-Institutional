"use client";

import React, { useEffect, useState, useRef } from 'react';
import styles from './IndustrialSection.module.css';
import { useLanguage } from '@/context/LanguageContext';

const AnimatedCounter = ({ target, duration = 2000, suffix = "" }: { target: number; duration?: number; suffix?: string }) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const counterRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.5 }
        );

        if (counterRef.current) {
            observer.observe(counterRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    }, [isVisible, target, duration]);

    return (
        <span ref={counterRef} className={styles.counterValue}>
            {count.toLocaleString()}{suffix}
        </span>
    );
};

const IndustrialSection = () => {
    const { t } = useLanguage();

    const keyPoints = [
        {
            title: t('ind.card.recycling.title'),
            description: t('ind.card.recycling.desc'),
            icon: "⚙️"
        },
        {
            title: t('ind.card.circular.title'),
            description: t('ind.card.circular.desc'),
            icon: "🔄"
        },
        {
            title: t('ind.card.energy.title'),
            description: t('ind.card.energy.desc'),
            icon: "🌱"
        },
        {
            title: t('ind.card.mining.title'),
            description: t('ind.card.mining.desc'),
            icon: "🏗️"
        }
    ];

    return (
        <section className={styles.section}>
            <video
                className={styles.videoBackground}
                src="https://assets.mixkit.co/videos/preview/mixkit-factory-machinery-with-conveyor-belt-4286-large.mp4"
                autoPlay
                muted
                loop
                playsInline
            />
            <div className={styles.overlay}></div>

            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>{t('ind.title')}</h2>
                    <p className={styles.subtitle}>{t('ind.subtitle')}</p>
                </div>

                <div className={styles.statsGrid}>
                    <div className={styles.statCard}>
                        <AnimatedCounter target={15000} suffix="+" />
                        <p className={styles.statLabel}>{t('ind.stats.nfu_processed')}</p>
                    </div>
                    <div className={styles.statCard}>
                        <AnimatedCounter target={25000} suffix="+" />
                        <p className={styles.statLabel}>{t('ind.stats.co2_avoided')}</p>
                    </div>
                </div>

                <div className={styles.pointsGrid}>
                    {keyPoints.map((point, index) => (
                        <div key={index} className={styles.pointCard}>
                            <div className={styles.pointIcon}>{point.icon}</div>
                            <h3 className={styles.pointTitle}>{point.title}</h3>
                            <p className={styles.pointDescription}>{point.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IndustrialSection;
