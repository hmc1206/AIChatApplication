import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        //email and password validation
        if(!email.trim()){
            alert("please enter your email");
            return;
        }

        if(!email.includes("@")){
            alert("please enter a valid email");
            return;
        }

        if(!password.trim()){
            alert("please enter your password");
            return;
        }

        if(password.length < 6){
            alert("password must be at least 6 characters long");
            return;
        }

        //login
        login(email, password);
        //to chat page
        navigate("/chat");
    };

    return (
        <div className="max-w-md mx-auto mt-20 p-6 boarder rounded-lg shadow">
            <h1 className="text-3xl font-bold mb-4">Login</h1>
            <div className="space-y-4">
                <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />

                <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />

                <Button
                className="w-full"
                onClick={handleLogin}
                >
                Login
                </Button>
            </div>
        </div>
    )
}