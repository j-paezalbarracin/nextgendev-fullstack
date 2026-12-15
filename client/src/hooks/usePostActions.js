import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';

export const usePostActions = (postId) => {
    const navigate = useNavigate();
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState(null);

    const deletePost = async () => {
        setDeleting(true);
        setError(null);

        try {
            await api.delete(`/posts/${postId}/`);
            toast.success('Post eliminado correctamente');
            navigate('/');
        } catch (err) {
            console.error(err);
            toast.error('No se pudo eliminar el post');
            setError('No se pudo eliminar el post');
        } finally {
            setDeleting(false);
        }
    };

    return { deletePost, deleting, error };
};