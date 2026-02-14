import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Users, RefreshCw, Power } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminPanel = () => {
    const { walletAddress } = useAuth();

    // Mock Members Data
    const [members, setMembers] = useState([
        { id: 1, name: 'Alice.algo', status: 'Active', paid: true },
        { id: 2, name: 'Bob.algo', status: 'Active', paid: false },
        { id: 3, name: 'Charlie.algo', status: 'Frozen', paid: false },
        { id: 4, name: 'Dave.algo', status: 'Active', paid: true },
    ]);

    const handleFreeze = (id) => {
        setMembers(members.map(m => m.id === id ? { ...m, status: 'Frozen' } : m));
    };

    const handleRemove = (id) => {
        setMembers(members.filter(m => m.id !== id));
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />

            <main className="container mx-auto px-4 py-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-slate-900">Admin Panel</h1>
                    <span className="text-sm text-slate-500">Logged in as Leader: {walletAddress}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <Card>
                        <CardContent className="pt-6 flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500">Cycle Status</p>
                                <p className="text-2xl font-bold text-teal-600">Active</p>
                            </div>
                            <RefreshCw className="h-8 w-8 text-teal-200" />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6 flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500">Total Pool</p>
                                <p className="text-2xl font-bold text-indigo-600">1000 ALGO</p>
                            </div>
                            <Users className="h-8 w-8 text-indigo-200" />
                        </CardContent>
                    </Card>

                    <Card className="border-red-100 bg-red-50/50">
                        <CardContent className="pt-6 flex items-center justify-between">
                            <div>
                                <p className="text-sm text-red-600 font-medium">Emergency Override</p>
                                <Button variant="danger" size="sm" className="mt-2 h-8 text-xs">Force End Cycle</Button>
                            </div>
                            <Power className="h-8 w-8 text-red-200" />
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Member Management</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                                    <tr>
                                        <th className="px-6 py-3">Member</th>
                                        <th className="px-6 py-3">Status</th>
                                        <th className="px-6 py-3">Contribution</th>
                                        <th className="px-6 py-3 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {members.map((member) => (
                                        <tr key={member.id} className="bg-white border-b hover:bg-slate-50">
                                            <td className="px-6 py-4 font-medium text-slate-900">{member.name}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${member.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                                    }`}>
                                                    {member.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                {member.paid ? (
                                                    <span className="text-teal-600 font-medium">Paid</span>
                                                ) : (
                                                    <span className="text-orange-500 font-medium">Pending</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                {member.status === 'Active' && (
                                                    <Button
                                                        variant="secondary"
                                                        size="sm"
                                                        className="h-8 text-xs text-amber-600 hover:text-amber-700 hover:bg-amber-50"
                                                        onClick={() => handleFreeze(member.id)}
                                                    >
                                                        Freeze
                                                    </Button>
                                                )}
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-8 text-xs text-red-600 hover:text-red-700 hover:bg-red-50"
                                                    onClick={() => handleRemove(member.id)}
                                                >
                                                    Remove
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
};

export default AdminPanel;
