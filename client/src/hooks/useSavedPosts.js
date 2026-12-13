import { useState, useEffect } from 'react';
import api from '../api/axios';

export const useSavedPosts = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSavedPosts = async () => {
            try {
                const response = await api.get('/posts/saved/');
                // Por si acaso el backend devuelve paginación (results)
                const data = response.data.results ? response.data.results : response.data;
                setPosts(data);
            } catch (err) {
                console.error(err);
                setError('Error al cargar los posts guardados');
            } finally {
                setLoading(false);
            }
        };

        fetchSavedPosts();
    }, []);

    return { posts, loading, error };
};