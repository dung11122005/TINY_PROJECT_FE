import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import styles from '@/styles/pages/home/HomePage.module.css';
import heroImage from '@/assets/images/hero-illustration.png';
import { FiUser } from 'react-icons/fi';
import { HiOutlineLocationMarker } from 'react-icons/hi';
import { BiServer } from 'react-icons/bi';

const HomePage: React.FC = () => {
    return (
        <div className={styles.page}>
            <Header />

            <main className={styles.main}>
                {/* Hero Section */}
                <section className={styles.hero}>
                    <div className={styles.container}>
                        <div className={styles.heroContent}>
                            <h1 className={styles.title}>
                                Start your learning journey with <span>Schools</span>
                            </h1>
                            <p className={styles.description}>
                                Access quality education and unlock your potential with <span>Schools</span>.
                                Discover a world of knowledge and interactive learning experiences.
                            </p>
                            <button className={styles.getStarted}>
                                Start Learning
                            </button>
                        </div>

                        <div className={styles.heroImageWrapper}>
                            <div className={styles.heroElements}>
                                <img src="/icons/lock.svg" alt="" className={styles.elementLock} />
                                <img src="/icons/chart.svg" alt="" className={styles.elementChart} />
                                <img src="/icons/letter-n.svg" alt="" className={styles.elementN} />
                                <img src="/icons/triangle.svg" alt="" className={styles.elementTriangle} />
                            </div>
                            <div className={styles.heroImage}>
                                <img src={heroImage} alt="Hero illustration" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className={styles.stats}>
                    <div className={styles.container}>
                        <div className={styles.statsWrapper}>
                            <div className={styles.statItem}>
                                <div className={styles.statIcon}>
                                    <FiUser size={24} />
                                </div>
                                <div className={styles.statInfo}>
                                    <h3>90+</h3>
                                    <p>Students</p>
                                </div>
                            </div>

                            <div className={styles.divider}></div>

                            <div className={styles.statItem}>
                                <div className={styles.statIcon}>
                                    <HiOutlineLocationMarker size={24} />
                                </div>
                                <div className={styles.statInfo}>
                                    <h3>30+</h3>
                                    <p>Courses</p>
                                </div>
                            </div>

                            <div className={styles.divider}></div>

                            <div className={styles.statItem}>
                                <div className={styles.statIcon}>
                                    <BiServer size={24} />
                                </div>
                                <div className={styles.statInfo}>
                                    <h3>50+</h3>
                                    <p>Instructors</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default HomePage;