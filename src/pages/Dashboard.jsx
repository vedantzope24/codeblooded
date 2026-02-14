import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
    Calendar,
    AlertTriangle,
    CheckCircle2,
    Clock,
    TrendingUp,
    FileCode,
    LogOut
} from 'lucide-react';
import VotingModal from '../components/specific/VotingModal';

const Dashboard = () => {
    const { user, walletAddress, disconnectWallet } = useAuth();
    const navigate = useNavigate();
    const [isVotingModalOpen, setIsVotingModalOpen] = useState(false);

    // Mock Data
    const [cycleInfo] = useState({
        cycleNumber: 3,
        totalCycles: 10,
        contributionAmount: 100,
        currency: 'ALGO',
        nextPayoutDate: 'Oct 24, 2025',
        currentTurnMember: 'Bob.algo',
        totalPool: 1000,
        userPosition: 5,
        isPaid: false,
        isFrozen: false
    });

    const handleLogout = () => {
        disconnectWallet();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-slate-50/50">
            <VotingModal
                isOpen={isVotingModalOpen}
                onClose={() => setIsVotingModalOpen(false)}
            />

            {/* Top Bar - Simplified for Dashboard */}
            <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-white/80 backdrop-blur-md px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="font-bold text-xl bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                        AlgoROSCA
                    </div>
                    <div className="hidden md:flex items-center text-sm text-slate-500 border-l border-slate-200 pl-4 ml-4">
                        <span className="font-medium text-slate-900 mr-2">Cycle #{cycleInfo.cycleNumber}</span>
                        <span className="bg-teal-50 text-teal-700 px-2 py-0.5 rounded text-xs border border-teal-100">Active</span>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="hidden md:block text-right mr-2">
                        <p className="text-xs text-slate-500">Connected Wallet</p>
                        <p className="text-sm font-mono font-medium text-slate-700 truncate w-32">{walletAddress || 'Not Connected'}</p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={handleLogout} className="text-slate-500 hover:text-red-500">
                        <LogOut className="h-4 w-4 mr-2" />
                        Logout
                    </Button>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 space-y-8">

                {/* Status Banners */}
                {cycleInfo.isFrozen && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center text-red-700">
                        <AlertTriangle className="h-5 w-5 mr-3" />
                        <div className="flex-1">
                            <h4 className="font-medium">Account Frozen</h4>
                            <p className="text-sm">You missed a contribution. Pay {cycleInfo.contributionAmount} {cycleInfo.currency} to reactivate.</p>
                        </div>
                        <Button variant="danger" size="sm">Pay Now</Button>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Panel: User Status */}
                    <div className="space-y-6">
                        <section>
                            <h2 className="text-lg font-semibold text-slate-900 mb-4">Your Contribution</h2>
                            <Card className="border-l-4 border-l-teal-500">
                                <CardContent className="pt-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <p className="text-sm text-slate-500 mb-1">Due Amount</p>
                                            <div className="text-3xl font-bold text-slate-900">
                                                {cycleInfo.contributionAmount} <span className="text-lg text-slate-400 font-normal">{cycleInfo.currency}</span>
                                            </div>
                                        </div>
                                        {cycleInfo.isPaid ? (
                                            <div className="h-10 w-10 rounded-full bg-teal-50 flex items-center justify-center">
                                                <CheckCircle2 className="h-6 w-6 text-teal-600" />
                                            </div>
                                        ) : (
                                            <div className="h-10 w-10 rounded-full bg-orange-50 flex items-center justify-center">
                                                <Clock className="h-6 w-6 text-orange-500" />
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex justify-between text-sm border-b border-slate-50 pb-2">
                                            <span className="text-slate-500">Status</span>
                                            <span className={cycleInfo.isPaid ? "font-medium text-teal-600" : "font-medium text-orange-500"}>
                                                {cycleInfo.isPaid ? 'Paid' : 'Payment Pending'}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500">Deadline</span>
                                            <span className="font-medium text-slate-700">Friday, 5 PM</span>
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter className="bg-slate-50/50 border-t border-slate-100">
                                    <Button className="w-full" disabled={cycleInfo.isPaid}>
                                        {cycleInfo.isPaid ? 'Contribution Paid' : 'Pay Contribution'}
                                    </Button>
                                </CardFooter>
                            </Card>
                        </section>

                        <section>
                            <h2 className="text-lg font-semibold text-slate-900 mb-4">Payout Info</h2>
                            <Card>
                                <CardContent className="pt-6 space-y-4">
                                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <Calendar className="h-5 w-5 text-blue-500" />
                                            <span className="text-sm font-medium text-slate-700">Next Payout</span>
                                        </div>
                                        <span className="text-sm font-bold text-slate-900">{cycleInfo.nextPayoutDate}</span>
                                    </div>

                                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <TrendingUp className="h-5 w-5 text-indigo-500" />
                                            <span className="text-sm font-medium text-slate-700">Queue Position</span>
                                        </div>
                                        <span className="text-sm font-bold text-slate-900">#{cycleInfo.userPosition} of {cycleInfo.totalCycles}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </section>
                    </div>

                    {/* Right Panel: Group Stats & Actions */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-0 shadow-lg shadow-indigo-500/20">
                                <CardHeader>
                                    <CardDescription className="text-indigo-100">Current Pool</CardDescription>
                                    <CardTitle className="text-4xl text-white">{cycleInfo.totalPool} ALGO</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center gap-2 text-sm text-indigo-100/80">
                                        <span>Receiving Member:</span>
                                        <span className="font-mono bg-white/20 px-2 py-0.5 rounded text-white">{cycleInfo.currentTurnMember}</span>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">Cycle Timer</CardTitle>
                                    <CardDescription>Time until next rotation</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-mono font-bold text-slate-700">
                                        2d : 14h : 35m
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Button variant="outline" size="sm" className="w-full">
                                        <FileCode className="h-4 w-4 mr-2" />
                                        View Smart Contract
                                    </Button>
                                </CardFooter>
                            </Card>
                        </div>

                        <section>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-semibold text-slate-900">Actions</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Card className="hover:border-teal-300 transition-colors cursor-pointer group" onClick={() => navigate('/request-loan')}>
                                    <CardHeader>
                                        <CardTitle className="text-base group-hover:text-teal-600 transition-colors">Emergency Loan</CardTitle>
                                        <CardDescription>Request immediate funds from the pool.</CardDescription>
                                    </CardHeader>
                                    <CardFooter>
                                        <Button variant="secondary" className="w-full">Request Loan</Button>
                                    </CardFooter>
                                </Card>

                                <Card className="hover:border-blue-300 transition-colors cursor-pointer group" onClick={() => setIsVotingModalOpen(true)}>
                                    <CardHeader>
                                        <CardTitle className="text-base group-hover:text-blue-600 transition-colors">Voting Center</CardTitle>
                                        <CardDescription>Vote on emergency requests.</CardDescription>
                                    </CardHeader>
                                    <CardFooter>
                                        <Button variant="secondary" className="w-full">View Active Votes</Button>
                                    </CardFooter>
                                </Card>
                            </div>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
