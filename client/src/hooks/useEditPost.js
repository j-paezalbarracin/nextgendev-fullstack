import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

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
            
            // Solo enviamos la imagen si el usuario seleccionó una nueva
            if (formData.imagen) {
                data.append('imagen', formData.imagen);
            }

            await api.put(`/posts/${postId}/`, data, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            // Redirigimos al detalle del post actualizado
            navigate(`/post/${postId}`);
        } catch (err) {
            console.error(err);
            if (err.response?.data) {
                const firstError = Object.values(err.response.data)[0];
                setError(Array.isArray(firstError) ? firstError[0] : firstError);
            } else {
                setError('Error al actualizar el post. Intenta de nuevo.');
            }
        } finally {
            setLoading(false);
        }
    };

    return { updatePost, loading, error };
};