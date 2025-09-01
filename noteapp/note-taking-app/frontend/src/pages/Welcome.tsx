import React from 'react';
import UserInfo from '../components/User/UserInfo';

const Welcome: React.FC = () => {
    return (
        <div className="welcome-container">
            <h1>Welcome to Your Note-Taking App!</h1>
            <UserInfo />
            <p>Start creating and managing your notes.</p>
        </div>
    );
};

export default Welcome;