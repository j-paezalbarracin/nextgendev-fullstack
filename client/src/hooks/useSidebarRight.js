import { useState, useEffect } from 'react';
import api from '../api/axios';

export const useSidebarRight = () => {
    const [data, setData] = useState({
        estadisticas: { posts: 0, usuarios: 0, comentarios: 0 },
        posts_populares: [],
        autores_destacados: [],
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get('/sidebar/');
                setData(res.data);
            } catch (error) {
                console.error("Error cargando sidebar derecho:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return { ...data, loading };
};