import React, { createContext, useState, useContext, useCallback } from 'react';
import './snackbar.css'
const SnackbarContext = createContext();

export const SnackbarProvider = ({ children }) => {
    const [snackbar, setSnackbar] = useState({ isVisible: false, message: '', type: 'success' });

    const showSnackbar = useCallback((message, type = 'success', duration = 3000) => {
        console.log("in show snackbar", message);
        setSnackbar({ isVisible: true, message, type });
        
        setTimeout(() => {
            setSnackbar({ isVisible: false, message: '', type: 'success' });
        }, duration);
    }, []);

    return (
        <SnackbarContext.Provider value={{ showSnackbar }}>
            {children}
            {snackbar.isVisible && (
                <div className={`custom-snackbar ${snackbar.type}`}>
                    {snackbar.message}
                </div>
            )}
        </SnackbarContext.Provider>
    );
};

export const useSnackbar = () => useContext(SnackbarContext);