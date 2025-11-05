import React from 'react';
import { Spin } from 'antd';
import { HiRefresh } from 'react-icons/hi';
import styles from '@/styles/components/share/Loading.module.css';

const Loading = () => {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <Spin
                    size="large"
                    indicator={<HiRefresh className={styles.spinner} />}
                />
                <p className={styles.text}>Loading...</p>
            </div>
        </div>
    );
};

export default Loading;