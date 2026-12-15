import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import CommentIcon from '@mui/icons-material/Comment';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import { useAuth } from '../context/AuthContext';
import ConfirmDelete from './ConfirmDelete';

const PostContent = ({ 
    post, 
    commentsCount, 
    onDelete, 
    deleting,
    isSaved,
    onSave,
    saving
}) => {
    const { user } = useAuth();
    const [showConfirm, setShowConfirm] = useState(false);

    const isAuthor = user && user.username === post.autor.username;

    const handleConfirmDelete = () => {
        setShowConfirm(false);
        onDelete();
    };

    return (
        <>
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

                {isAuthor && (
                    <div className="flex gap-2 mb-6">
                        <Link 
                            to={`/post/${post.id}/edit`}
                            className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition"
                        >
                            <EditIcon fontSize="small" /> Editar
                        </Link>
                        <button 
                            onClick={() => setShowConfirm(true)}
                            disabled={deleting}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
                                deleting ? 'bg-red-50 text-red-400 cursor-not-allowed' : 'bg-red-100 text-red-700 hover:bg-red-200'
                            }`}
                        >
                            <DeleteIcon fontSize="small" /> {deleting ? 'Eliminando...' : 'Eliminar'}
                        </button>
                    </div>
                )}

                <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-gray-600">
                        <ThumbUpIcon fontSize="small" /> {post.likes_count} Likes
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                        <CommentIcon fontSize="small" /> 
                        {commentsCount !== undefined ? commentsCount : post.comentarios_count} Comentarios
                    </div>
                    
                    <button 
                        onClick={onSave}
                        disabled={saving}
                        className={`flex items-center gap-2 ml-auto transition ${
                            isSaved ? 'text-gray-900 font-medium' : 'text-gray-500 hover:text-gray-900'
                        }`}
                    >
                        {isSaved ? <BookmarkIcon fontSize="small" /> : <BookmarkBorderIcon fontSize="small" />}
                        {saving ? 'Guardando...' : (isSaved ? 'Guardado' : 'Guardar')}
                    </button>
                </div>
            </div>

            {showConfirm && (
                <ConfirmDelete 
                    postTitle={post.titulo} 
                    onConfirm={handleConfirmDelete} 
                    onCancel={() => setShowConfirm(false)} 
                />
            )}
        </>
    );
};

export default PostContent;