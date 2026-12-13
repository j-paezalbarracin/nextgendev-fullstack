import { useState } from 'react';

export const useCommentForm = (onSubmit) => {
    const [newComment, setNewComment] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        if (e) e.preventDefault();
        if (!newComment.trim() || isSubmitting) return;

        setIsSubmitting(true);
        try {
            await onSubmit(newComment);
            setNewComment(''); // Limpiamos solo si fue exitoso
        } catch (error) {
            console.error("Error al enviar comentario:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        newComment,
        setNewComment,
        handleSubmit,
        isSubmitting
    };
};