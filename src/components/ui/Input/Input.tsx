import React from 'react';
import styles from '@/styles/components/ui/Input.module.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    fullWidth?: boolean;
}

const Input: React.FC<InputProps> = ({
    label,
    error,
    fullWidth = true,
    className,
    ...props
}) => {
    const inputClasses = [
        styles.input,
        fullWidth ? styles.fullWidth : '',
        error ? styles.error : '',
        className || ''
    ].filter(Boolean).join(' ');

    return (
        <div className={styles.container}>
            {label && (
                <label className={styles.label}>
                    {label}
                </label>
            )}
            <input
                className={inputClasses}
                {...props}
            />
            {error && (
                <span className={styles.errorText}>
                    {error}
                </span>
            )}
        </div>
    );
};

export default Input;