import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';

export const useEditPost = (postId) => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const updatePost = async (formData) => {
        setLoading(true);
        setError(null);

        try {
            const data = new FormData();
            data.append('titulo', formData.titulo);
            data.append('contenido', formData.contenido);
            data.append('categoria_id', formData.categoria);
            if (formData.imagen) data.append('imagen', formData.imagen);

            await api.put(`/posts/${postId}/`, data, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            toast.success('¡Post actualizado correctamente!');
            navigate(`/post/${postId}`);
        } catch (err) {
            console.error(err);
            toast.error('Error al actualizar el post');
            setError('Error al actualizar el post');
        } finally {
            setLoading(false);
        }
    };

    return { updatePost, loading, error };
};