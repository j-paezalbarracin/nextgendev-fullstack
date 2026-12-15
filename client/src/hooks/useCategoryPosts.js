import { useState, useEffect } from 'react';
import api from '../api/axios';

export const useCategoryPosts = (categoriaId) => {
    const [posts, setPosts] = useState([]);
    const [categoriaNombre, setCategoriaNombre] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!categoriaId) return;

        const fetchData = async () => {
            setLoading(true);
            setError(null);

            try {
                // Traemos los posts filtrados por categoría
                const postsRes = await api.get(`/posts/?categoria=${categoriaId}`);
                // La respuesta puede venir paginada (results) o como array
                const data = postsRes.data.results ? postsRes.data.results : postsRes.data;
                setPosts(data);

                // Traemos el nombre de la categoría desde /categorias/
                const catRes = await api.get('/categorias/');
                const cats = catRes.data.results ? catRes.data.results : catRes.data;
                const cat = cats.find(c => c.id === parseInt(categoriaId));
                if (cat) setCategoriaNombre(cat.nombre);
            } catch (err) {
                console.error(err);
                setError('Error al cargar los posts de la categoría');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [categoriaId]);

    return { posts, categoriaNombre, loading, error };
};