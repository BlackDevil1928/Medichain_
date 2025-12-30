'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useWallet } from '@/contexts/WalletContext';
import { useContract } from '@/hooks/useContract';
import { WalletConnect } from '@/components/WalletConnect';
import { Shield, ArrowLeft, Send } from 'lucide-react';

export default function DistributorPage() {
    const { account, role, isConnected } = useWallet();
    const { transferBatch, loading, error } = useContract();

    const [batchId, setBatchId] = useState('');
    const [recipientAddress, setRecipientAddress] = useState('');
    const [location, setLocation] = useState('');
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSuccess(false);

        try {
            await transferBatch(batchId, recipientAddress, location);
            setSuccess(true);

            // Reset form
            setBatchId('');
            setRecipientAddress('');
            setLocation('');
        } catch (err) {
            console.error('Failed to transfer batch:', err);
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 text-gray-100">
            <div className="container mx-auto px-4 py-12">
                {/* Commented out role checks */}
                {/* Allow access for all logged-in users */}
                {/*
                {!isConnected ? (
                    <div className="max-w-2xl mx-auto bg-gray-800/50 backdrop-blur-sm p-12 rounded-xl shadow-lg border border-gray-700 text-center">
                        <h2 className="text-2xl font-bold mb-4 text-gray-100">Connect Your Wallet</h2>
                        <p className="text-gray-300 text-lg">Please connect your wallet to access the distributor portal</p>
                    </div>
                ) : role !== 2 ? (
                    <div className="max-w-2xl mx-auto bg-yellow-900/30 border-2 border-yellow-500/50 p-12 rounded-xl text-center backdrop-blur-sm">
                        <h2 className="text-2xl font-bold mb-4 text-yellow-400">Unauthorized Access</h2>
                        <p className="text-yellow-200 text-lg">
                            Your wallet does not have distributor role. Please contact the administrator.
                        </p>
                    </div>
                ) : (
                */}
                <div className="max-w-2xl mx-auto">
                    <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-gray-700">
                        <div className="flex items-center gap-2 mb-6">
                            <Send className="w-6 h-6 text-yellow-400" />
                            <h2 className="text-2xl font-bold text-gray-100">Transfer Batch</h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-200">Batch ID *</label>
                                <input
                                    type="text"
                                    value={batchId}
                                    onChange={(e) => setBatchId(e.target.value)}
                                    placeholder="e.g., MED-2024-001"
                                    required
                                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-gray-100 placeholder-gray-500 text-base"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-200">Recipient Address *</label>
                                <input
                                    type="text"
                                    value={recipientAddress}
                                    onChange={(e) => setRecipientAddress(e.target.value)}
                                    placeholder="0x..."
                                    required
                                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent font-mono text-gray-100 placeholder-gray-500 text-base"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-200">Location</label>
                                <input
                                    type="text"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    placeholder="e.g., Warehouse A, Mumbai"
                                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-gray-100 placeholder-gray-500 text-base"
                                />
                            </div>

                            {error && (
                                <div className="p-4 bg-red-900/30 border border-red-500/50 rounded-lg text-red-200 text-base">
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="p-4 bg-green-900/30 border border-green-500/50 rounded-lg text-green-200 text-base">
                                    Batch transferred successfully!
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full px-6 py-3 bg-gradient-to-r from-yellow-600 to-orange-600 text-white rounded-lg hover:shadow-lg hover:shadow-yellow-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-base"
                            >
                                {loading ? 'Transferring...' : 'Transfer Batch'}
                            </button>
                        </form>
                    </div>
                </div>
                {/* )} */}
            </div>
        </div>
    );
}
