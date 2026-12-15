import React from 'react';
import { Link } from 'react-router-dom';
import BarChartIcon from '@mui/icons-material/BarChart';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import StarIcon from '@mui/icons-material/Star';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import PersonIcon from '@mui/icons-material/Person';
import { useSidebarRight } from '../hooks/useSidebarRight';

const SidebarRight = () => {
    const { estadisticas, posts_populares, autores_destacados, loading } = useSidebarRight();

    if (loading) {
        return (
            <aside className="w-72 bg-[#a1a0a042] h-full p-4 border-l border-[#b3b1b1] hidden xl:block">
                <p className="text-sm text-gray-500">Cargando...</p>
            </aside>
        );
    }

    return (
        <aside className="w-72 bg-[#a1a0a042] h-full p-4 border-l border-[#b3b1b1] hidden xl:block overflow-y-auto scrollbar-hide">
            
            {/* 1. ESTADÍSTICAS */}
            <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
                <h4 className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                    <BarChartIcon fontSize="small" /> Estadísticas
                </h4>
                <div className="space-y-2">
                    <div className="flex justify-between text-sm text-gray-600 bg-gray-50 p-2 rounded">
                        <span>Posts</span> <strong>{estadisticas.posts}</strong>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600 bg-gray-50 p-2 rounded">
                        <span>Usuarios</span> <strong>{estadisticas.usuarios}</strong>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600 bg-gray-50 p-2 rounded">
                        <span>Comentarios</span> <strong>{estadisticas.comentarios}</strong>
                    </div>
                </div>
            </div>

            {/* 2. POSTS POPULARES */}
            <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
                <h4 className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                    <LocalFireDepartmentIcon fontSize="small" /> Posts Populares
                </h4>
                <ul className="space-y-3">
                    {posts_populares.map(post => (
                        <li key={post.id}>
                            <Link to={`/post/${post.id}`} className="text-sm text-gray-600 hover:text-gray-900">
                                {post.titulo.length > 30 ? post.titulo.slice(0, 30) + '...' : post.titulo}
                                <span className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                                    <ThumbUpIcon style={{ fontSize: 14 }} /> {post.likes_count}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* 3. AUTORES DESTACADOS */}
            <div className="bg-white rounded-xl shadow-sm p-4">
                <h4 className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                    <StarIcon fontSize="small" /> Autores Destacados
                </h4>
                <div className="space-y-3">
                    {autores_destacados.map(autor => (
                        <Link to={`/profile/${autor.username}`} key={autor.id} className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-gray-500 overflow-hidden">
                                {autor.avatar ? (
                                    <img src={autor.avatar} alt={autor.username} className="w-full h-full object-cover" />
                                ) : (
                                    <PersonIcon />
                                )}
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-800">{autor.username}</p>
                                <p className="text-xs text-gray-500">{autor.posts_count} posts</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

        </aside>
    );
};

export default SidebarRight;