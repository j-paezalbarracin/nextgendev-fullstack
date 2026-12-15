import React from 'react';
import { useCreatePost } from '../hooks/useCreatePost';
import PostForm from '../components/PostForm';

const CreatePost = () => {
    const { createPost, loading, error } = useCreatePost();

    return (
        <div className="max-w-5xl mx-auto mt-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Crear Nuevo Post</h1>
            <PostForm onSubmit={createPost} loading={loading} error={error} />
        </div>
    );
};

export default CreatePost;