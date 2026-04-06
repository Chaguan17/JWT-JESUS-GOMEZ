import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // Importamos Link
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Login = () => {
    const { store, dispatch } = useGlobalReducer();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        const backendUrl = import.meta.env.VITE_BACKEND_URL.replace(/\/$/, "");

        try {
            const response = await fetch(`${backendUrl}/api/token`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            if (response.ok) {
                const data = await response.json();
                sessionStorage.setItem("token", data.access_token);
                dispatch({ type: "login", payload: data.access_token });
                navigate("/private");
            } else {
                alert("Email o contraseña incorrectos");
            }
        } catch (error) {
            console.error("Error en el login:", error);
        }
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "450px" }}>
            <div className="card shadow p-4 border-0">
                <h2 className="text-center mb-4 fw-bold">Iniciar Sesión</h2>
                <form onSubmit={handleLogin}>
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            placeholder="tu@email.com"
                            onChange={e => setEmail(e.target.value)}
                            value={email}
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="form-label fw-semibold">Contraseña</label>
                        <input
                            type="password"
                            className="form-control"
                            placeholder="********"
                            onChange={e => setPassword(e.target.value)}
                            value={password}
                            required
                        />
                    </div>
                    <div className="d-grid gap-2 d-md-flex justify-content-md-between">
                        <button type="submit" className="btn btn-primary px-4">
                            Entrar
                        </button>

                        <Link to="/signup" className="btn btn-outline-secondary px-4">
                            Registrarse
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};