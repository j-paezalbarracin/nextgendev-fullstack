import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useEditProfile } from '../hooks/useEditProfile';
import CameraAltIcon from '@mui/icons-material/CameraAlt';

const EditProfile = () => {
    const navigate = useNavigate();
    const { updateProfile, loading } = useEditProfile();

    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        bio: '',
        ubicacion: '',
        sitio_web: '',
        fecha_nacimiento: '',
    });

    const [avatar, setAvatar] = useState(null);
    const [preview, setPreview] = useState(null);
    const [fetching, setFetching] = useState(true);

    // Traemos los datos frescos del backend cada vez que se monta el componente
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await api.get('/users/me/');
                const u = res.data;
                const p = u.perfil || {};
                setFormData({
                    first_name: u.first_name || '',
                    last_name: u.last_name || '',
                    email: u.email || '',
                    bio: p.bio || '',
                    ubicacion: p.ubicacion || '',
                    sitio_web: p.sitio_web || '',
                    fecha_nacimiento: p.fecha_nacimiento || '',
                });
                setPreview(p.avatar || null);
            } catch (error) {
                console.error("Error cargando perfil:", error);
            } finally {
                setFetching(false);
            }
        };

        fetchUser();
    }, []);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatar(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        updateProfile(formData, avatar);
    };

    if (fetching) return <div className="text-center mt-10">Cargando perfil...</div>;

    return (
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span>👤</span> Editar Perfil
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col items-center mb-6">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-200 mb-2">
                        {preview ? (
                            <img src={preview} alt="Avatar" className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500">Sin foto</div>
                        )}
                    </div>
                    <label className="flex items-center gap-2 text-sm border border-gray-400 px-3 py-1 rounded cursor-pointer hover:bg-gray-100">
                        <CameraAltIcon fontSize="small" /> Cambiar foto
                        <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                    </label>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-bold">Nombre</label>
                        <input type="text" value={formData.first_name} onChange={(e) => setFormData({...formData, first_name: e.target.value})} className="w-full border p-2 rounded" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold">Apellido</label>
                        <input type="text" value={formData.last_name} onChange={(e) => setFormData({...formData, last_name: e.target.value})} className="w-full border p-2 rounded" />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold">Correo electrónico</label>
                    <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full border p-2 rounded" />
                </div>

                <div>
                    <label className="block text-sm font-bold">Biografía</label>
                    <textarea maxLength="500" value={formData.bio} onChange={(e) => setFormData({...formData, bio: e.target.value})} className="w-full border p-2 rounded" rows="3" />
                    <p className="text-xs text-gray-500">Máximo 500 caracteres</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-bold">Ubicación</label>
                        <input type="text" value={formData.ubicacion} onChange={(e) => setFormData({...formData, ubicacion: e.target.value})} className="w-full border p-2 rounded" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold">Sitio web</label>
                        <input type="text" value={formData.sitio_web} onChange={(e) => setFormData({...formData, sitio_web: e.target.value})} className="w-full border p-2 rounded" placeholder="https://ejemplo.com" />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold">Fecha de nacimiento</label>
                    <input type="date" value={formData.fecha_nacimiento} onChange={(e) => setFormData({...formData, fecha_nacimiento: e.target.value})} className="w-full border p-2 rounded" />
                </div>

                <div className="flex justify-end gap-3 pt-4">
                    <button type="button" onClick={() => navigate(-1)} className="px-4 py-2 border rounded-lg">Cancelar</button>
                    <button type="submit" disabled={loading} className="px-4 py-2 bg-gray-900 text-white rounded-lg">
                        {loading ? 'Guardando...' : 'Guardar cambios'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditProfile;