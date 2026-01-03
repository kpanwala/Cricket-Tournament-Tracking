import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './login.css';
import { Link } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState(null);
  const [password, setPassword] = useState(null);

  if(sessionStorage.getItem('loggedIn')!==null){
    if(sessionStorage.getItem('isAdmin')==='true') navigate('/admin', { replace: true });
    else if(sessionStorage.getItem('isAdmin')==='false') navigate('/user', { replace: true });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Username:', username);
    console.log('Password:', password);
    setUsername(username);
    setPassword(password);

    if(username==null || username?.length<3 || password ===null || password?.length<3){
      alert("Please fill all fields properly");
    }
    else if(username==='admin' && password==='123456'){
        navigate('/admin', { replace: true });
        sessionStorage.setItem('loggedIn', true);
        sessionStorage.setItem('isAdmin', true);
    }
    else{
        navigate('/user', { replace: true });
        sessionStorage.setItem('loggedIn', true);
        sessionStorage.setItem('isAdmin', false);
    }
  };

  return (
    <div className='container'>
        <h1 className='login-title'>Login</h1>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input type="search" value={username || ""} onChange={(e)=>{setUsername(e.target.value)}} name="username" />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" value={password || ""} onChange={(e)=>{setPassword(e.target.value)}} name="password" />
          </div>

          <div className="form-group">
            <span className='small-font'>Don't have account <Link to="/createAccount">click here</Link></span>
          </div>

          <button className='float-start submit' type="submit">Login</button>
        </form>
    </div>
  );
};

export default Login;