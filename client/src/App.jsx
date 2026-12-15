import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import PostDetail from './pages/PostDetail';
import CreatePost from './pages/CreatePost';
import EditPost from './pages/EditPost';
import SavedPosts from './pages/SavedPosts';
import ProtectedRoute from './components/ProtectedRoute';
import Register from './pages/Register';
import Profile from './pages/Profile';
import EditProfile from './pages/EditProfile';
import ChangePassword from './pages/ChangePassword';
import { Toaster } from 'react-hot-toast';
import CategoryPosts from './pages/CategoryPosts';


function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route element={<Layout />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/post/:id" element={<PostDetail />} />
                        <Route path="/categoria/:id" element={<CategoryPosts />} />
                        
                        <Route element={<ProtectedRoute />}>
                            <Route path="/create" element={<CreatePost />} />
                            <Route path="/post/:id/edit" element={<EditPost />} />
                            <Route path="/saved" element={<SavedPosts />} />
                            <Route path="/profile/:username" element={<Profile />} />
                            <Route path="/profile/edit" element={<EditProfile />} />
                            <Route path="/profile/password" element={<ChangePassword />} />
                        </Route>
                    </Route>

                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                </Routes>
            </BrowserRouter>
            <Toaster position="bottom-right" />
        </AuthProvider>
    );
}

export default App;