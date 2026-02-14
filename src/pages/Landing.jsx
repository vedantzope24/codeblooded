import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Shield, RefreshCw, Users, Wallet } from 'lucide-react';
// Note: lucide-react might not be installed yet, but we code for it.
import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/50">
            <Navbar />

            {/* Hero Section */}
            <section className="container mx-auto px-4 py-24 md:py-32 flex flex-col items-center text-center space-y-8">
                <div className="inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-sm font-medium text-teal-800 backdrop-blur-xl">
                    <span className="flex h-2 w-2 rounded-full bg-teal-600 mr-2"></span>
                    Now Live on Algorand Testnet
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 max-w-4xl">
                    Decentralized Rotating <br />
                    <span className="bg-gradient-to-r from-teal-500 to-blue-600 bg-clip-text text-transparent">
                        Savings & Loans
                    </span>
                </h1>

                <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
                    Join a trusted circle, contribute weekly, and receive payouts in turn.
                    Powered by smart contracts for transparent, fair, and community-driven finance.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                    <Link to="/auth">
                        <Button size="lg" className="rounded-full shadow-xl shadow-teal-500/20">
                            Connect Wallet
                        </Button>
                    </Link>
                    <Link to="/auth">
                        <Button size="lg" variant="secondary" className="rounded-full">
                            Create a Group
                        </Button>
                    </Link>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="bg-white py-24">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">How It Works</h2>
                        <p className="text-slate-500 max-w-xl mx-auto">
                            Simple, transparent, and automated. No banks, no interest, just community.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Users className="h-10 w-10 text-teal-500" />}
                            title="1. Form a Group"
                            description="Invite friends or trusted members to join your saving circle."
                        />
                        <FeatureCard
                            icon={<Wallet className="h-10 w-10 text-blue-500" />}
                            title="2. Contribute Weekly"
                            description="Members contribute a fixed amount to the pool every cycle."
                        />
                        <FeatureCard
                            icon={<RefreshCw className="h-10 w-10 text-indigo-500" />}
                            title="3. Get Paid in Turn"
                            description="Each cycle, one member receives the entire pool amount."
                        />
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="container mx-auto px-4 py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <Card className="bg-slate-50/50 border-slate-100">
                        <CardHeader>
                            <Shield className="h-8 w-8 text-teal-600 mb-2" />
                            <CardTitle>On-Chain Transparency</CardTitle>
                            <CardDescription>Every transaction is recorded on Algorand.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            Review smart contract logic and verify funds in real-time. No hidden fees.
                        </CardContent>
                    </Card>

                    <Card className="bg-slate-50/50 border-slate-100">
                        <CardHeader>
                            <Users className="h-8 w-8 text-blue-600 mb-2" />
                            <CardTitle>Emergency Voting</CardTitle>
                            <CardDescription>Community safety net.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            Members can request emergency loans. The group votes to approve or reject.
                        </CardContent>
                    </Card>

                    <Card className="bg-slate-50/50 border-slate-100">
                        <CardHeader>
                            <div className="h-8 w-8 rounded bg-orange-100 flex items-center justify-center text-orange-600 font-bold">⚖️</div>
                            <CardTitle>Fairness Enforcement</CardTitle>
                            <CardDescription>Automated rules for missed payments.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            Smart contracts automatically freeze accounts that miss contributions to protect the group.
                        </CardContent>
                    </Card>
                </div>
            </section>

            <Footer />
        </div>
    );
};

// Helper component for features
const FeatureCard = ({ icon, title, description }) => (
    <div className="flex flex-col items-center text-center p-6 space-y-4">
        <div className="p-4 bg-slate-50 rounded-2xl mb-2">
            {icon}
        </div>
        <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
        <p className="text-slate-500">{description}</p>
    </div>
);

export default Landing;
