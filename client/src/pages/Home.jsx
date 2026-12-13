import React from 'react';
import PostCard from '../components/PostCard';
import { usePosts } from '../hooks/usePosts';
import { useAuth } from '../context/AuthContext'; // <-- Importamos useAuth
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';

const Home = () => {
    const { posts, loading } = usePosts();
    const { user } = useAuth(); // <-- Traemos el usuario

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid"></div>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto">
            
            {/* ========================================== */}
            {/* HERO: Solo se muestra si NO está logueado */}
            {/* ========================================== */}
            {!user && (
                <div className="bg-gray-800 text-white rounded-xl p-10 text-center mb-8 shadow-lg">
                    <RocketLaunchIcon style={{ fontSize: 60 }} className="mb-4 text-gray-300" />
                    <h1 className="text-4xl font-bold mb-3">Bienvenido a NextGenDev</h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        La próxima generación de tecnología. Comparte, aprende y conecta con otros creadores.
                    </p>
                </div>
            )}

            {/* TÍTULO DEL FEED */}
            <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
                Últimos Posts
            </h2>

            {/* LISTA DE POSTS */}
            <div className="space-y-6">
                {posts.length === 0 ? (
                    <p className="text-center text-gray-500 py-10">No hay posts aún.</p>
                ) : (
                    posts.map(post => (
                        <PostCard key={post.id} post={post} />
                    ))
                )}
            </div>

            {/* MENSAJE FINAL */}
            <div className="text-center py-10 text-gray-500">
                <SentimentSatisfiedAltIcon style={{ fontSize: 40 }} className="mb-2 text-gray-400" />
                <p>Has llegado al final de los posts</p>
            </div>
        </div>
    );
};

export default Home;