import React from 'react';
import { Link } from 'react-router-dom';
import styles from '@/styles/components/share/NotFound.module.css';
import image404 from '@/assets/images/404.png'


const NotFound = () => {
    return (
        <div className={styles.container}>
            {/* Wave background bottom */}
            <div className={styles.waveBackground}>
                <svg className={styles.wave} viewBox="0 0 1200 200" preserveAspectRatio="none">
                    <path d="M0,100 C150,200 350,0 500,100 C650,200 850,0 1000,100 C1150,200 1200,100 1200,100 L1200,200 L0,200 Z" fill="#5DADE2" />
                    <path d="M0,120 C300,220 600,-20 900,120 C1050,220 1200,120 1200,120 L1200,200 L0,200 Z" fill="#85C1E9" />
                </svg>
            </div>

            <div className={styles.content}>
                <div className={styles.leftSection}>
                    <div className={styles.illustrationWrapper}>
                        <img
                            src={image404}
                            alt="404 Character"
                            className={styles.character}
                        />
                    </div>
                </div>

                <div className={styles.rightSection}>
                    <div className={styles.textContent}>
                        <h1 className={styles.title}>OH NO!</h1>
                        <h2 className={styles.subtitle}>ERROR 404</h2>
                        <p className={styles.message}>
                            This page doesn't exist or was removed!<br />
                            We suggest you back to home
                        </p>
                        <Link to="/" className={styles.backButton}>
                            Back to homepage
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotFound;