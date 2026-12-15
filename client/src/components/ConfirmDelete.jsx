import React from 'react';
import WarningIcon from '@mui/icons-material/Warning';
import DeleteIcon from '@mui/icons-material/Delete';
import CloseIcon from '@mui/icons-material/Close';

const ConfirmDelete = ({ postTitle, onConfirm, onCancel }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-lg w-full border border-red-300 text-center">
                <WarningIcon className="text-red-600 mb-4" style={{ fontSize: 64 }} />
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                    ¿Eliminar "{postTitle}"?
                </h2>
                <p className="text-gray-600 text-sm mb-6">
                    Esta acción es irreversible. ¿Estás seguro?
                </p>
                <div className="flex justify-center gap-4">
                    <button
                        onClick={onConfirm}
                        className="flex items-center gap-1 bg-red-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-600 transition"
                    >
                        <DeleteIcon fontSize="small" /> Sí, eliminar
                    </button>
                    <button
                        onClick={onCancel}
                        className="flex items-center gap-1 bg-gray-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-gray-600 transition"
                    >
                        <CloseIcon fontSize="small" /> Cancelar
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmDelete;