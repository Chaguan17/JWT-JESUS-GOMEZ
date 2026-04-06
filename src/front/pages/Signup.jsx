import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Signup = () => {
    const { store, dispatch } = useGlobalReducer();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const backendUrl = import.meta.env.VITE_BACKEND_URL.replace(/\/$/, "");

        const response = await fetch(`${backendUrl}/api/signup`, {
            method: "POST",
            body: JSON.stringify({ email, password }),
            headers: { "Content-Type": "application/json" }
        });

        if (response.ok) {
            alert("¡Usuario creado con éxito!");
            navigate("/login");
        } else {
            const errorData = await response.json();
            alert("Error: " + (errorData.msg || "No se pudo registrar"));
        }
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "450px" }}>
            <div className="card shadow-lg p-4 border-0">
                <h2 className="text-center mb-4 fw-bold text-primary">Crear Cuenta</h2>
                <p className="text-center text-muted mb-4">Únete para acceder a la zona privada</p>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Correo Electrónico</label>
                        <input
                            type="email"
                            className="form-control form-control-lg"
                            placeholder="ejemplo@correo.com"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="form-label fw-semibold">Contraseña</label>
                        <input
                            type="password"
                            className="form-control form-control-lg"
                            placeholder="Mínimo 8 caracteres"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="d-grid gap-2 d-md-flex justify-content-md-between align-items-center">
                        <button type="submit" className="btn btn-primary btn-lg px-4">
                            Registrarme
                        </button>

                        <Link to="/login" className="btn btn-link text-decoration-none">
                            Ya tengo cuenta
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};