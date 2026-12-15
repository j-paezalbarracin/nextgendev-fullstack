import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';

export const useCreatePost = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const createPost = async (formData) => {
        setLoading(true);
        setError(null);

        try {
            const data = new FormData();
            data.append('titulo', formData.titulo);
            data.append('contenido', formData.contenido);
            data.append('categoria_id', formData.categoria);
            if (formData.imagen) data.append('imagen', formData.imagen);

            const response = await api.post('/posts/', data, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            toast.success('¡Post creado correctamente!');
            navigate(`/post/${response.data.id}`);
        } catch (err) {
            console.error(err);
            toast.error('Error al crear el post');
            setError('Error al crear el post');
        } finally {
            setLoading(false);
        }
    };

    return { createPost, loading, error };
};