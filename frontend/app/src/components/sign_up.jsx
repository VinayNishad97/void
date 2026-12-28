import React from "react";
import { useState } from "react";
import "./sign_up.css";
import { MdEmail } from "react-icons/md";
import { FaLock, FaLockOpen } from "react-icons/fa";
import { FaUser } from "react-icons/fa";



function SignUp(){  
   const [hide,sethide] = useState(true);
  
   const togglePassword = () => sethide(!hide);

 return(
    <div className="wrapper">
     
      <form>
         <h1>Sign up</h1>
     
         <div className="input-box">
            <input type="email" name="email" placeholder="Enter your email" required />
           <MdEmail className="icon" />
         </div>
     
         <div className="input-box">
            <input type="text" name="fullname" placeholder="Enter your full name" required />
            <FaUser  className="icon"/>
         </div>
     
         <div className="input-box">
            <input type={hide ? "password":"text" } name="password" placeholder="create your password" required />
             {hide ? <FaLock className="icon" onClick={togglePassword}/> : <FaLockOpen className="icon" onClick={togglePassword}/>}
         </div>
     
         <div className="consent-box">
            <label><input type="checkbox"  required />I agree  <a  className="link" href="#">terms</a> & <a  className="link" href="#">condition</a> </label>
         </div>
     
            <button type="submit">Get started</button>
            <label className="last">Already have an account?<a href="/" className="link">Login</a></label>
     
      </form>
    </div>
 );
}

export default SignUp;

