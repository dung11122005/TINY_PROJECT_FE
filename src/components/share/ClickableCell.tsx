import { useNavigate } from 'react-router-dom';
import React from 'react';

interface Props<T> {
    record: T;
    children: React.ReactNode;
    getPath: (record: T) => string; // hàm này trả đường dẫn dựa trên record
    style?: React.CSSProperties;
}

const ClickableCell = <T,>({ record, children, getPath, style }: Props<T>) => {
    const navigate = useNavigate();

    return (
        <span
            style={{ cursor: 'pointer', color: '#1890ff', ...style }}
            onClick={() => navigate(getPath(record))}
        >
            {children}
        </span>
    );
}

export default ClickableCell;
