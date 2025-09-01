import React from 'react';

interface UserInfoProps {
    user: {
        name: string;
        email: string;
        createdAt: string;
    };
}

const UserInfo: React.FC<UserInfoProps> = ({ user }) => {
    return (
        <div className="user-info">
            <h2>Welcome, {user.name}!</h2>
            <p>Email: {user.email}</p>
            <p>Member since: {new Date(user.createdAt).toLocaleDateString()}</p>
        </div>
    );
};

export default UserInfo;