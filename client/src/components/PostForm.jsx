import React, { useState, useEffect } from 'react';
import SendIcon from '@mui/icons-material/Send';
import ImageIcon from '@mui/icons-material/Image';
import api from '../api/axios';

const PostForm = ({ onSubmit, loading, error, initialData }) => {
    // Estados con valores iniciales (sirven para crear y editar)
    const [titulo, setTitulo] = useState(initialData?.titulo || '');
    const [contenido, setContenido] = useState(initialData?.contenido || '');
    const [categorias, setCategorias] = useState([]); // <-- ESTA LÍNEA FALTABA
    const [categoria, setCategoria] = useState(initialData?.categoria?.id || '');
    const [imagen, setImagen] = useState(null);

    // Cargar categorías
    useEffect(() => {
        api.get('/categorias/')
            .then(response => {
                const data = response.data.results ? response.data.results : response.data;
                setCategorias(data);
                
                // Si no estamos editando y no hay categoría seleccionada, elegimos la primera
                if (!initialData && data.length > 0 && !categoria) {
                    setCategoria(data[0].id);
                }
            })
            .catch(error => console.error("Error cargando categorías:", error));
    }, [initialData]); // Añadimos initialData por si cambia

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!titulo.trim() || !contenido.trim()) return;
        
        onSubmit({ titulo, contenido, categoria, imagen });
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6">
            {error && (
                <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
                    {error}
                </div>
            )}

            <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">Título</label>
                <input
                    type="text"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    placeholder="Escribe un título llamativo..."
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    required
                />
            </div>

            <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">Contenido</label>
                <textarea
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    rows="6"
                    placeholder="Escribe tu contenido aquí..."
                    value={contenido}
                    onChange={(e) => setContenido(e.target.value)}
                    required
                />
            </div>

            <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">Categoría</label>
                <select 
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                    required
                >
                    {categorias.length === 0 ? (
                        <option value="">Cargando categorías...</option>
                    ) : (
                        categorias.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.nombre}
                            </option>
                        ))
                    )}
                </select>
            </div>

            <div className="mb-6">
                <label className="block text-gray-700 font-bold mb-2 flex items-center gap-2">
                    <ImageIcon fontSize="small" /> Imagen (Opcional)
                </label>
                {initialData?.imagen && (
                    <p className="text-sm text-gray-500 mb-2">Imagen actual: <a href={initialData.imagen} target="_blank" rel="noreferrer" className="text-blue-500 underline">Ver imagen</a></p>
                )}
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImagen(e.target.files[0])}
                    className="w-full border border-gray-300 rounded-lg p-2 text-gray-700 bg-gray-50"
                />
            </div>

            <button 
                type="submit" 
                disabled={loading}
                className={`px-6 py-3 rounded-lg font-bold text-white transition flex items-center gap-2 ${
                    loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-gray-900 hover:bg-gray-800'
                }`}
            >
                <SendIcon fontSize="small" /> {loading ? 'Guardando...' : (initialData ? 'Actualizar Post' : 'Publicar Post')}
            </button>
        </form>
    );
};

export default PostForm;