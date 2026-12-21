
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminLogin } from "../services/api";
import { useAuth } from "../services/AuthContext";

function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        setError("");

        adminLogin(email, password)
            .then(data => {
                if (!data.token) {
                    throw new Error("JWT token not received");
                }

                login(data.token);

                navigate("/admin/dashboard");
            })
            .catch(error => {
                setError(error.message);
            });
    };

    return (
        <div className="form-container">
            <h1>Admin Login</h1>

            <form onSubmit={handleLogin}>
                <input
                     type="email"
                     placeholder="Enter Email"
                     value={email}
                     onChange={e => setEmail(e.target.value)}
                     autoComplete="off"
                     required
                />

                <input
                     type="password"
                     placeholder="Enter Password"
                     value={password}
                     onChange={e => setPassword(e.target.value)}
                     autoComplete="new-password"
                     required
                />

                {error && <p className="error">{error}</p>}

                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default AdminLogin;
