import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = () => {
    const { user, loading } = useAuth();

    // Mientras el AuthContext verifica si hay token en localStorage, mostramos un mensaje
    if (loading) {
        return <div className="text-center mt-10 text-gray-500">Verificando sesión...</div>;
    }

    // Si no hay usuario, lo mandamos al login
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Si hay usuario, renderizamos la ruta hija (el componente que esté adentro)
    return <Outlet />;
};

export default ProtectedRoute;