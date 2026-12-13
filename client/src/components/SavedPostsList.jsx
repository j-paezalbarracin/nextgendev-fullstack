import React from 'react';
import PostCard from './PostCard';
import BookmarkIcon from '@mui/icons-material/Bookmark';

const SavedPostsList = ({ posts }) => {
    if (posts.length === 0) {
        return (
            <div className="bg-white rounded-xl shadow-md p-10 text-center text-gray-500">
                <p className="text-lg">Aún no has guardado ningún post.</p>
                <p className="text-sm mt-2">Explora el inicio y guarda lo que más te guste.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {posts.map(post => (
                <PostCard key={post.id} post={post} />
            ))}
        </div>
    );
};

export default SavedPostsList;