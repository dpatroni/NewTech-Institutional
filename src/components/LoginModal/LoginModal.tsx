"use client";

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import styles from './LoginModal.module.css';
import { useLanguage } from '@/context/LanguageContext';

interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
    const { t } = useLanguage();
    const [showRequestMsg, setShowRequestMsg] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsMounted(true);
            document.body.style.overflow = 'hidden';
        } else {
            const timer = setTimeout(() => {
                setIsMounted(false);
            }, 300); // Match animation duration
            document.body.style.overflow = 'unset';
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    const handleRequestAccess = (e: React.MouseEvent) => {
        e.preventDefault();
        setShowRequestMsg(true);
    };

    if (!isMounted && !isOpen) return null;

    const modalContent = (
        <div className={`${styles.overlay} ${isOpen ? styles.open : styles.closing}`}>
            <div className={styles.backdrop} onClick={onClose}></div>
            <div className={styles.modal}>
                <button className={styles.closeBtn} onClick={onClose}>&times;</button>

                <div className={styles.header}>
                    <h2 className={styles.title}>{t('modal.title')}</h2>
                    <p className={styles.subtitle}>{t('modal.subtitle')}</p>
                </div>

                <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>{t('modal.username')}</label>
                        <input type="text" className={styles.input} defaultValue="info@newtechholding.com" />
                    </div>
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>{t('modal.password')}</label>
                        <input type="password" className={styles.input} placeholder="..." />
                    </div>
                    <button type="submit" className={styles.loginBtn}>
                        {t('modal.login_btn')}
                    </button>
                </form>

                <div className={styles.footer}>
                    <p className={styles.disclaimer}>
                        {t('modal.disclaimer')}
                    </p>

                    <div className={styles.requestSection}>
                        {!showRequestMsg ? (
                            <a href="#" className={styles.requestLink} onClick={handleRequestAccess}>
                                {t('modal.request_access')}
                            </a>
                        ) : (
                            <span className={styles.requestMsg}>
                                {t('modal.request_msg')}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );

    return createPortal(modalContent, document.body);
};

export default LoginModal;
