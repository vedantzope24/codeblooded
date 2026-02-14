import React from 'react';

const Footer = () => {
    return (
        <footer className="w-full bg-slate-50 border-t border-slate-200 py-12 mt-auto">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-slate-900">AlgoROSCA</h3>
                    <p className="text-sm text-slate-500 max-w-xs">
                        Decentralized rotating savings and loan platform built on the Algorand blockchain. Transparent, fair, and community-powered.
                    </p>
                </div>

                <div>
                    <h4 className="font-medium text-slate-900 mb-4">Platform</h4>
                    <ul className="space-y-2 text-sm text-slate-500">
                        <li><a href="#" className="hover:text-teal-600">How it Works</a></li>
                        <li><a href="#" className="hover:text-teal-600">Features</a></li>
                        <li><a href="#" className="hover:text-teal-600">Security</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-medium text-slate-900 mb-4">Resources</h4>
                    <ul className="space-y-2 text-sm text-slate-500">
                        <li><a href="#" className="hover:text-teal-600">Documentation</a></li>
                        <li><a href="#" className="hover:text-teal-600">GitHub</a></li>
                        <li><a href="#" className="hover:text-teal-600">Algorand Docs</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-medium text-slate-900 mb-4">Community</h4>
                    <ul className="space-y-2 text-sm text-slate-500">
                        <li><a href="#" className="hover:text-teal-600">Discord</a></li>
                        <li><a href="#" className="hover:text-teal-600">Twitter</a></li>
                        <li><a href="#" className="hover:text-teal-600">Blog</a></li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-200 text-center text-sm text-slate-400">
                © {new Date().getFullYear()} AlgoROSCA. Built on Algorand.
            </div>
        </footer>
    );
};

export default Footer;
