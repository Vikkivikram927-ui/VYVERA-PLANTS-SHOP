import { API } from "../../config";
import "./Login.css";

export default function Login({ onLogin }) {
    const login = async (email, password) => {
        try {
            const res = await fetch(`${API}/adminlogin`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();
            if (!data.success) return alert(data.message);

            localStorage.setItem("token", data.token);
            onLogin();
        } catch {
            alert("Could not reach the server");
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        login(e.target.email.value, e.target.password.value);
    };

    return (
        <div className="login-page">
            <form className="login-box" onSubmit={handleSubmit}>
                <h2>Admin Login</h2>
                <input name="email" type="email" placeholder="Email" required />
                <input name="password" type="password" placeholder="Password" required />
                <button type="submit">Login</button>
                <button type="button" onClick={() => login("demo@example.com", "demo123")}>
                    Demo Login
                </button>
            </form>
        </div>
    );
}