import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export const useChangePassword = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const { user } = useAuth();

    const changePassword = async (oldPassword, newPassword) => {
        setLoading(true);
        setError(null);

        try {
            await api.post('/users/change-password/', {
                old_password: oldPassword,
                new_password: newPassword,
            });

            toast.success('Contraseña actualizada correctamente');
            navigate(`/profile/${user.username}`);
        } catch (err) {
            console.error(err);
            const msg = err.response?.data?.error || 'Error al cambiar la contraseña';
            setError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return { changePassword, loading, error };
};