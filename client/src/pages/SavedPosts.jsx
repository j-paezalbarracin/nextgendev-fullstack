import React from 'react';
import { useSavedPosts } from '../hooks/useSavedPosts';
import SavedPostsList from '../components/SavedPostsList';
import BookmarkIcon from '@mui/icons-material/Bookmark';

const SavedPosts = () => {
    const { posts, loading, error } = useSavedPosts();

    if (loading) return <div className="text-center mt-10 text-gray-500">Cargando guardados...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
                <BookmarkIcon fontSize="large" className="text-gray-800" />
                <h1 className="text-3xl font-bold text-gray-900">Mis Guardados</h1>
            </div>

            {/* La página simplemente le pasa los datos al componente */}
            <SavedPostsList posts={posts} />
        </div>
    );
};

export default SavedPosts;