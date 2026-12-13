import React, { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { usePostDetail } from '../hooks/usePostDetail';
import { useCommentsSocket } from '../hooks/useCommentsSocket';
import { usePostActions } from '../hooks/usePostActions';
import { useCommentForm } from '../hooks/useCommentForm';
import { useSavePost } from '../hooks/useSavePost'; // <-- Nuevo hook
import PostContent from '../components/PostContent';
import CommentList from '../components/CommentList';

const PostDetail = () => {
    const { id } = useParams();
    const { post, comments, setComments, loading, error } = usePostDetail(id);
    
    // Hooks de lógica
    const { sendComment, isConnected } = useCommentsSocket(id, setComments);
    const { deletePost, deleting } = usePostActions(id);
    
    // El hook de guardado recibe el estado inicial que viene del backend (post.is_saved)
    const { isSaved, handleSave, loading: saving } = useSavePost(id, post?.is_saved);

    const handleSendComment = useCallback((texto) => {
        sendComment(texto);
    }, [sendComment]);

    const { newComment, setNewComment, handleSubmit, isSubmitting } = useCommentForm(handleSendComment);

    if (loading) return <div className="text-center mt-10">Cargando...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
    if (!post) return null;

    return (
        <div className="max-w-5xl mx-auto">
            <PostContent 
                post={post} 
                commentsCount={comments.length > 0 ? comments.length : post.comentarios_count} 
                onDelete={deletePost}
                deleting={deleting}
                isSaved={isSaved}  // <-- Pasamos el estado
                onSave={handleSave} // <-- Pasamos la función
                saving={saving}     // <-- Pasamos el estado de carga
            />
            
            <CommentList 
                comments={comments} 
                newComment={newComment}
                setNewComment={setNewComment}
                handleSubmit={handleSubmit}
                isConnected={isConnected}
                isSubmitting={isSubmitting}
            />
        </div>
    );
};

export default PostDetail;