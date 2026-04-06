import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Private = () => {
    const { store, dispatch } = useGlobalReducer();
    const navigate = useNavigate();

    useEffect(() => {
        const token = sessionStorage.getItem("token");
        if (!token) {
            navigate("/login");
        }
    }, [store.token, navigate]);

    const handleLogout = () => {
        sessionStorage.removeItem("token");
        dispatch({ type: "logout" });
        navigate("/login");
    };

    return (
        <div className="container mt-5 text-center">
            <div className="card shadow-lg p-5">
                <h1 className="text-success mb-4">🚀 Bienvenido a tu Área Privada</h1>
                <p className="lead">Has iniciado sesión correctamente y tu token es válido.</p>

                <div className="my-4">
                    <img
                        src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJueXN4bm94bm94bm94bm94bm94bm94bm94bm94bm94bm94JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/3o7TKMGpxvfJuk9Vv2/giphy.gif"
                        alt="Éxito"
                        className="rounded img-fluid"
                        style={{ maxWidth: "300px" }}
                    />
                </div>

                <hr />
                <button
                    onClick={handleLogout}
                    className="btn btn-danger btn-lg mt-3"
                >
                    <i className="fas fa-sign-out-alt me-2"></i> Cerrar Sesión
                </button>
            </div>
        </div>
    );
};