import React from 'react';
import { useParams } from 'react-router-dom';
import { usePostDetail } from '../hooks/usePostDetail';
import PostContent from '../components/PostContent';
import CommentList from '../components/CommentList';
import CommentIcon from '@mui/icons-material/Comment';

const PostDetail = () => {
    const { id } = useParams();
    console.log("id de la URL:", id);  
    const { post, comments, loading, error } = usePostDetail(id);

    if (loading) return <div className="text-center mt-10">Cargando...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
    if (!post) return null;

    return (
        <div className="max-w-5xl mx-auto">
            {/* Componente del post */}
            <PostContent post={post} />

            {/* Sección de comentarios */}
            <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <CommentIcon /> Comentarios ({comments.length})
                </h3>
                
                {/* Componente de la lista de comentarios */}
                <CommentList comments={comments} />
            </div>
        </div>
    );
};

export default PostDetail;