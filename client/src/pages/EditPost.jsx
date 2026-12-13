import React from 'react';
import { useParams } from 'react-router-dom';
import { usePostDetail } from '../hooks/usePostDetail';
import { useEditPost } from '../hooks/useEditPost'; // <-- Importamos el nuevo hook
import PostForm from '../components/PostForm';

const EditPost = () => {
    const { id } = useParams();
    // Hook para leer los datos actuales del post
    const { post, loading: loadingPost, error: errorPost } = usePostDetail(id);
    // Hook para guardar los cambios
    const { updatePost, loading: loadingUpdate, error: errorUpdate } = useEditPost(id);

    if (loadingPost) return <div className="text-center mt-10">Cargando post...</div>;
    if (errorPost || !post) return <div className="text-center mt-10 text-red-500">Error al cargar el post</div>;

    return (
        <div className="max-w-3xl mx-auto mt-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Editar Post</h1>
            
            <PostForm 
                onSubmit={updatePost} 
                loading={loadingUpdate} 
                error={errorUpdate} 
                initialData={post} 
            />
        </div>
    );
};

export default EditPost;