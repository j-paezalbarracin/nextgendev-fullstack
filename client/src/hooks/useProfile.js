import { useState, useEffect } from 'react';
import api from '../api/axios';

export const useProfile = (username) => {
    const [profile, setProfile] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!username) {
            setLoading(false);
            return;
        }

        const fetchProfile = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await api.get(`/users/${username}/`);
                setProfile(res.data.user);
                setPosts(res.data.posts);
            } catch (err) {
                console.error(err);
                setError("No se pudo cargar el perfil");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [username]);

    return { profile, posts, loading, error };
};