import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '', confirmPassword: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            return setError('Las contraseñas no coinciden');
        }
        setLoading(true);
        setError('');
        try {
            // 1. Creamos el usuario
            await api.post('/register/', {
                username: formData.username,
                email: formData.email,
                password: formData.password
            });
            
            // 2. Iniciamos sesión automáticamente
            await login(formData.username, formData.password);
            
            // 3. Redirigimos al Home
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.username?.[0] || 'Error al registrarse');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-bold text-center mb-6">Crear Cuenta</h2>
                {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Usuario</label>
                        <input type="text" placeholder="Nombre de usuario" className="w-full border rounded-lg p-2 mt-1"
                            onChange={(e) => setFormData({...formData, username: e.target.value})} required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input type="email" placeholder="Email" className="w-full border rounded-lg p-2 mt-1"
                            onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Contraseña</label>
                        <input type="password" placeholder="Contraseña" className="w-full border rounded-lg p-2 mt-1"
                            onChange={(e) => setFormData({...formData, password: e.target.value})} required />
                        <p className="text-xs text-gray-500 mt-1">Mínimo 8 caracteres.</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Confirmar Contraseña</label>
                        <input type="password" placeholder="Confirmar contraseña" className="w-full border rounded-lg p-2 mt-1"
                            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} required />
                    </div>
                    <button type="submit" disabled={loading} className="w-full bg-gray-900 text-white py-2 rounded-lg font-bold hover:bg-gray-800">
                        {loading ? 'Registrando...' : 'Registrarse'}
                    </button>
                </form>
                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600">¿Ya tienes cuenta?</p>
                    <Link to="/login" className="block w-full mt-2 border border-gray-300 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">
                        Inicia sesión aquí
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Register;