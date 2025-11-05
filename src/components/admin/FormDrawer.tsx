import React from 'react';
import { Drawer, Typography, Button, Space } from 'antd';
import { CloseOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

interface FormDrawerProps {
    title: string;
    open: boolean;
    onClose: () => void;
    children: React.ReactNode;
    width?: number;
}

const FormDrawer: React.FC<FormDrawerProps> = ({
    title,
    open,
    onClose,
    children,
    width = 480
}) => {
    return (
        <Drawer
            title={null}
            placement="right"
            closable={false}
            onClose={onClose}
            open={open}
            width={width}
            maskStyle={{
                backgroundColor: 'rgba(0, 0, 0, 0.45)',
                backdropFilter: 'blur(8px)'
            }}
            styles={{
                body: {
                    padding: 0,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column'
                }
            }}
        >
            {/* Custom Header */}
            <div style={{
                padding: '20px 24px',
                borderBottom: '1px solid #f0f0f0',
                backgroundColor: '#fafafa',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start'
            }}>
                <div style={{ flex: 1 }}>
                    <Title level={4} style={{ margin: 0, marginBottom: '4px' }}>
                        {title}
                    </Title>
                    <Text type="secondary" style={{ fontSize: '14px' }}>
                        {title.includes('Chỉnh sửa') || title.includes('Edit')
                            ? 'Cập nhật thông tin bên dưới'
                            : 'Điền thông tin vào form bên dưới'
                        }
                    </Text>
                </div>

                <Button
                    type="text"
                    icon={<CloseOutlined />}
                    onClick={onClose}
                    style={{
                        border: 'none',
                        padding: '4px',
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                />
            </div>

            {/* Content */}
            <div style={{
                flex: 1,
                padding: '24px',
                overflow: 'auto'
            }}>
                {children}
            </div>
        </Drawer>
    );
};

export default FormDrawer;