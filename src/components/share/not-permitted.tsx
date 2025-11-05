import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'antd';
import { HiHome, HiArrowLeft } from 'react-icons/hi';
import styles from '@/styles/components/share/NotPermitted.module.css';
import img403 from '@/assets/images/403.png'
const NotPermitted = () => {
    const navigate = useNavigate();

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <div className={styles.leftSection}>
                    <div className={styles.textContent}>
                        <h1 className={styles.title}>Ooops....</h1>
                        <h2 className={styles.subtitle}>Page not found</h2>
                        <p className={styles.message}>
                            The page you are looking is either not available
                            <br />
                            or cannot be found, go back to home page.
                        </p>
                        <div className={styles.actions}>
                            <Button
                                type="primary"
                                size="large"
                                className={styles.goBackBtn}
                                onClick={() => navigate('/')}
                            >
                                Go Back
                            </Button>
                        </div>
                    </div>
                </div>

                <div className={styles.rightSection}>
                    <div className={styles.imageWrapper}>
                        <img
                            src={img403}
                            alt="403 Forbidden"
                            className={styles.image}
                        />
                    </div>
                    <div className={styles.errorBadge}>
                        <div className={styles.errorNumber}>403</div>
                        <div className={styles.errorText}>FORBIDDEN</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotPermitted;