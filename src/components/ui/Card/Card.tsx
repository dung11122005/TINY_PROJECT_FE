import React from 'react';
import styles from '@/styles/components/ui/Card.module.css';

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

const Card: React.FC<CardProps> = ({ children, className }) => {
    const cardClasses = [
        styles.card,
        className || ''
    ].filter(Boolean).join(' ');

    return (
        <div className={cardClasses}>
            {children}
        </div>
    );
};

export default Card;