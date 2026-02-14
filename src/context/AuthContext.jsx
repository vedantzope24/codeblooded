import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isConnected, setIsConnected] = useState(false);
    const [walletAddress, setWalletAddress] = useState('');

    // Mock checking session
    useEffect(() => {
        const storedWallet = localStorage.getItem('walletAddress');
        if (storedWallet) {
            setWalletAddress(storedWallet);
            setIsConnected(true);
            setUser({ address: storedWallet });
        }
    }, []);

    const connectWallet = async (walletType) => {
        // Mock connection logic for now
        // In real app, integrate with PeraWalletConnect or MyAlgoConnect
        console.log(`Connecting to ${walletType}...`);

        return new Promise((resolve) => {
            setTimeout(() => {
                const mockAddress = 'ALGO' + Math.random().toString(36).substring(2, 10).toUpperCase() + '...';
                setWalletAddress(mockAddress);
                setIsConnected(true);
                setUser({ address: mockAddress });
                localStorage.setItem('walletAddress', mockAddress);
                resolve(mockAddress);
            }, 1000);
        });
    };

    const disconnectWallet = () => {
        setWalletAddress('');
        setIsConnected(false);
        setUser(null);
        localStorage.removeItem('walletAddress');
    };

    const value = {
        user,
        isConnected,
        walletAddress,
        connectWallet,
        disconnectWallet
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
