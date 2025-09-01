import React, { useState } from 'react';

const OTP: React.FC<{ onVerify: (otp: string) => void }> = ({ onVerify }) => {
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setOtp(e.target.value);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (otp.length !== 6) {
            setError('OTP must be 6 digits long.');
            return;
        }
        setError('');
        onVerify(otp);
    };

    return (
        <div className="otp-container">
            <h2>Enter OTP</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={otp}
                    onChange={handleChange}
                    placeholder="Enter OTP"
                    maxLength={6}
                    required
                />
                {error && <p className="error-message">{error}</p>}
                <button type="submit">Verify OTP</button>
            </form>
        </div>
    );
};

export default OTP;