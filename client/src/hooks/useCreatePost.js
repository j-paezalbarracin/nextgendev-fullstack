import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export const useCreatePost = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const createPost = async (formData) => {
        setLoading(true);
        setError(null);

        try {
            // Usamos FormData porque vamos a enviar una imagen
            const data = new FormData();
            data.append('titulo', formData.titulo);
            data.append('contenido', formData.contenido);
            data.append('categoria_id', formData.categoria); // ID de la categoría
            
            if (formData.imagen) {
                data.append('imagen', formData.imagen);
            }

            const response = await api.post('/posts/', data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            // Si todo sale bien, redirigimos al post recién creado
            navigate(`/post/${response.data.id}`);
        } catch (err) {
            console.error(err);
            if (err.response?.data) {
                // Extraemos el primer error que devuelva DRF
                const firstError = Object.values(err.response.data)[0];
                setError(Array.isArray(firstError) ? firstError[0] : firstError);
            } else {
                setError('Error al crear el post. Intenta de nuevo.');
            }
        } finally {
            setLoading(false);
        }
    };

    return { createPost, loading, error };
};