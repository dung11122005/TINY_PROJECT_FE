import React from 'react';
import { Dropdown, Space, Avatar } from 'antd';
import { UserOutlined, LogoutOutlined, HomeOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { logout } from '@/redux/slice/authSlice';
import { message } from 'antd';

const Header: React.FC = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    // Fix: Use auth instead of account
    const user = useAppSelector(state => state.auth.user);

    const handleLogout = async () => {
        try {
            dispatch(logout());
            message.success('Đăng xuất thành công');
            navigate('/login');
        } catch (error) {
            message.error('Đăng xuất thất bại');
        }
    };

    const dropdownItems = [
        {
            key: 'home',
            label: <Link to='/'>Trang chủ</Link>,
            icon: <HomeOutlined />
        },
        {
            key: 'profile',
            label: <Link to='/admin/profile'>Hồ sơ</Link>,
            icon: <UserOutlined />
        },
        {
            type: 'divider' as const,
        },
        {
            key: 'logout',
            label: <span onClick={handleLogout}>Đăng xuất</span>,
            icon: <LogoutOutlined />,
            danger: true
        }
    ];

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 24px',
            height: '64px',
            background: 'white',
            borderBottom: '1px solid #f0f0f0',
            boxShadow: '0 1px 4px rgba(0, 0, 0, 0.08)'
        }}>
            <div style={{ flex: 1 }}>
                <h2 style={{
                    margin: 0,
                    fontSize: '20px',
                    fontWeight: 500,
                    color: '#262626'
                }}>Admin Dashboard</h2>
            </div>

            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px'
            }}>
                <Dropdown
                    menu={{ items: dropdownItems }}
                    trigger={['click']}
                    placement="bottomRight"
                >
                    <Space style={{
                        cursor: 'pointer',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        transition: 'background-color 0.2s'
                    }}>
                        <span style={{
                            color: '#595959',
                            fontSize: '14px',
                            fontWeight: 500
                        }}>
                            Xin chào, {user?.full_name || user?.email}
                        </span>
                        <Avatar
                            size="default"
                            icon={<UserOutlined />}
                            style={{ backgroundColor: '#1890ff' }}
                        >
                            {user?.full_name?.substring(0, 2)?.toUpperCase() ||
                                user?.email?.substring(0, 2)?.toUpperCase()}
                        </Avatar>
                    </Space>
                </Dropdown>
            </div>
        </div>
    );
};

export default Header;