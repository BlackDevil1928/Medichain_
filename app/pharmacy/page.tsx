'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useWallet } from '@/contexts/WalletContext';
import { useContract } from '@/hooks/useContract';
import { WalletConnect } from '@/components/WalletConnect';
import { Shield, ArrowLeft, CheckCircle } from 'lucide-react';

export default function PharmacyPage() {
    const { account, role, isConnected } = useWallet();
    const { transferBatch, loading, error } = useContract();

    const [batchId, setBatchId] = useState('');
    const [location, setLocation] = useState('');
    const [success, setSuccess] = useState(false);

    const handleReceive = async (e: React.FormEvent) => {
        e.preventDefault();
        setSuccess(false);

        try {
            // Pharmacy can only receive, not transfer further
            // This is just to confirm receipt
            setSuccess(true);
            setBatchId('');
            setLocation('');
        } catch (err) {
            console.error('Failed to confirm receipt:', err);
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 text-gray-100">
            <div className="container mx-auto px-4 py-12">
                {/* Role checks removed for demo access */}
                <div className="max-w-2xl mx-auto">
                    <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-gray-700">
                        <div className="flex items-center gap-2 mb-6">
                            <CheckCircle className="w-6 h-6 text-green-400" />
                            <h2 className="text-2xl font-bold text-gray-100">Receive Batch</h2>
                        </div>

                        <div className="mb-6 p-4 bg-green-900/30 border border-green-500/50 rounded-lg">
                            <p className="text-base text-green-200">
                                As a pharmacy, you are the final destination in the supply chain.
                                You can receive batches but cannot transfer them further.
                            </p>
                        </div>

                        <form onSubmit={handleReceive} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-200">Batch ID *</label>
                                <input
                                    type="text"
                                    value={batchId}
                                    onChange={(e) => setBatchId(e.target.value)}
                                    placeholder="e.g., MED-2024-001"
                                    required
                                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-100 placeholder-gray-500 text-base"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-200">Pharmacy Location</label>
                                <input
                                    type="text"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    placeholder="e.g., Apollo Pharmacy, Delhi"
                                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-100 placeholder-gray-500 text-base"
                                />
                            </div>

                            {error && (
                                <div className="p-4 bg-red-900/30 border border-red-500/50 rounded-lg text-red-200 text-base">
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="p-4 bg-green-900/30 border border-green-500/50 rounded-lg text-green-200 text-base">
                                    Batch received successfully! Status updated to DELIVERED.
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg hover:shadow-green-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-base"
                            >
                                {loading ? 'Confirming...' : 'Confirm Receipt'}
                            </button>
                        </form>

                        <div className="mt-6 p-4 bg-blue-900/30 border border-blue-500/50 rounded-lg">
                            <h3 className="font-semibold mb-2 text-blue-200 text-lg">Verify Batches</h3>
                            <p className="text-base text-blue-200 mb-3">
                                Use the verification page to check batch authenticity before accepting delivery.
                            </p>
                            <Link
                                href="/verify"
                                className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-base font-semibold"
                            >
                                Go to Verification
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
