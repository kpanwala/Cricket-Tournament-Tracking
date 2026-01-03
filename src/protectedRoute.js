import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ adminOnly = false }) => {
    const isLoggedIn = sessionStorage.getItem('loggedIn') === 'true';
    const isAdmin = sessionStorage.getItem('isAdmin') === 'true';

    // If not logged in, send to login page
    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }

    // If page is for admins only but user is NOT an admin, send to user home
    if (adminOnly && !isAdmin) {
        return <Navigate to="/user" replace />;
    }

    // If checks pass, render the child component (the admin page)
    return <Outlet />;
};

export default ProtectedRoute;