'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { TrustScoreBadge } from '@/components/TrustScoreBadge';
import { MissingLinkDetector } from '@/components/MissingLinkDetector';
import { Shield, Package, Truck, Building2, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

interface BatchData {
    batch: any;
    transfers: any[];
    scans: any[];
    verification: {
        status: 'genuine' | 'suspicious' | 'counterfeit';
        trustScore: number;
        warnings: string[];
        missingLink?: string | null;
        isExpired: boolean;
        supplyChainComplete: boolean;
        scanCount: number;
        duplicateScans: number;
    };
}

export default function VerifyPage() {
    const params = useParams();
    const batchId = Array.isArray(params.batchId) ? params.batchId[0] : params.batchId;

    const [data, setData] = useState<BatchData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (batchId) {
            verifyBatch();
        }
    }, [batchId]);

    const verifyBatch = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await fetch(`/api/verify/${batchId}`, {
                method: 'POST',
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to verify batch');
            }

            setData(result);
        } catch (err: any) {
            setError(err.message || 'Failed to verify batch');
        } finally {
            setLoading(false);
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'genuine':
                return <CheckCircle className="w-12 h-12 text-green-400" />;
            case 'suspicious':
                return <AlertTriangle className="w-12 h-12 text-yellow-400" />;
            default:
                return <Shield className="w-12 h-12 text-red-400" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'genuine':
                return 'bg-green-900/30 border-green-500/50 text-green-200';
            case 'suspicious':
                return 'bg-yellow-900/30 border-yellow-500/50 text-yellow-200';
            default:
                return 'bg-red-900/30 border-red-500/50 text-red-200';
        }
    };

    const getRoleIcon = (role: string) => {
        const roleLower = role.toLowerCase();
        if (roleLower.includes('manufacturer')) return <Package className="w-5 h-5" />;
        if (roleLower.includes('distributor')) return <Truck className="w-5 h-5" />;
        if (roleLower.includes('pharmacy')) return <Building2 className="w-5 h-5" />;
        return <Shield className="w-5 h-5" />;
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-950 text-gray-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-500 mx-auto mb-4"></div>
                    <p className="text-gray-400 text-lg">Verifying batch...</p>
                </div>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="min-h-screen bg-gray-950 text-gray-100">
                <div className="container mx-auto px-4 py-12">
                    <div className="max-w-2xl mx-auto bg-red-900/30 border-2 border-red-500/50 p-12 rounded-xl text-center">
                        <Shield className="w-16 h-16 text-red-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold mb-4 text-red-200">Verification Failed</h2>
                        <p className="text-red-300 text-lg">{error || 'Batch not found'}</p>
                    </div>
                </div>
            </div>
        );
    }

    const { batch, transfers, verification } = data;

    return (
        <div className="min-h-screen bg-gray-950 text-gray-100">
            <div className="container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto space-y-6">
                    {/* Status Header */}
                    <div className={`p-8 rounded-xl border-2 ${getStatusColor(verification.status)}`}>
                        <div className="flex items-center gap-4 mb-4">
                            {getStatusIcon(verification.status)}
                            <div>
                                <h1 className="text-3xl font-bold capitalize">{verification.status}</h1>
                                <p className="text-lg opacity-90">Batch ID: {batch.batch_id}</p>
                            </div>
                        </div>
                        <TrustScoreBadge score={verification.trustScore} size="lg" showBreakdown />
                    </div>

                    {/* Warnings */}
                    {(verification.missingLink || verification.warnings.length > 0) && (
                        <MissingLinkDetector
                            missingLink={verification.missingLink}
                            warnings={verification.warnings}
                        />
                    )}

                    {/* Batch Details */}
                    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                        <h2 className="text-2xl font-bold mb-4 text-gray-100">Batch Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <p className="text-gray-400 text-sm">Medicine Name</p>
                                <p className="text-gray-100 font-semibold text-lg">{batch.medicine_name}</p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm">Dosage</p>
                                <p className="text-gray-100 font-semibold text-lg">{batch.dosage}</p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm">Quantity</p>
                                <p className="text-gray-100 font-semibold text-lg">{batch.quantity} units</p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm">Manufacturing Date</p>
                                <p className="text-gray-100 font-semibold text-lg">
                                    {new Date(batch.manufacturing_date).toLocaleDateString()}
                                </p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm">Expiry Date</p>
                                <p className={`font-semibold text-lg ${verification.isExpired ? 'text-red-400' : 'text-gray-100'}`}>
                                    {new Date(batch.expiry_date).toLocaleDateString()}
                                    {verification.isExpired && ' (EXPIRED)'}
                                </p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm">Status</p>
                                <p className="text-gray-100 font-semibold text-lg capitalize">{batch.status}</p>
                            </div>
                        </div>
                    </div>

                    {/* Supply Chain Timeline */}
                    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                        <h2 className="text-2xl font-bold mb-4 text-gray-100">Supply Chain Timeline</h2>
                        {transfers.length === 0 ? (
                            <p className="text-gray-400 text-base">No transfers recorded yet</p>
                        ) : (
                            <div className="space-y-4">
                                {transfers.map((transfer, index) => (
                                    <div key={transfer.id} className="flex gap-4">
                                        <div className="flex flex-col items-center">
                                            <div className="w-10 h-10 rounded-full bg-green-900/30 border-2 border-green-500/50 flex items-center justify-center">
                                                {getRoleIcon(transfer.to_role)}
                                            </div>
                                            {index < transfers.length - 1 && (
                                                <div className="w-0.5 h-full bg-gray-700 my-2"></div>
                                            )}
                                        </div>
                                        <div className="flex-1 pb-4">
                                            <div className="flex items-center justify-between mb-1">
                                                <p className="font-semibold text-gray-100 text-lg capitalize">{transfer.to_role}</p>
                                                <p className="text-gray-400 text-sm">
                                                    {new Date(transfer.timestamp).toLocaleString()}
                                                </p>
                                            </div>
                                            <p className="text-gray-400 text-sm font-mono">{transfer.to_address}</p>
                                            {transfer.location && (
                                                <p className="text-gray-500 text-sm mt-1">📍 {transfer.location}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Scan History */}
                    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                        <h2 className="text-2xl font-bold mb-4 text-gray-100">
                            Scan History ({verification.scanCount} scans)
                        </h2>
                        {verification.duplicateScans > 0 && (
                            <div className="mb-4 p-3 bg-yellow-900/30 border border-yellow-500/50 rounded-lg">
                                <p className="text-yellow-200 text-base">
                                    ⚠️ {verification.duplicateScans} duplicate scan(s) detected
                                </p>
                            </div>
                        )}
                        <p className="text-gray-400 text-base">
                            This batch has been scanned {verification.scanCount} time(s)
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
