import React from 'react';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <div className="flex items-center gap-2">
                    <Link to="/" className="flex items-center bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-2xl font-bold tracking-tight text-transparent">
                        AlgoROSCA
                    </Link>
                </div>

                <div className="hidden md:flex items-center gap-6">
                    <Link to="/" className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors">
                        Home
                    </Link>
                    <Link to="/features" className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors">
                        Features
                    </Link>
                    <Link to="/features" className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors">
                        How it Works
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link to="/dashboard">
                        <Button variant="ghost" size="sm" className="hidden sm:flex">
                            Dashboard
                        </Button>
                    </Link>
                    <Link to="/auth">
                        <Button variant="primary" size="sm">
                            Connect Wallet
                        </Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
