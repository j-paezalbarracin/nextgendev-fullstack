import React from 'react';
import { useParams } from 'react-router-dom';
import { useCategoryPosts } from '../hooks/useCategoryPosts';
import PostCard from '../components/PostCard';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';

const CategoryPosts = () => {
    const { id } = useParams();
    const { posts, categoriaNombre, loading, error } = useCategoryPosts(id);

    if (loading) return <div className="text-center mt-10">Cargando posts...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
                <LocalOfferIcon fontSize="large" className="text-gray-800" />
                <h1 className="text-3xl font-bold text-gray-900">
                    {categoriaNombre || 'Categoría'}
                </h1>
            </div>

            {posts.length === 0 ? (
                <div className="bg-white rounded-xl shadow-md p-10 text-center text-gray-500">
                    <p className="text-lg">No hay posts en esta categoría aún.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {posts.map(post => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default CategoryPosts;