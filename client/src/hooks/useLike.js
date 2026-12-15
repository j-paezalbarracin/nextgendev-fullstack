import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export const useLike = (initialLikes, initialIsLiked) => {
    const [likes, setLikes] = useState(initialLikes);
    const [isLiked, setIsLiked] = useState(initialIsLiked);
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleLike = async (postId) => {
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            const response = await api.post(`/posts/${postId}/like/`);
            setLikes(response.data.likes_count);
            setIsLiked(response.data.liked);

            if (response.data.liked) {
                toast.success('¡Like agregado!');
            } else {
                toast.success('Like eliminado');
            }
        } catch (error) {
            if (error.response?.status === 401) {
                navigate('/login');
            } else {
                console.error("Error al dar like", error);
                toast.error('Error al dar like');
            }
        }
    };

    return { likes, isLiked, handleLike };
};