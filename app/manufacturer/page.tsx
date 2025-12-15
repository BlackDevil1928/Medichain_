'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useWallet } from '@/hooks/useWallet';
import { useContract } from '@/hooks/useContract';
import { WalletConnect } from '@/components/WalletConnect';
import { QRCodeGenerator } from '@/components/QRCodeGenerator';
import { Shield, ArrowLeft, Plus, Package } from 'lucide-react';
import { ethers } from 'ethers';

export default function ManufacturerPage() {
    const { account, role, isConnected } = useWallet();
    const { createBatch, loading, error: contractError } = useContract();

    const [batchId, setBatchId] = useState('');
    const [medicineName, setMedicineName] = useState('');
    const [dosage, setDosage] = useState('');
    const [quantity, setQuantity] = useState('');
    const [manufacturingDate, setManufacturingDate] = useState('');
    const [expiryDate, setExpiryDate] = useState('');
    const [description, setDescription] = useState('');
    const [qrData, setQrData] = useState('');
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess(false);

        try {
            // Create metadata hash
            const metadata = {
                name: medicineName,
                dosage,
                quantity,
                manufacturingDate,
                description,
            };
            const metadataHash = ethers.id(JSON.stringify(metadata));

            // Convert expiry date to timestamp
            const expiryTimestamp = Math.floor(new Date(expiryDate).getTime() / 1000);

            // Create batch on blockchain
            const tx = await createBatch(batchId, expiryTimestamp, metadataHash);

            console.log('Batch created on blockchain:', tx);

            // Save to database via API
            const response = await fetch('/api/batches/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    batch_id: batchId,
                    manufacturer_address: account,
                    medicine_name: medicineName,
                    dosage: dosage,
                    quantity: parseInt(quantity),
                    manufacturing_date: new Date(manufacturingDate).toISOString(),
                    expiry_date: new Date(expiryDate).toISOString(),
                    metadata_hash: metadataHash,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to save batch to database');
            }

            console.log('Batch saved to database:', data);

            setSuccess(true);
            setQrData(`${window.location.origin}/verify/${batchId}`);

            // Reset form
            setTimeout(() => {
                setBatchId('');
                setMedicineName('');
                setDosage('');
                setQuantity('');
                setManufacturingDate('');
                setExpiryDate('');
                setDescription('');
                setQrData('');
            }, 3000);
        } catch (err: any) {
            console.error('Failed to create batch:', err);
            setError(err.message || 'Failed to create batch');
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 text-gray-100">
            <div className="container mx-auto px-4 py-12">
                {!isConnected ? (
                    <div className="max-w-2xl mx-auto bg-gray-800/50 backdrop-blur-sm p-12 rounded-xl shadow-lg border border-gray-700 text-center">
                        <Package className="w-16 h-16 text-green-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold mb-4 text-gray-100">Connect Your Wallet</h2>
                        <p className="text-gray-300 mb-6 text-lg">
                            Please connect your wallet to access the manufacturer portal
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        {/* Create Batch Form */}
                        <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-gray-700">
                            <div className="flex items-center gap-2 mb-6">
                                <Plus className="w-6 h-6 text-green-400" />
                                <h2 className="text-2xl font-bold text-gray-100">Create New Batch</h2>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2 text-gray-200">
                                        Batch ID *
                                    </label>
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
                                    <label className="block text-sm font-medium mb-2 text-gray-200">
                                        Medicine Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={medicineName}
                                        onChange={(e) => setMedicineName(e.target.value)}
                                        placeholder="e.g., Paracetamol"
                                        required
                                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-100 placeholder-gray-500 text-base"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2 text-gray-200">
                                        Dosage *
                                    </label>
                                    <input
                                        type="text"
                                        value={dosage}
                                        onChange={(e) => setDosage(e.target.value)}
                                        placeholder="e.g., 500mg"
                                        required
                                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-100 placeholder-gray-500 text-base"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2 text-gray-200">
                                        Expiry Date *
                                    </label>
                                    <input
                                        type="date"
                                        value={expiryDate}
                                        onChange={(e) => setExpiryDate(e.target.value)}
                                        required
                                        min={new Date().toISOString().split('T')[0]}
                                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-100 text-base"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2 text-gray-200">
                                        Description
                                    </label>
                                    <textarea
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        placeholder="Additional information about the medicine"
                                        rows={3}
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
                                        Batch created successfully!
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg hover:shadow-green-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-base"
                                >
                                    {loading ? 'Creating Batch...' : 'Create Batch'}
                                </button>
                            </form>
                        </div>

                        {/* QR Code Display */}
                        <div>
                            {qrData ? (
                                <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-gray-700">
                                    <h2 className="text-2xl font-bold mb-6 text-gray-100">Generated QR Code</h2>
                                    <QRCodeGenerator batchId={qrData.split('/').pop() || ''} />
                                    <div className="mt-6 p-4 bg-blue-900/30 border border-blue-500/50 rounded-lg">
                                        <h3 className="font-semibold mb-2 text-blue-200 text-lg">Next Steps:</h3>
                                        <ol className="list-decimal list-inside space-y-1 text-base text-gray-300">
                                            <li>Download the QR code</li>
                                            <li>Print and attach to medicine packaging</li>
                                            <li>Transfer batch to distributor when ready</li>
                                        </ol>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-gray-800/30 p-12 rounded-xl text-center h-full flex flex-col items-center justify-center border border-gray-700">
                                    <Package className="w-16 h-16 text-gray-500 mb-4" />
                                    <p className="text-gray-400 text-lg">
                                        Create a batch to generate QR code
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
