import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import Welcome from './pages/Welcome';
import NotFound from './pages/NotFound';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import OTP from './components/Auth/OTP';
import NoteList from './components/Notes/NoteList';
import NoteForm from './components/Notes/NoteForm';
import UserInfo from './components/User/UserInfo';

const App: React.FC = () => {
  return (
    <Router>
      <Switch>
        <Route path="/" exact component={Home} />
        <Route path="/welcome" component={Welcome} />
        <Route path="/login" component={Login} />
        <Route path="/signup" component={Signup} />
        <Route path="/otp" component={OTP} />
        <Route path="/notes" component={NoteList} />
        <Route path="/note/new" component={NoteForm} />
        <Route path="/user" component={UserInfo} />
        <Route component={NotFound} />
      </Switch>
    </Router>
  );
};

export default App;