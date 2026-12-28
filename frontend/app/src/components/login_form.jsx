import React from "react";
import "./login_form.css";
import { useState } from "react";
import { FaUser,FaLock } from "react-icons/fa";
import { FaLockOpen } from "react-icons/fa6";
import { useRef } from "react";
const LoginForm = () => {
  const [hide,sethide] = useState(true);
  const email = useRef(null);
  const password = useRef(null);
  const ConstructData = {
    email:String,
    password:String
  }
  function LoginHandler(e){
    e.preventDefault();

    ConstructData.email = email.current.value;
    ConstructData.password = password.current.value;

    console.log(ConstructData)
  }
  const togglePassword = () => {
    sethide(!hide);
  };

  return (
    <div className="wrapper">
      <form action="">
        <h1>Login</h1>
        
        <div className="input-box">
          <input ref={email} type="email" name="email" placeholder="Email" required />
          <FaUser  className="icon"/>
        </div>

        <div className="input-box">
          <input ref={password} type={hide ? "password" :"text" } name="password" placeholder="Password" required />
          {hide ? <FaLock className="icon" onClick={togglePassword} /> : <FaLockOpen onClick={togglePassword} className="icon" />}
        </div>
        
        <div className="consent-forgot">
            <label><input type="checkbox" />Remember me</label>
            <a href="#">Forgot password?</a>
        
        </div>
            <button type="submit" onClick={LoginHandler}>Login</button>
        
        <div className="register-link">
            <p>Don't have an account? <a href="register">Register</a></p>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
