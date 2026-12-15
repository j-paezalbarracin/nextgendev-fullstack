import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import PersonIcon from '@mui/icons-material/Person';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import SearchIcon from '@mui/icons-material/Search';
import HomeIcon from '@mui/icons-material/Home';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import LoginIcon from '@mui/icons-material/Login';

const SidebarLeft = () => {
    const { user, logout } = useAuth();
    const [categorias, setCategorias] = useState([]);

    useEffect(() => {
        api.get('/categorias/')
            .then(res => setCategorias(res.data.results || res.data))
            .catch(err => console.error("Error cargando categorías", err));
    }, []);

    return (
        <aside className="w-64 bg-[#a1a0a042] h-full border-r border-[#b3b1b1] flex flex-col overflow-hidden">
            {/* Contenido superior: perfil y menú (fijos, sin scroll) */}
            <div className="p-4 pb-0 shrink-0">
                {/* 1. PERFIL / LOGIN */}
                <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-2 flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
                        {user?.perfil?.avatar ? (
                            <img src={user.perfil.avatar} alt="Avatar" className="w-full h-full object-cover" />
                        ) : (
                            <PersonIcon className="text-gray-500" style={{ fontSize: 40 }} />
                        )}
                    </div>
                    
                    {user ? (
                        <>
                            <h3 className="font-bold text-gray-800">{user.username}</h3>
                            <Link to={`/profile/${user.username}`} className="flex items-center justify-center gap-2 w-full mt-2 text-sm border border-gray-400 py-1 rounded-lg hover:bg-gray-200 transition bg-white">
                                <PersonIcon fontSize="small" /> Perfil
                            </Link>
                            <button onClick={logout} className="flex items-center justify-center gap-2 w-full mt-2 text-sm border border-gray-400 py-1 rounded-lg hover:bg-gray-200 transition bg-white">
                                <ExitToAppIcon fontSize="small" /> Cerrar Sesión
                            </button>
                        </>
                    ) : (
                        <>
                            <h3 className="font-bold text-gray-800">Invitado</h3>
                            <Link to="/login" className="flex items-center justify-center gap-2 w-full mt-2 text-sm border border-gray-400 py-1 rounded-lg hover:bg-gray-200 transition bg-white">
                                <LoginIcon fontSize="small" /> Iniciar Sesión
                            </Link>
                            <div className="bg-white p-4 rounded-xl shadow-sm mt-4 text-center">
                                <RocketLaunchIcon className="text-gray-900 mb-2" style={{ fontSize: 36 }} />
                                <h3 className="font-bold text-gray-900 mb-1">¡Únete a la comunidad!</h3>
                                <p className="text-xs text-gray-500 mb-4">
                                    Comparte tus ideas y conecta con otros creadores.
                                </p>
                                <Link to="/register" className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white text-sm font-bold py-2 rounded-lg hover:bg-gray-800 transition">
                                    <PersonAddIcon fontSize="small" /> Registrarse
                                </Link>
                            </div>
                        </>
                    )}
                </div>

                {/* 2. MENÚ GENERAL */}
                <div className="mb-4 space-y-3">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <SearchIcon className="text-gray-400" fontSize="small" />
                        </div>
                        <input 
                            type="text" 
                            placeholder="Buscar por título..." 
                            className="w-full pl-10 pr-3 py-2 bg-white border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                        />
                    </div>
                    {user && (
                        <>
                            <Link to="/create" className="flex items-center justify-between w-full bg-gray-900 text-white text-sm py-2 px-4 rounded-lg font-medium hover:bg-gray-800 transition">
                                <span className="flex items-center gap-2"><AddCircleIcon fontSize="small" /> Nuevo Post</span>
                            </Link>
                            <Link to="/feed" className="flex items-center justify-between w-full bg-gray-900 text-white text-sm py-2 px-4 rounded-lg font-medium hover:bg-gray-800 transition">
                                <span className="flex items-center gap-2"><NewspaperIcon fontSize="small" /> Mi Feed</span>
                            </Link>
                            <Link to="/saved" className="flex items-center justify-between w-full bg-gray-900 text-white text-sm py-2 px-4 rounded-lg font-medium hover:bg-gray-800 transition">
                                <span className="flex items-center gap-2"><BookmarkIcon fontSize="small" /> Mis Guardados</span>
                            </Link>
                        </>
                    )}
                    <Link to="/" className="flex items-center justify-between w-full bg-gray-900 text-white text-sm py-2 px-4 rounded-lg font-medium hover:bg-gray-800 transition">
                        <span className="flex items-center gap-2"><HomeIcon fontSize="small" /> Todos los posts</span>
                    </Link>
                </div>
            </div>

            {/* 3. CATEGORÍAS: esta sección es la única que hace scroll */}
            <div className="px-4 flex-1 min-h-0 flex flex-col overflow-hidden">
                <h4 className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-2 shrink-0">Categorías</h4>
                {user?.is_staff && (
                    <Link to="/crear-categoria" className="flex items-center justify-between w-full bg-gray-900 text-white text-sm py-2 px-4 rounded-lg font-medium mb-2 hover:bg-gray-800 transition shrink-0">
                        <span className="flex items-center gap-2"><AddCircleIcon fontSize="small" /> Nueva categoría</span>
                    </Link>
                )}
                <ul className="space-y-1 text-sm text-gray-700 overflow-y-auto scrollbar-hide flex-1 min-h-0">
                    {categorias.map(cat => (
                        <li key={cat.id}>
                            <Link to={`/categoria/${cat.id}`} className="flex items-center justify-between px-2 py-1 rounded hover:bg-gray-200 transition">
                                <span className="flex items-center gap-2"><LocalOfferIcon fontSize="small" className="text-gray-400" /> {cat.nombre}</span>
                                <span className="bg-white text-gray-600 text-xs px-2 py-0.5 rounded-full border border-gray-300">
                                    {cat.posts_count}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* 4. FOOTER */}
            <div className="p-4 border-t border-[#b3b1b1] shrink-0 bg-[#a1a0a042]">
                <div className="flex justify-center gap-3 mb-3">
                    <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-800 hover:text-white transition shadow-sm"><TwitterIcon fontSize="small" /></a>
                    <a href="https://github.com/j-paezalbarracin" target="_blank" className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-800 hover:text-white transition shadow-sm"><GitHubIcon fontSize="small" /></a>
                    <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-800 hover:text-white transition shadow-sm"><LinkedInIcon fontSize="small" /></a>
                    <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-800 hover:text-white transition shadow-sm"><FacebookIcon fontSize="small" /></a>
                </div>
                <div className="text-center text-xs text-gray-600 flex justify-center gap-2 mb-1">
                    <a href="#" className="hover:underline">Política de Privacidad</a>
                    <span>•</span>
                    <a href="#" className="hover:underline">Términos de Uso</a>
                </div>
                <p className="text-center text-xs text-gray-600">© 2026 NextGenDev. Todos los derechos reservados.</p>
            </div>
        </aside>
    );
};

export default SidebarLeft;