import React from 'react';
import { Link } from 'react-router-dom';
import UserInfo from '../components/User/UserInfo';
import NoteList from '../components/Notes/NoteList';
import NoteForm from '../components/Notes/NoteForm';

const Home: React.FC = () => {
    return (
        <div className="home-container">
            <h1>Welcome to Your Note Taking App</h1>
            <UserInfo />
            <NoteForm />
            <NoteList />
            <Link to="/logout">Logout</Link>
        </div>
    );
};

export default Home;