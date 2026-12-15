import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProfile } from '../hooks/useProfile';
import PostCard from '../components/PostCard';
import EditIcon from '@mui/icons-material/Edit';
import LockIcon from '@mui/icons-material/Lock';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LinkIcon from '@mui/icons-material/Link';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

const Profile = () => {
    const { username } = useParams();
    const { profile, posts, loading, error } = useProfile(username);
    const perfil = profile?.perfil || {};

    if (loading) return <div className="text-center mt-10">Cargando perfil...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
    if (!profile) return <div className="text-center mt-10">Usuario no encontrado</div>;

    const fechaUnion = new Date(profile.date_joined).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
                <div className="h-32 bg-gray-900"></div>
                <div className="p-6 relative">
                    <img
                        src={perfil.avatar || '/default-avatar.png'}
                        className="w-24 h-24 rounded-full border-4 border-white absolute -top-12 object-cover"
                    />
                    <div className="flex justify-end gap-2">
                        <Link to="/profile/edit" className="flex items-center gap-1 border px-3 py-1 rounded-lg text-sm hover:bg-gray-50">
                            <EditIcon fontSize="small" /> Editar perfil
                        </Link>
                        <Link to="/profile/password" className="flex items-center gap-1 border px-3 py-1 rounded-lg text-sm hover:bg-gray-50">
                            <LockIcon fontSize="small" /> Cambiar contraseña
                        </Link>
                    </div>
                    <h1 className="text-2xl font-bold mt-4">{profile.first_name} {profile.last_name}</h1>
                    <p className="text-gray-500">@{profile.username}</p>
                    <p className="mt-2 text-gray-700">{perfil.bio}</p>
                    <div className="flex gap-4 mt-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                            <LocationOnIcon fontSize="small" /> {perfil.ubicacion}
                        </span>
                        <span className="flex items-center gap-1">
                            <LinkIcon fontSize="small" /> {perfil.sitio_web}
                        </span>
                        <span className="flex items-center gap-1">
                            <CalendarTodayIcon fontSize="small" /> Se unió en {fechaUnion}
                        </span>
                    </div>
                    <div className="flex gap-6 mt-6 pt-4 border-t">
                        <div><strong>{posts.length}</strong> <span className="text-sm text-gray-500">Posts</span></div>
                        <div><strong>{perfil.total_seguidores || 0}</strong> <span className="text-sm text-gray-500">Seguidores</span></div>
                        <div><strong>{perfil.total_siguiendo || 0}</strong> <span className="text-sm text-gray-500">Siguiendo</span></div>
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                {posts.map(post => <PostCard key={post.id} post={post} />)}
            </div>
        </div>
    );
};

export default Profile;