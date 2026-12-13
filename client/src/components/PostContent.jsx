import React from 'react';
import { Link } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import CommentIcon from '@mui/icons-material/Comment';

const PostContent = ({ post, commentsCount }) => {
    return (
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-4 transition">
                <ArrowBackIcon fontSize="small" /> Volver al inicio
            </Link>
            
            <div className="flex justify-between items-start mb-4">
                <h1 className="text-3xl font-bold text-gray-900">{post.titulo}</h1>
                {post.categoria && (
                    <span className="bg-gray-900 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                        {post.categoria.nombre}
                    </span>
                )}
            </div>
            
            <p className="text-sm text-gray-500 mb-6">
                Por <span className="font-semibold">{post.autor.username}</span> • {post.fecha_publicacion}
            </p>
            
            {post.imagen && (
                <img src={post.imagen} alt={post.titulo} className="w-full h-80 object-cover rounded-lg mb-6" />
            )}
            
            <div className="text-gray-700 leading-relaxed mb-6 whitespace-pre-line">
                {post.contenido}
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-gray-600">
                    <ThumbUpIcon fontSize="small" /> {post.likes_count} Likes
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                    <CommentIcon fontSize="small" /> 
                    {commentsCount !== undefined ? commentsCount : post.comentarios_count} Comentarios
                </div>
            </div>
        </div>
    );
};

export default PostContent;