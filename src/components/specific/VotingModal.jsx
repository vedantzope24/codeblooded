import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/Card';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';
import { X, ThumbsUp, ThumbsDown, AlertCircle } from 'lucide-react';

const VotingModal = ({ isOpen, onClose, request }) => {
    if (!isOpen) return null;

    // Mock Request Data if null
    const loanRequest = request || {
        requester: 'Alice.algo',
        amount: 50,
        reason: 'Medical emergency, need funds urgently.',
        timeRemaining: '24h',
        impact: 'Next payout for Bob.algo delayed by 1 week.',
        votes: { approve: 2, reject: 1 }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <Card className="w-full max-w-lg shadow-2xl animate-in fade-in zoom-in duration-200">
                <CardHeader className="relative">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-4 top-4 h-8 w-8 rounded-full"
                        onClick={onClose}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="bg-blue-100 p-2 rounded-full">
                            <AlertCircle className="h-6 w-6 text-blue-600" />
                        </div>
                        <CardTitle>Emergency Loan Vote</CardTitle>
                    </div>
                    <CardDescription>
                        <span className="font-semibold text-slate-900">{loanRequest.requester}</span> is requesting <span className="font-bold text-slate-900">{loanRequest.amount} ALGO</span> from the pool.
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                    <div className="bg-slate-50 p-4 rounded-lg space-y-2 text-sm">
                        <p><span className="font-semibold text-slate-700">Reason:</span> {loanRequest.reason}</p>
                        <p className="text-amber-600 flex items-start gap-2">
                            <span className="font-semibold shrink-0">Impact:</span>
                            {loanRequest.impact}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="p-3 border rounded-lg border-green-100 bg-green-50/50">
                            <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Approve</p>
                            <p className="text-2xl font-bold text-green-600">{loanRequest.votes.approve}</p>
                        </div>
                        <div className="p-3 border rounded-lg border-red-100 bg-red-50/50">
                            <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Reject</p>
                            <p className="text-2xl font-bold text-red-600">{loanRequest.votes.reject}</p>
                        </div>
                    </div>
                </CardContent>

                <CardFooter className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="w-full hover:bg-green-50 hover:text-green-700 hover:border-green-200">
                        <ThumbsUp className="mr-2 h-4 w-4" />
                        Approve
                    </Button>
                    <Button variant="outline" className="w-full hover:bg-red-50 hover:text-red-700 hover:border-red-200">
                        <ThumbsDown className="mr-2 h-4 w-4" />
                        Reject
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
};

export default VotingModal;
