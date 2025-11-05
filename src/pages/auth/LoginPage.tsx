import React, { useState } from 'react';
import { useAppDispatch } from '@/redux/hooks';
import { loginSuccess } from '@/redux/slice/authSlice';
import Button from '@/components/ui/Button/Button';
import Input from '@/components/ui/Input/Input';
import Card from '@/components/ui/Card/Card';
import styles from '@/styles/pages/auth/LoginPage.module.css';
import { useNavigate } from 'react-router-dom';
import { callLogin } from '@/config/api';
import { MdEmail } from 'react-icons/md';
import { RiLockPasswordLine } from 'react-icons/ri';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

import illustration from '@/assets/images/login-illustration.png.png';
import googleIcon from '@/assets/icons/iconGG.png';
import facebookIcon from '@/assets/icons/iconFB.png';

interface LoginForm {
    email: string;
    password: string;
}

const LoginPage: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const [form, setForm] = useState<LoginForm>({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const response = await callLogin(form.email, form.password);
            if (response.data?.status === 200 || response.data?.status === '200') {
                const responseData = response.data.data;
                if (!responseData || !responseData.user || !responseData.access) {
                    setError('Dữ liệu phản hồi không hợp lệ');
                    return;
                }
                dispatch(loginSuccess({
                    user: responseData.user,
                    access: responseData.access,
                    refresh: responseData.refresh
                }));
                navigate('/');
            } else {
                setError(response.data?.message || 'Đăng nhập thất bại');
            }
        } catch (err: any) {
            if (err.response?.status === 401) {
                setError('Email hoặc mật khẩu không đúng');
            } else if (err.response?.status === 500) {
                setError('Lỗi máy chủ, vui lòng thử lại sau');
            } else {
                setError(err.response?.data?.message || 'Đăng nhập thất bại. Vui lòng thử lại.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.pageWrapper}>
            <div className={styles.container}>
                <div className={styles.loginWrapper}>
                    <div className={styles.illustrationContainer}>
                        <img src={illustration} alt="Login illustration" className={styles.illustration} />
                    </div>

                    <div className={styles.formContainer}>
                        <Card className={styles.loginCard}>
                            <div className={styles.header}>
                                <h1 className={styles.welcomeText}>Welcome to</h1>
                                <h2 className={styles.brandName}>Design School</h2>
                            </div>

                            <div className={styles.socialButtons}>
                                <button type="button" className={styles.socialButton}>
                                    <img src={googleIcon} alt="Google" className={styles.socialIcon} />
                                    <span className={styles.socialText}>Login with Google</span>
                                </button>

                                <button type="button" className={styles.socialButton}>
                                    <img src={facebookIcon} alt="Facebook" className={styles.socialIcon} />
                                    <span className={styles.socialText}>Login with Facebook</span>
                                </button>
                            </div>

                            <div className={styles.divider}>
                                <span>OR</span>
                            </div>

                            <form onSubmit={handleSubmit} className={styles.form} noValidate>
                                <div className={styles.inputWrapper}>
                                    <MdEmail className={styles.inputIcon} />
                                    <Input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleInputChange}
                                        placeholder="example@gmail.com"
                                        required
                                    />
                                </div>

                                <div className={styles.inputWrapper}>
                                    <RiLockPasswordLine className={styles.inputIcon} />
                                    <Input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={form.password}
                                        onChange={handleInputChange}
                                        placeholder="••••••••••"
                                        required
                                    />
                                    <button
                                        type="button"
                                        className={styles.passwordToggle}
                                        onClick={() => setShowPassword(!showPassword)}
                                        tabIndex={-1}
                                    >
                                        {showPassword ?
                                            <AiOutlineEyeInvisible className={styles.passwordIcon} /> :
                                            <AiOutlineEye className={styles.passwordIcon} />
                                        }
                                    </button>
                                </div>

                                {error && <div className={styles.errorMessage}>{error}</div>}

                                <div className={styles.rememberForgot}>
                                    <label className={styles.checkbox}>
                                        <input type="checkbox" />
                                        <span>Remember me</span>
                                    </label>
                                    <a href="#" className={styles.forgotPassword}>
                                        Forgot Password?
                                    </a>
                                </div>

                                <Button
                                    type="submit"
                                    variant="primary"
                                    fullWidth
                                    loading={loading}
                                >
                                    Login
                                </Button>
                            </form>

                            <p className={styles.registerText}>
                                Don't have an account?
                                <a href="/register" className={styles.registerLink}>
                                    Register
                                </a>
                            </p>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;