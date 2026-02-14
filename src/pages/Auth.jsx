import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/Card';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Wallet, ShieldCheck, ArrowRight } from 'lucide-react';

const AuthPage = () => {
    const { connectWallet, isConnected, walletAddress } = useAuth();
    const navigate = useNavigate();
    const [isConnecting, setIsConnecting] = useState(false);

    const handleConnect = async (walletType) => {
        setIsConnecting(true);
        try {
            await connectWallet(walletType);
            // Determine where to redirect based on auth state (mock)
            navigate('/dashboard');
        } catch (error) {
            console.error("Failed to connect", error);
        } finally {
            setIsConnecting(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <main className="flex-1 flex items-center justify-center p-4">
                <Card className="w-full max-w-md shadow-xl border-slate-100">
                    <CardHeader className="text-center space-y-2">
                        <div className="mx-auto bg-teal-50 p-3 rounded-full w-fit mb-2">
                            <Wallet className="h-8 w-8 text-teal-600" />
                        </div>
                        <CardTitle className="text-2xl">Connect Your Wallet</CardTitle>
                        <CardDescription>
                            Securely connect to access your ROSCA dashboard.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        <Button
                            variant="outline"
                            className="w-full justify-between h-14 border-slate-200 hover:bg-slate-50 hover:border-teal-200 group"
                            onClick={() => handleConnect('Pera')}
                            disabled={isConnecting}
                        >
                            <span className="flex items-center">
                                <div className="h-6 w-6 bg-yellow-400 rounded-full mr-3"></div>
                                Pera Wallet
                            </span>
                            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-teal-500" />
                        </Button>

                        <Button
                            variant="outline"
                            className="w-full justify-between h-14 border-slate-200 hover:bg-slate-50 hover:border-teal-200 group"
                            onClick={() => handleConnect('MyAlgo')}
                            disabled={isConnecting}
                        >
                            <span className="flex items-center">
                                <div className="h-6 w-6 bg-blue-500 rounded-sm mr-3"></div>
                                MyAlgo Wallet
                            </span>
                            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-teal-500" />
                        </Button>
                    </CardContent>

                    <CardFooter className="flex-col space-y-4 pt-4 border-t border-slate-50">
                        <div className="flex items-center justify-center text-xs text-slate-400">
                            <ShieldCheck className="h-3 w-3 mr-1" />
                            Secure connection using Algorand SDK
                        </div>
                        {isConnected && (
                            <div className="w-full bg-teal-50 p-3 rounded-lg text-center">
                                <p className="text-xs text-teal-800 mb-1">Connected as</p>
                                <p className="font-mono text-sm text-teal-600 truncate">{walletAddress}</p>
                                <Button
                                    variant="primary"
                                    className="w-full mt-3 h-8 text-xs"
                                    onClick={() => navigate('/dashboard')}
                                >
                                    Enter Dashboard
                                </Button>
                            </div>
                        )}
                    </CardFooter>
                </Card>
            </main>

            <Footer />
        </div>
    );
};

export default AuthPage;
