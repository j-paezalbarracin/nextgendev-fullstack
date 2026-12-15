import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export const useEditProfile = () => {
    const { user, setUser } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const updateProfile = async (formData, avatar) => {
        setLoading(true);
        try {
            const data = new FormData();
            Object.keys(formData).forEach(key => data.append(key, formData[key]));
            if (avatar) data.append('avatar', avatar);

            const res = await api.put('/users/me/', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            setUser(res.data);
            toast.success('Perfil actualizado correctamente');
            navigate(`/profile/${user.username}`);
        } catch (error) {
            console.error(error);
            toast.error('Error al actualizar el perfil');
        } finally {
            setLoading(false);
        }
    };

    return { updateProfile, loading };
};