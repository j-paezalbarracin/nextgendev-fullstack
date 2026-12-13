import { useState, useEffect } from 'react';
import api from '../api/axios';

export const usePostDetail = (postId) => {
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!postId) return;

        const controller = new AbortController();

        const fetchPost = async () => {
            setLoading(true);
            setError(null);

            try {
                const response = await api.get(`/posts/${postId}/`, {
                    signal: controller.signal,
                });
                setPost(response.data.post);
                setComments(response.data.comments);
            } catch (err) {
                if (err.name !== 'CanceledError') {
                    console.error(err);
                    setError(
                        err.response?.status === 404
                            ? 'Post no encontrado'
                            : 'Error al cargar el post'
                    );
                }
            } finally {
                setLoading(false);
            }
        };

        fetchPost();

        return () => controller.abort();
    }, [postId]);

    return { post, comments, setComments, loading, error };
};