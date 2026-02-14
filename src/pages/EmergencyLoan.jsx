import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EmergencyLoanPage = () => {
    const navigate = useNavigate();
    const [amount, setAmount] = useState('');
    const [reason, setReason] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Logic to submit loan request
        console.log({ amount, reason });
        navigate('/dashboard'); // Mock redirect
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />

            <main className="container mx-auto px-4 py-8 max-w-2xl">
                <Button variant="ghost" size="sm" className="mb-6" onClick={() => navigate('/dashboard')}>
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Dashboard
                </Button>

                <Card className="shadow-lg">
                    <CardHeader>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="bg-orange-100 p-2 rounded-lg">
                                <AlertTriangle className="h-6 w-6 text-orange-600" />
                            </div>
                            <CardTitle>Request Emergency Loan</CardTitle>
                        </div>
                        <CardDescription>
                            Emergency loans are subject to community vote. Approval requires majority consensus.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <form id="loan-form" onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="amount" className="text-sm font-medium text-slate-700">
                                    Loan Amount (ALGO)
                                </label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        id="amount"
                                        className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="0.00"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        required
                                    />
                                    <div className="absolute right-3 top-2.5 text-xs text-slate-400 font-bold">ALGO</div>
                                </div>
                                <p className="text-xs text-slate-500">Max available in pool: 1000 ALGO</p>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="reason" className="text-sm font-medium text-slate-700">
                                    Reason for Request
                                </label>
                                <textarea
                                    id="reason"
                                    className="flex min-h-[100px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="Explain why you need this loan..."
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-700">
                                <p className="font-semibold mb-1">Note on Fairness:</p>
                                <p>If approved, your future payout cycle position will be swapped to the current cycle. This affects other members' schedules.</p>
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter className="flex justify-end gap-3 border-t border-slate-100 pt-6">
                        <Button type="button" variant="ghost" onClick={() => navigate('/dashboard')}>
                            Cancel
                        </Button>
                        <Button type="submit" form="loan-form" variant="primary">
                            Submit Request
                        </Button>
                    </CardFooter>
                </Card>
            </main>
        </div>
    );
};

export default EmergencyLoanPage;
