import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useChangePassword } from '../hooks/useChangePassword';
import PasswordForm from '../components/PasswordForm';
import { useAuth } from '../context/AuthContext';

const ChangePassword = () => {
    const { user } = useAuth();
    const { changePassword, loading, error } = useChangePassword();
    const navigate = useNavigate();

    const handleCancel = () => {
        navigate(`/profile/${user.username}`);
    };

    return (
        <div className="max-w-3xl mx-auto mt-10">
            <PasswordForm
                onSubmit={changePassword}
                loading={loading}
                error={error}
                onCancel={handleCancel}
            />
        </div>
    );
};

export default ChangePassword;