import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/redux/hooks';
import { logout } from '@/redux/slice/authSlice';
import styles from '@/styles/components/layout/Header.module.css';
import logo from '@/assets/images/logo.png';
import { HiUser, HiLogout } from 'react-icons/hi';

const Header: React.FC = () => {
    const { isAuthenticated, user } = useAppSelector(state => state.auth);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };

    const hasAdminAccess = () => {
        if (!user?.role?.name) return false;
        const roleName = user.role.name.toLowerCase();
        return roleName === 'admin' || roleName === 'teacher';
    };

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link to="/" className={styles.logo}>
                    <img src={logo} alt="Schools" />
                    <span className={styles.logoText}>Schools</span>
                </Link>

                <nav className={styles.nav}>
                    <Link to="/about">About</Link>
                    <Link to="/features">Features</Link>
                    <Link to="/pricing">Pricing</Link>
                    <Link to="/testimonials">Testimonials</Link>
                    <Link to="/help">Help</Link>
                </nav>

                <div className={styles.auth}>
                    {isAuthenticated ? (
                        <div className={styles.userSection}>
                            <div className={styles.userInfo}>
                                <HiUser className={styles.userIcon} />
                                <span className={styles.userName}>
                                    {user?.full_name || user?.email}
                                </span>
                            </div>

                            {hasAdminAccess() && (
                                <Link to="/admin" className={styles.adminLink}>
                                    Dashboard
                                </Link>
                            )}

                            <button onClick={handleLogout} className={styles.logoutBtn}>
                                <HiLogout />
                                Logout
                            </button>
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className={styles.signIn}>Sign In</Link>
                            <Link to="/register" className={styles.signUp}>Sign Up</Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;