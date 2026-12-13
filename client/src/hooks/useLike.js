import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export const useLike = (initialLikes, initialIsLiked) => {
    const [likes, setLikes] = useState(initialLikes);
    const [isLiked, setIsLiked] = useState(initialIsLiked);
    const { user } = useAuth(); // <-- Traemos el estado global de auth
    const navigate = useNavigate();

    const handleLike = async (postId) => {
        // Si no está logueado, lo mandamos al login (igual que en Django puro)
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            const response = await api.post(`/posts/${postId}/like/`);
            setLikes(response.data.likes_count);
            setIsLiked(response.data.liked);
        } catch (error) {
            // Si el token expiró (401), también lo mandamos al login
            if (error.response?.status === 401) {
                navigate('/login');
            } else {
                console.error("Error al dar like", error);
            }
        }
    };

    return { likes, isLiked, handleLike };
};