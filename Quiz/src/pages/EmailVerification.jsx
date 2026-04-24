import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import './EmailVerification.css';

export default function EmailVerification() {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const [purpose, setPurpose] = useState('email-verification');
    const navigate = useNavigate();

    const handleSendOTP = async (e) => {
        e.preventDefault();
        if (!email) {
            toast.error('Please enter an email');
            return;
        }

        setLoading(true);
        try {
            await axios.post('http://localhost:5000/api/auth/send-otp', {
                email,
                purpose
            });
            toast.success('OTP sent to your email!');
            setStep(2);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to send OTP');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        if (!otp) {
            toast.error('Please enter OTP');
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post('http://localhost:5000/api/auth/verify-otp', {
                email,
                otp,
                purpose
            });

            if (response.data.verified) {
                toast.success('Email verified successfully!');
                localStorage.setItem('verifiedEmail', email);

                if (purpose === 'email-verification') {
                    setTimeout(() => navigate('/login'), 2000);
                } else if (purpose === 'password-reset') {
                    setTimeout(() => navigate('/reset-password', { state: { email } }), 2000);
                }
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Invalid OTP');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="email-verification-container">
            <div className="verification-card">
                <div className="verification-header">
                    <h1>📧 Email Verification</h1>
                </div>

                <div className="purpose-selector">
                    <label>
                        <input
                            type="radio"
                            value="email-verification"
                            checked={purpose === 'email-verification'}
                            onChange={(e) => setPurpose(e.target.value)}
                            disabled={step === 2}
                        />
                        Email Verification
                    </label>
                    <label>
                        <input
                            type="radio"
                            value="password-reset"
                            checked={purpose === 'password-reset'}
                            onChange={(e) => setPurpose(e.target.value)}
                            disabled={step === 2}
                        />
                        Password Reset
                    </label>
                </div>

                {step === 1 ? (
                    <form onSubmit={handleSendOTP}>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        <button type="submit" disabled={loading} className="submit-btn">
                            {loading ? 'Sending...' : 'Send OTP'}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleVerifyOTP}>
                        <div className="email-display">
                            <p>OTP sent to: <strong>{email}</strong></p>
                            <button
                                type="button"
                                className="change-email-btn"
                                onClick={() => setStep(1)}
                            >
                                Change Email
                            </button>
                        </div>

                        <div className="form-group">
                            <label>Enter OTP (6 digits)</label>
                            <input
                                type="text"
                                maxLength="6"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                                placeholder="000000"
                                required
                                className="otp-input"
                            />
                        </div>

                        <div className="otp-info">
                            <p>Check your email for the 6-digit OTP</p>
                            <p className="expires">Valid for 10 minutes</p>
                        </div>

                        <button type="submit" disabled={loading} className="submit-btn">
                            {loading ? 'Verifying...' : 'Verify OTP'}
                        </button>

                        <button
                            type="button"
                            className="resend-btn"
                            onClick={handleSendOTP}
                            disabled={loading}
                        >
                            Resend OTP
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
