import React, { useState, useEffect } from 'react';
import {
    AppstoreOutlined,
    UserOutlined,
    SafetyOutlined,
    ApiOutlined,
    HomeOutlined,
    TeamOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    BookOutlined,
} from '@ant-design/icons';
import { Layout, Menu, Button } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { useAppSelector } from '@/redux/hooks';
import { ALL_PERMISSIONS } from '@/config/permissions';
import type { MenuProps } from 'antd';

const { Sider } = Layout;

const Sidebar: React.FC = () => {
    const location = useLocation();
    const [collapsed, setCollapsed] = useState(false);
    const [activeMenu, setActiveMenu] = useState('');
    const [menuItems, setMenuItems] = useState<MenuProps['items']>([]);

    // Fix: Use auth instead of account
    const user = useAppSelector(state => state.auth.user);
    const permissions = useAppSelector(state => state.auth.user?.role?.permissions);

    useEffect(() => {
        const ACL_ENABLE = import.meta.env.VITE_ACL_ENABLE;

        if (permissions?.length || ACL_ENABLE === 'false') {
            // Check permissions for each module - remove type annotation to let TypeScript infer
            const viewUsers = permissions?.find((item) =>
                item.endpoint === ALL_PERMISSIONS.USERS.GET_PAGINATE.endpoint
                && item.method === ALL_PERMISSIONS.USERS.GET_PAGINATE.method
            );

            const viewRoles = permissions?.find((item) =>
                item.endpoint === ALL_PERMISSIONS.ROLES.GET_PAGINATE.endpoint
                && item.method === ALL_PERMISSIONS.ROLES.GET_PAGINATE.method
            );

            const viewPermissions = permissions?.find((item) =>
                item.endpoint === ALL_PERMISSIONS.PERMISSIONS.GET_PAGINATE.endpoint
                && item.method === ALL_PERMISSIONS.PERMISSIONS.GET_PAGINATE.method
            );

            const viewClassrooms = permissions?.find((item) =>
                item.endpoint === ALL_PERMISSIONS.CLASSROOMS.GET_PAGINATE.endpoint
                && item.method === ALL_PERMISSIONS.CLASSROOMS.GET_PAGINATE.method
            );

            const viewStudents = permissions?.find((item) =>
                item.endpoint === ALL_PERMISSIONS.STUDENTS.GET_PAGINATE.endpoint
                && item.method === ALL_PERMISSIONS.STUDENTS.GET_PAGINATE.method
            );

            // Build menu items based on permissions
            const menuConfig = [
                {
                    label: <Link to='/admin'>Dashboard</Link>,
                    key: '/admin',
                    icon: <AppstoreOutlined />
                },
                ...(viewUsers || ACL_ENABLE === 'false' ? [{
                    label: <Link to='/admin/users'>Users</Link>,
                    key: '/admin/users',
                    icon: <UserOutlined />
                }] : []),
                ...(viewRoles || ACL_ENABLE === 'false' ? [{
                    label: <Link to='/admin/roles'>Roles</Link>,
                    key: '/admin/roles',
                    icon: <SafetyOutlined />
                }] : [])
                // ,
                // ...(viewPermissions || ACL_ENABLE === 'false' ? [{
                //     label: <Link to='/admin/permissions'>Permissions</Link>,
                //     key: '/admin/permissions',
                //     icon: <ApiOutlined />
                // }] : [])
                ,
                ...(viewClassrooms || ACL_ENABLE === 'false' ? [{
                    label: <Link to='/admin/classrooms'>Classrooms</Link>,
                    key: '/admin/classrooms',
                    icon: <HomeOutlined />
                }] : [])
                // ,
                // ...(viewStudents || ACL_ENABLE === 'false' ? [{
                //     label: <Link to='/admin/students'>Students</Link>,
                //     key: '/admin/students',
                //     icon: <TeamOutlined />
                // }] : []),
            ];

            setMenuItems(menuConfig);
        }
    }, [permissions]);

    useEffect(() => {
        setActiveMenu(location.pathname);
    }, [location]);

    return (
        <Sider
            theme="light"
            collapsible
            collapsed={collapsed}
            onCollapse={setCollapsed}
            trigger={null}
            style={{
                position: 'relative',
                height: '100vh',
                borderRight: '1px solid #f0f0f0'
            }}
        >
            <div style={{
                height: '64px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '16px',
                borderBottom: '1px solid #f0f0f0',
                marginBottom: '8px'
            }}>
                <BookOutlined style={{ fontSize: '24px', color: '#1890ff' }} />
                {!collapsed && <span style={{
                    fontSize: '16px',
                    fontWeight: 600,
                    marginLeft: '8px',
                    color: '#1890ff'
                }}>ADMIN</span>}
            </div>

            <div style={{
                position: 'absolute',
                top: '16px',
                right: '-15px',
                zIndex: 1000,
                background: 'white',
                borderRadius: '50%',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)'
            }}>
                <Button
                    type="text"
                    icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                    onClick={() => setCollapsed(!collapsed)}
                    style={{
                        width: '30px',
                        height: '30px',
                        border: '1px solid #d9d9d9',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                />
            </div>

            <Menu
                selectedKeys={[activeMenu]}
                mode="inline"
                items={menuItems}
                onClick={(e) => setActiveMenu(e.key)}
                style={{
                    border: 'none',
                    height: 'calc(100vh - 72px)',
                    overflowY: 'auto'
                }}
            />
        </Sider>
    );
};

export default Sidebar;