import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './createAccount.css';

const CreateAccount = ()=>{
    const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Username:', username);
    console.log('Password:', password);
    setUsername(username);
    setPassword(password);

    if(username==null || password ===null){
        alert("Please fill all fields properly");
    }
    else{
        // Add the values in DB.
        navigate('/login', { replace: true });
    }
  };

  let cssStyle ={
    'display': 'flex',
    'justify-content': 'center',
    'align-items': 'center',
    'height': '100vh'
  };

  let marginAround={
    'margin': '2rem'
  }

  return (
    <div className='container'>
        <h1 className='login-title'>Create Account</h1>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input type="text" value={username} name="username" />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" value={password} name="password" />
          </div>

          <div className="btn-group">
            <button className='float-start' type="submit">Create Account</button>
          </div>
        </form>
    </div>
  );
}

export default CreateAccount;