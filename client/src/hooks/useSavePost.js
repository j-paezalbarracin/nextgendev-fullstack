import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export const useSavePost = (postId, initialIsSaved) => {
    const [isSaved, setIsSaved] = useState(initialIsSaved || false);
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (initialIsSaved !== undefined) setIsSaved(initialIsSaved);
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
            toast.success(response.data.saved ? 'Post guardado' : 'Post quitado de guardados');
        } catch (error) {
            console.error("Error al guardar el post", error);
            toast.error('Error al guardar el post');
            if (error.response?.status === 401) navigate('/login');
        } finally {
            setLoading(false);
        }
    };

    return { isSaved, handleSave, loading };
};