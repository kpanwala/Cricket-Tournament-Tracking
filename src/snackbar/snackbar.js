import React, { createContext, useState, useContext, useCallback, useRef } from 'react';
import './snackbar.css';

const SnackbarContext = createContext();

export const SnackbarProvider = ({ children }) => {
    const [snackbar, setSnackbar] = useState({ isVisible: false, message: '', type: 'success' });
    const timerRef = useRef(null); // Ref to keep track of the timer

    const showSnackbar = useCallback((message, type = 'success', duration = 3000) => {
        // 1. Clear any existing timer to prevent premature closing
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }

        // 2. Set the new snackbar state
        setSnackbar({ isVisible: true, message, type });

        // 3. Set a new timer
        timerRef.current = setTimeout(() => {
            setSnackbar({ isVisible: false, message: '', type: 'success' });
            timerRef.current = null;
        }, duration);
    }, []);

    return (
        <SnackbarContext.Provider value={{ showSnackbar }}>
            {children}
            {/* The actual UI component */}
            {snackbar.isVisible && (
                <div className={`custom-snackbar-container ${snackbar.type}`}>
                    <div className="snackbar-content">
                        {snackbar.message}
                    </div>
                </div>
            )}
        </SnackbarContext.Provider>
    );
};

export const useSnackbar = () => {
    const context = useContext(SnackbarContext);
    if (!context) {
        throw new Error('useSnackbar must be used within a SnackbarProvider');
    }
    return context;
};