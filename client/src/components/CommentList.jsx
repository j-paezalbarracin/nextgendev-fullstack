import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PersonIcon from '@mui/icons-material/Person';
import SendIcon from '@mui/icons-material/Send';
import CommentIcon from '@mui/icons-material/Comment';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import { useAuth } from '../context/AuthContext';

const CommentList = ({ comments, onAddComment, isConnected }) => {
    const { user } = useAuth();
    const [newComment, setNewComment] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;
        
        await onAddComment(newComment);
        setNewComment('');
    };

    return (
        <>
            {user ? (
                <form onSubmit={handleSubmit} className="mb-6">
                    <textarea
                        className="w-full border border-gray-300 rounded-lg p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-900 mb-3 bg-white"
                        rows="3"
                        placeholder="Escribe tu comentario..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                if (newComment.trim() && isConnected) {
                                    handleSubmit(e);
                                }
                            }
                        }}
                    />
                    <button 
                        type="submit" 
                        disabled={!isConnected}
                        className={`px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                            isConnected 
                                ? 'bg-gray-900 text-white hover:bg-gray-800' 
                                : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                        }`}
                    >
                        <SendIcon fontSize="small" /> 
                        {isConnected ? 'Comentar' : 'Conectando...'}
                    </button>
                </form>
            ) : (
                <div className="bg-[#e0f7fa] text-[#006064] p-4 rounded-lg mb-6 flex items-center gap-2 border border-[#b2ebf2]">
                    <PriorityHighIcon/>
                    <p>
                        <Link to="/login" className="font-bold hover:underline">Inicia sesión</Link> o 
                        <Link to="/register" className="font-bold hover:underline ml-1">regístrate</Link> para comentar.
                    </p>
                </div>
            )}

            <div className="bg-white rounded-xl shadow-md p-6 mb-10">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <CommentIcon /> Comentarios ({comments.length})
                </h3>
                
                {comments.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                        <VisibilityOffIcon fontSize="large" className="mb-3 text-gray-600" />
                        <p className="text-gray-600">No hay comentarios aún. ¡Sé el primero!</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {comments.map(comment => (
                            <div key={comment.id} className="bg-gray-50 p-4 rounded-lg">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-2">
                                        <PersonIcon fontSize="small" className="text-gray-400" />
                                        <strong className="text-gray-800">{comment.autor.username}</strong>
                                    </div>
                                    <span className="text-xs text-gray-500">{comment.fecha}</span>
                                </div>
                                <p className="text-gray-700">{comment.texto}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
};

export default CommentList;