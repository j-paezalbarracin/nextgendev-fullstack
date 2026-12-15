import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(username, password);
            navigate('/');
        } catch (err) {
            setError('Usuario o contraseña incorrectos');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            {/* Mismo ancho que la tarjeta de Registro (600px) */}
            <div className="bg-white rounded-xl shadow-lg p-10 w-[600px]">
                
                {/* Icono y Título */}
                <div className="flex flex-col items-center mb-8">
                    <LoginIcon className="text-gray-900 mb-3" style={{ fontSize: 48 }} />
                    <h1 className="text-3xl font-bold text-gray-900">Bienvenido</h1>
                    <p className="text-gray-500 mt-2">Inicia sesión en tu cuenta</p>
                </div>

                {error && (
                    <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-base font-bold text-gray-700 mb-2">Usuario</label>
                        <input
                            type="text"
                            placeholder="Ingresa tu usuario"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-900"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-base font-bold text-gray-700 mb-2">Contraseña</label>
                        <input
                            type="password"
                            placeholder="Ingresa tu contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-900"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-white transition ${
                            loading ? 'bg-gray-400' : 'bg-gray-900 hover:bg-gray-800'
                        }`}
                    >
                        <LoginIcon fontSize="small" />
                        {loading ? 'Iniciando...' : 'Iniciar Sesión'}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-gray-500 mb-4">¿No tienes cuenta?</p>
                    <Link
                        to="/register"
                        className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-gray-900 text-gray-900 font-bold hover:bg-gray-50 transition"
                    >
                        <PersonAddIcon fontSize="small" />
                        Regístrate gratis
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default Login;