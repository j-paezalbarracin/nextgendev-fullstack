import React from 'react';
import { Link } from 'react-router-dom';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import CommentIcon from '@mui/icons-material/Comment';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useLike } from '../hooks/useLike';
import { useSavePost } from '../hooks/useSavePost'; 

const PostCard = ({ post }) => {
    const { likes, isLiked, handleLike } = useLike(post.likes_count, post.is_liked);
    // Usamos el hook de guardado
    const { isSaved, handleSave, loading: saving } = useSavePost(post.id, post.is_saved);

    return (
        <div className="bg-white rounded-xl shadow-md mb-6 transition-all duration-300 hover:shadow-lg overflow-hidden flex flex-col">
            
            {/* Imagen */}
            {post.imagen && (
                <img 
                    src={post.imagen} 
                    alt={post.titulo} 
                    className="w-full h-64 object-cover"
                />
            )}
            
            {/* Contenido de la tarjeta */}
            <div className="p-6 flex-1 flex flex-col">
                
                {/* Título y Badge de Categoría */}
                <div className="flex justify-between items-start mb-2">
                    <Link to={`/post/${post.id}`} className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition">
                        {post.titulo}
                    </Link>
                    
                    {post.categoria && (
                        <span className="bg-gray-900 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                            {post.categoria.nombre}
                        </span>
                    )}
                </div>
                
                {/* Metadatos */}
                <p className="text-sm text-gray-500 mb-4">
                    Por <span className="font-semibold text-gray-700">{post.autor.username}</span> • {post.fecha_publicacion}
                </p>
                
                {/* Contenido */}
                <p className="text-gray-700 leading-relaxed mb-6 flex-1">
                    {post.contenido}
                </p>
                
                {/* Acciones */}
                <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                    
                    {/* Botón de Like */}
                    <button 
                        onClick={() => handleLike(post.id)} 
                        className={`flex items-center gap-2 text-sm font-medium transition-colors duration-200 ${
                            isLiked ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'
                        }`}
                    >
                        {isLiked ? (
                            <ThumbUpIcon fontSize="small" className="!text-gray-600" />
                        ) : (
                            <ThumbUpOutlinedIcon fontSize="small" />
                        )}
                        <span className="!text-gray-600">{likes}</span>
                    </button>
                    
                    {/* Comentarios */}
                    <Link 
                        to={`/post/${post.id}`} 
                        className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition"
                    >
                        <CommentIcon fontSize="small" />
                        <span>{post.comentarios_count}</span>
                    </Link>
                    
                    {/* Botón de Guardar Dinámico */}
                    <button 
                        onClick={handleSave}
                        disabled={saving}
                        className={`transition ${isSaved ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
                        title={isSaved ? "Quitar de guardados" : "Guardar post"}
                    >
                        {isSaved ? (
                            <BookmarkIcon fontSize="small" />
                        ) : (
                            <BookmarkBorderIcon fontSize="small" />
                        )}
                    </button>
                    
                    {/* Botón Leer más */}
                    <Link 
                        to={`/post/${post.id}`} 
                        className="ml-auto bg-gray-900 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-gray-800 transition flex items-center gap-2"
                    >
                        Leer más <ArrowForwardIcon fontSize="small" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PostCard;