import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export const usePostActions = (postId) => {
    const navigate = useNavigate();
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState(null);

    const deletePost = async () => {
        // Confirmación visual
        if (!window.confirm("¿Estás seguro de que quieres eliminar este post?")) {
            return;
        }

        setDeleting(true);
        setError(null);

        try {
            await api.delete(`/posts/${postId}/`);
            navigate('/'); // Redirigimos al inicio tras borrar
        } catch (err) {
            console.error("Error al eliminar", err);
            setError("No se pudo eliminar el post");
            alert("No se pudo eliminar el post");
        } finally {
            setDeleting(false);
        }
    };

    return { deletePost, deleting, error };
};