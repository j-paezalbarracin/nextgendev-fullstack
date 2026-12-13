import { useState, useEffect } from 'react';
import api from '../api/axios';

export const usePosts = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchPosts = async () => {
        setLoading(true);
        try {
            const response = await api.get('/posts/');
            setPosts(response.data.results || response.data);
        } catch (err) {
            setError('Error al cargar los posts');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    return { posts, loading, error, refetch: fetchPosts };
};