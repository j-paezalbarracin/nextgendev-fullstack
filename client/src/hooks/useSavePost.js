import { useState, useEffect } from 'react'; // <-- Agrega useEffect
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export const useSavePost = (postId, initialIsSaved) => {
    const [isSaved, setIsSaved] = useState(initialIsSaved || false);
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();

    // ✅ ESTO ES LA MAGIA: Si initialIsSaved cambia (cuando el post carga), actualizamos el estado
    useEffect(() => {
        if (initialIsSaved !== undefined) {
            setIsSaved(initialIsSaved);
        }
    }, [initialIsSaved]);

    const handleSave = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        setLoading(true);
        try {
            const response = await api.post(`/posts/${postId}/save/`);
            setIsSaved(response.data.saved);
        } catch (error) {
            console.error("Error al guardar el post", error);
            if (error.response?.status === 401) navigate('/login');
        } finally {
            setLoading(false);
        }
    };

    return { isSaved, handleSave, loading };
};