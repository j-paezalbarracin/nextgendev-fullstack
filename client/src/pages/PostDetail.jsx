import React, { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { usePostDetail } from '../hooks/usePostDetail';
import { useCommentsSocket } from '../hooks/useCommentsSocket';
import PostContent from '../components/PostContent';
import CommentList from '../components/CommentList';

const PostDetail = () => {
    const { id } = useParams();
    const { post, comments, setComments, loading, error } = usePostDetail(id);
    const { sendComment, isConnected } = useCommentsSocket(id, setComments);

    const handleAddComment = useCallback((texto) => {
        sendComment(texto);
    }, [sendComment]);

    if (loading) return <div className="text-center mt-10">Cargando...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
    if (!post) return null;

    return (
        <div className="max-w-5xl mx-auto">
            <PostContent 
                post={post} 
                commentsCount={comments.length > 0 ? comments.length : post.comentarios_count} 
            />
            
            <CommentList 
                comments={comments} 
                onAddComment={handleAddComment} 
                isConnected={isConnected}
            />
        </div>
    );
};

export default PostDetail;