import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useState } from "react";
import "./sign_up.css";
import { MdEmail } from "react-icons/md";
import { FaLock, FaLockOpen } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { useRef } from "react";

function SignUp() {
    const [hide, sethide] = useState(true);
    const togglePassword = () => sethide(!hide);
    const navigate = useNavigate();
    const fullname = useRef(null);
    const password = useRef(null);
    const email = useRef(null);
    const ConsTructedData = {
        name: String,
        email: String,
        password: String,
    };
    async function handleSubmit(e) {
        e.preventDefault();
        ConsTructedData.name = fullname.current.value;
        ConsTructedData.password = password.current.value;
        ConsTructedData.email = email.current.value;
        try {
            const response = await fetch("http://localhost:3000/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(ConsTructedData),
            });
            if (!response.ok) {
                console.log("Registration failed");
            } else {
                toast.success("Registration successful! Redirecting...");
                // bhai ye "/" home page hota hai /login pe login ker 
                navigate("/");
            }
        } catch (error) {
            console.log("error", error);
        }
    }
    return (
        <div className="wrapper">
            <form>
                <h1>Sign up</h1>

                <div className="input-box">
                    <input
                        ref={email}
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        required
                    />
                    <MdEmail className="icon" />
                </div>

                <div className="input-box">
                    <input
                        ref={fullname}
                        type="text"
                        name="fullname"
                        placeholder="Enter your full name"
                        required
                    />
                    <FaUser className="icon" />
                </div>

                <div className="input-box">
                    <input
                        ref={password}
                        type={hide ? "password" : "text"}
                        name="password"
                        placeholder="create your password"
                        required
                    />
                    {hide ? (
                        <FaLock className="icon" onClick={togglePassword} />
                    ) : (
                        <FaLockOpen className="icon" onClick={togglePassword} />
                    )}
                </div>

                <div className="consent-box">
                    <label>
                        <input type="checkbox" required />I agree{" "}
                        <a className="link" href="#">
                            terms
                        </a>{" "}
                        &{" "}
                        <a className="link" href="#">
                            condition
                        </a>{" "}
                    </label>
                </div>

                <button type="submit" onClick={handleSubmit}>
                    Get started
                </button>
                <label className="last">
                    Already have an account?
                    <a href="/" className="link">
                        Login
                    </a>
                </label>
            </form>
        </div>
    );
}

export default SignUp;
