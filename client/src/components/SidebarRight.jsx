import React from 'react';
import BarChartIcon from '@mui/icons-material/BarChart';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import StarIcon from '@mui/icons-material/Star';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import PersonIcon from '@mui/icons-material/Person';

const SidebarRight = () => {
    return (
        <aside className="w-72 bg-[#a1a0a042] min-h-screen p-4 border-l border-[#b3b1b1] hidden xl:block">
            
            {/* 1. ESTADÍSTICAS */}
            <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
                <h4 className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                    <BarChartIcon fontSize="small" /> Estadísticas
                </h4>
                <div className="space-y-2">
                    <div className="flex justify-between text-sm text-gray-600 bg-gray-50 p-2 rounded">
                        <span>Posts</span> <strong>1</strong>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600 bg-gray-50 p-2 rounded">
                        <span>Usuarios</span> <strong>1</strong>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600 bg-gray-50 p-2 rounded">
                        <span>Comentarios</span> <strong>0</strong>
                    </div>
                </div>
            </div>

            {/* 2. POSTS POPULARES */}
            <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
                <h4 className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                    <LocalFireDepartmentIcon fontSize="small" /> Posts Populares
                </h4>
                <ul className="space-y-3">
                    <li className="text-sm text-gray-600 hover:text-gray-900 cursor-pointer">
                        React, The Library For Web...
                        <span className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                            <ThumbUpIcon style={{ fontSize: 14 }} /> 1
                        </span>
                    </li>
                </ul>
            </div>

            {/* 3. AUTORES DESTACADOS */}
            <div className="bg-white rounded-xl shadow-sm p-4">
                <h4 className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                    <StarIcon fontSize="small" /> Autores Destacados
                </h4>
                <div className="flex items-center gap-3 mt-2">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-gray-500 overflow-hidden">
                        <PersonIcon />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-gray-800">Admin</p>
                        <p className="text-xs text-gray-500">1 posts</p>
                    </div>
                </div>
            </div>

        </aside>
    );
};

export default SidebarRight;