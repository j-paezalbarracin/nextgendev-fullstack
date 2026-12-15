import React, { useState } from 'react';
import LockIcon from '@mui/icons-material/Lock';
import InfoIcon from '@mui/icons-material/Info';
import CloseIcon from '@mui/icons-material/Close';
import KeyIcon from '@mui/icons-material/Key';

const PasswordForm = ({ onSubmit, loading, error, onCancel }) => {
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [localError, setLocalError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setLocalError('');

        if (newPassword !== confirmPassword) {
            return setLocalError('Las contraseñas nuevas no coinciden.');
        }
        if (newPassword.length < 8) {
            return setLocalError('La nueva contraseña debe tener al menos 8 caracteres.');
        }

        onSubmit(oldPassword, newPassword);
    };

    return (
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-200">
            {/* Título */}
            <div className="flex items-center gap-2 mb-6">
                <LockIcon className="text-gray-900" style={{ fontSize: 32 }} />
                <h2 className="text-2xl font-bold text-gray-900">Cambiar Contraseña</h2>
            </div>

            {error && (
                <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
                    {error}
                </div>
            )}
            {localError && (
                <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
                    {localError}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Contraseña actual */}
                <div>
                    <label className="block text-sm font-bold text-gray-900 mb-1">
                        Contraseña actual
                    </label>
                    <input
                        type="password"
                        placeholder="Escribe tu contraseña actual."
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-2.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        required
                    />
                </div>

                {/* Nueva contraseña */}
                <div>
                    <label className="block text-sm font-bold text-gray-900 mb-1">
                        Nueva contraseña
                    </label>
                    <input
                        type="password"
                        placeholder="Escribe tu nueva contraseña."
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-2.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        required
                    />
                    <p className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                        <InfoIcon style={{ fontSize: 14 }} />
                        Mínimo 8 caracteres, mayúsculas, minúsculas, números y símbolos.
                    </p>
                </div>

                {/* Confirmar nueva contraseña */}
                <div>
                    <label className="block text-sm font-bold text-gray-900 mb-1">
                        Confirmar nueva contraseña
                    </label>
                    <input
                        type="password"
                        placeholder="Confirma tu contraseña nueva."
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-2.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        required
                    />
                </div>

                {/* Botones */}
                <div className="flex justify-center gap-3 pt-4">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="flex items-center gap-1 px-4 py-2 border border-gray-400 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                    >
                        <CloseIcon fontSize="small" /> Cancelar
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className={`flex items-center gap-1 px-4 py-2 rounded-lg font-bold text-white transition ${
                            loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-gray-900 hover:bg-gray-800'
                        }`}
                    >
                        <KeyIcon fontSize="small" />
                        {loading ? 'Cambiando...' : 'Cambiar contraseña'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PasswordForm;