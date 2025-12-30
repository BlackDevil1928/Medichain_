'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useWallet } from '@/contexts/WalletContext';
import { useContract } from '@/hooks/useContract';
import { WalletConnect } from '@/components/WalletConnect';
import { Shield, ArrowLeft, UserPlus } from 'lucide-react';

export default function AdminPage() {
    const { account, role, isConnected } = useWallet();
    const { assignRole, loading, error } = useContract();

    const [address, setAddress] = useState('');
    const [selectedRole, setSelectedRole] = useState('1');
    const [success, setSuccess] = useState(false);

    const handleAssignRole = async (e: React.FormEvent) => {
        e.preventDefault();
        setSuccess(false);

        try {
            await assignRole(address, parseInt(selectedRole));
            setSuccess(true);
            setAddress('');
        } catch (err) {
            console.error('Failed to assign role:', err);
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 text-gray-100">
            <div className="container mx-auto px-4 py-12">
                {/* Allow access for all logged-in users */}
                {/*
                {!isConnected ? (
                    <div className="min-h-screen bg-gray-950 text-gray-100 flex items-center justify-center">
                        <WalletConnect />
                    </div>
                ) : (
                    // Check if the connected user is an admin
                    role !== 'admin' ? (
                        <div className="min-h-screen bg-gray-950 text-gray-100 flex items-center justify-center">
                            <div className="bg-red-900/30 border-2 border-red-500/50 p-12 rounded-xl text-center max-w-md">
                                <Shield className="w-16 h-16 text-red-400 mx-auto mb-4" />
                                <h2 className="text-2xl font-bold mb-4 text-red-200">Unauthorized Access</h2>
                                <p className="text-red-300 text-lg">Admin access required.</p>
                            </div>
                        </div>
                    ) : (
                        <div className="max-w-4xl mx-auto">
                            <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl shadow-lg mb-8 border border-gray-700">
                                <div className="flex items-center gap-2 mb-6">
                                    <UserPlus className="w-6 h-6 text-red-400" />
                                    <h2 className="text-2xl font-bold text-gray-100">Assign Roles</h2>
                                </div>
                                <form onSubmit={handleAssignRole} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2 text-gray-200">Wallet Address *</label>
                                        <input
                                            type="text"
                                            value={address}
                                            onChange={(e) => setAddress(e.target.value)}
                                            placeholder="0x..."
                                            required
                                            className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent font-mono text-gray-100 placeholder-gray-500 text-base"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2 text-gray-200">Role *</label>
                                        <select
                                            value={selectedRole}
                                            onChange={(e) => setSelectedRole(e.target.value)}
                                            className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-gray-100 text-base"
                                        >
                                            <option value="1">Manufacturer</option>
                                            <option value="2">Distributor</option>
                                            <option value="3">Pharmacy</option>
                                            <option value="4">Hospital</option>
                                            <option value="5">Customer</option>
                                        </select>
                                    </div>
                                    {error && (
                                        <div className="p-4 bg-red-900/30 border border-red-500/50 rounded-lg text-red-200 text-base">
                                            {error}
                                        </div>
                                    )}
                                    {success && (
                                        <div className="p-4 bg-green-900/30 border border-green-500/50 rounded-lg text-green-200 text-base">
                                            Role assigned successfully!
                                        </div>
                                    )}
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-lg hover:shadow-lg hover:shadow-red-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-base"
                                    >
                                        {loading ? 'Assigning Role...' : 'Assign Role'}
                                    </button>
                                </form>
                            </div>
                {/* Role checks removed for demo access */}
                {!isConnected ? (
                    <div className="max-w-2xl mx-auto bg-gray-800/50 backdrop-blur-sm p-12 rounded-xl shadow-lg border border-gray-700 text-center">
                        <h2 className="text-2xl font-bold mb-4 text-gray-100">Connect Your Wallet</h2>
                        <p className="text-gray-300 text-lg mb-6">Please connect your wallet from the navbar to access the admin dashboard</p>
                    </div>
                ) : (
                    <div className="max-w-4xl mx-auto">
                        {/* Role Assignment */}
                        <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl shadow-lg mb-8 border border-gray-700">
                            <div className="flex items-center gap-2 mb-6">
                                <UserPlus className="w-6 h-6 text-red-400" />
                                <h2 className="text-2xl font-bold text-gray-100">Assign Roles</h2>
                            </div>

                            <form onSubmit={handleAssignRole} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2 text-gray-200">Wallet Address *</label>
                                    <input
                                        type="text"
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                        placeholder="0x..."
                                        required
                                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent font-mono text-gray-100 placeholder-gray-500 text-base"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2 text-gray-200">Role *</label>
                                    <select
                                        value={selectedRole}
                                        onChange={(e) => setSelectedRole(e.target.value)}
                                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-gray-100 text-base"
                                    >
                                        <option value="1">Manufacturer</option>
                                        <option value="2">Distributor</option>
                                        <option value="3">Pharmacy</option>
                                        <option value="4">Hospital</option>
                                        <option value="5">Customer</option>
                                    </select>
                                </div>

                                {error && (
                                    <div className="p-4 bg-red-900/30 border border-red-500/50 rounded-lg text-red-200 text-base">
                                        {error}
                                    </div>
                                )}

                                {success && (
                                    <div className="p-4 bg-green-900/30 border border-green-500/50 rounded-lg text-green-200 text-base">
                                        Role assigned successfully!
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-lg hover:shadow-lg hover:shadow-red-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-base"
                                >
                                    {loading ? 'Assigning Role...' : 'Assign Role'}
                                </button>
                            </form>
                        </div>

                        {/* Quick Links */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-gray-700">
                                <h3 className="font-semibold text-lg mb-4 text-gray-100">System Overview</h3>
                                <div className="space-y-2 text-base">
                                    <div className="flex justify-between">
                                        <span className="text-gray-400">Contract Address:</span>
                                        <span className="font-mono text-xs text-gray-300">Check console</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-400">Network:</span>
                                        <span className="font-semibold text-gray-200">Localhost / Sepolia</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-gray-700">
                                <h3 className="font-semibold text-lg mb-4 text-gray-100">Quick Actions</h3>
                                <div className="space-y-2">
                                    <Link
                                        href="/hospital/bulk-verify"
                                        className="block px-4 py-2 bg-purple-900/30 border border-purple-500/50 text-purple-200 rounded-lg hover:bg-purple-900/50 transition-colors text-base font-medium text-center"
                                    >
                                        Bulk Verify Batches
                                    </Link>
                                    <Link
                                        href="/verify"
                                        className="block px-4 py-2 bg-blue-900/30 border border-blue-500/50 text-blue-200 rounded-lg hover:bg-blue-900/50 transition-colors text-base font-medium text-center"
                                    >
                                        Verify Single Batch
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
