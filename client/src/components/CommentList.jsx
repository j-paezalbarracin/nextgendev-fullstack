import React from 'react';
import PersonIcon from '@mui/icons-material/Person';

const CommentList = ({ comments }) => {
    if (comments.length === 0) {
        return <p className="text-gray-500 text-center py-4">No hay comentarios aún.</p>;
    }

    return (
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
    );
};

export default CommentList;