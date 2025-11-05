import React from 'react';
import { Link } from 'react-router-dom';
import styles from '@/styles/components/layout/Footer.module.css';
import logo from '@/assets/images/logo.png';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer: React.FC = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.footerContent}>
                    {/* Company Info */}
                    <div className={styles.companyInfo}>
                        <Link to="/" className={styles.logo}>
                            <img src={logo} alt="Schools" />
                        </Link>
                        <p className={styles.description}>
                            Schools is a private virtual network that has unique features and has high security.
                        </p>
                        <div className={styles.social}>
                            <a href="#" className={styles.socialLink}>
                                <FaFacebook />
                            </a>
                            <a href="#" className={styles.socialLink}>
                                <FaTwitter />
                            </a>
                            <a href="#" className={styles.socialLink}>
                                <FaInstagram />
                            </a>
                        </div>
                        <p className={styles.copyright}>©2023 Schools</p>
                    </div>

                    {/* Quick Links */}
                    <div className={styles.linksGroup}>
                        <h4>Product</h4>
                        <ul>
                            <li><Link to="/download">Download</Link></li>
                            <li><Link to="/pricing">Pricing</Link></li>
                            <li><Link to="/locations">Locations</Link></li>
                            <li><Link to="/server">Server</Link></li>
                            <li><Link to="/countries">Countries</Link></li>
                        </ul>
                    </div>

                    <div className={styles.linksGroup}>
                        <h4>Engage</h4>
                        <ul>
                            <li><Link to="/Schools">Schools ?</Link></li>
                            <li><Link to="/faq">FAQ</Link></li>
                            <li><Link to="/tutorials">Tutorials</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/privacy">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    <div className={styles.linksGroup}>
                        <h4>Earn Money</h4>
                        <ul>
                            <li><Link to="/affiliate">Affiliate</Link></li>
                            <li><Link to="/become-partner">Become Partner</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;