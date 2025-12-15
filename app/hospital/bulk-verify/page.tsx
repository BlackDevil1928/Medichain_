'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Shield, ArrowLeft, Upload, Download, FileText } from 'lucide-react';
import Papa from 'papaparse';

interface VerificationResult {
    batchId: string;
    status: 'genuine' | 'suspicious' | 'counterfeit' | 'not_found' | 'expired';
    reason: string;
}

export default function HospitalBulkVerifyPage() {
    const [results, setResults] = useState<VerificationResult[]>([]);
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setProcessing(true);
        setError(null);
        setResults([]);

        try {
            // Create form data
            const formData = new FormData();
            formData.append('file', file);

            // Call bulk verification API
            const response = await fetch('/api/verify/bulk', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to verify batches');
            }

            setResults(data.results);
            setProcessing(false);
        } catch (err: any) {
            setError(err.message || 'Failed to process file');
            setProcessing(false);
        }
    };

    const downloadResults = () => {
        const csv = Papa.unparse(results);
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `verification-results-${Date.now()}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'genuine':
                return 'bg-green-900/30 text-green-200 border-green-500/50';
            case 'suspicious':
                return 'bg-yellow-900/30 text-yellow-200 border-yellow-500/50';
            case 'expired':
                return 'bg-orange-900/30 text-orange-200 border-orange-500/50';
            case 'counterfeit':
            case 'not_found':
                return 'bg-red-900/30 text-red-200 border-red-500/50';
            default:
                return 'bg-gray-800/50 text-gray-200 border-gray-600';
        }
    };

    const stats = {
        total: results.length,
        genuine: results.filter((r) => r.status === 'genuine').length,
        suspicious: results.filter((r) => r.status === 'suspicious').length,
        expired: results.filter((r) => r.status === 'expired').length,
        counterfeit: results.filter((r) => r.status === 'counterfeit' || r.status === 'not_found').length,
    };

    return (
        <div className="min-h-screen bg-gray-950 text-gray-100">
            <div className="container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="flex items-center gap-4 mb-8">
                        <Link href="/dashboard">
                            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
                                <ArrowLeft className="w-6 h-6" />
                            </button>
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-100">Hospital Bulk Verification</h1>
                            <p className="text-gray-400 mt-1">Upload CSV file to verify multiple batches</p>
                        </div>
                    </div>

                    {/* Upload Section */}
                    <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-gray-700 mb-8">
                        <div className="flex items-center gap-2 mb-6">
                            <Upload className="w-6 h-6 text-purple-400" />
                            <h2 className="text-2xl font-bold text-gray-100">Upload CSV File</h2>
                        </div>

                        <div className="space-y-4">
                            <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-purple-500 transition-colors">
                                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                <label className="cursor-pointer">
                                    <span className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all inline-block font-semibold">
                                        Choose CSV File
                                    </span>
                                    <input
                                        type="file"
                                        accept=".csv"
                                        onChange={handleFileUpload}
                                        className="hidden"
                                        disabled={processing}
                                    />
                                </label>
                                <p className="text-gray-400 mt-4 text-sm">
                                    CSV should have a column named "batchId"
                                </p>
                            </div>

                            {processing && (
                                <div className="text-center py-4">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
                                    <p className="text-gray-300">Processing batches...</p>
                                </div>
                            )}

                            {error && (
                                <div className="p-4 bg-red-900/30 border border-red-500/50 rounded-lg text-red-200">
                                    {error}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Results Section */}
                    {results.length > 0 && (
                        <>
                            {/* Statistics */}
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                                <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-lg border border-gray-700">
                                    <div className="text-2xl font-bold text-gray-100">{stats.total}</div>
                                    <div className="text-gray-400 text-sm">Total</div>
                                </div>
                                <div className="bg-green-900/30 border border-green-500/50 p-4 rounded-lg">
                                    <div className="text-2xl font-bold text-green-200">{stats.genuine}</div>
                                    <div className="text-green-300 text-sm">Genuine</div>
                                </div>
                                <div className="bg-yellow-900/30 border border-yellow-500/50 p-4 rounded-lg">
                                    <div className="text-2xl font-bold text-yellow-200">{stats.suspicious}</div>
                                    <div className="text-yellow-300 text-sm">Suspicious</div>
                                </div>
                                <div className="bg-orange-900/30 border border-orange-500/50 p-4 rounded-lg">
                                    <div className="text-2xl font-bold text-orange-200">{stats.expired}</div>
                                    <div className="text-orange-300 text-sm">Expired</div>
                                </div>
                                <div className="bg-red-900/30 border border-red-500/50 p-4 rounded-lg">
                                    <div className="text-2xl font-bold text-red-200">{stats.counterfeit}</div>
                                    <div className="text-red-300 text-sm">Counterfeit</div>
                                </div>
                            </div>

                            {/* Download Button */}
                            <div className="mb-6">
                                <button
                                    onClick={downloadResults}
                                    className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg hover:shadow-green-500/50 transition-all font-semibold flex items-center gap-2"
                                >
                                    <Download className="w-5 h-5" />
                                    Download Results
                                </button>
                            </div>

                            {/* Results Table */}
                            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-lg border border-gray-700 overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-gray-900/50">
                                            <tr>
                                                <th className="px-6 py-4 text-left text-gray-300 font-semibold">Batch ID</th>
                                                <th className="px-6 py-4 text-left text-gray-300 font-semibold">Status</th>
                                                <th className="px-6 py-4 text-left text-gray-300 font-semibold">Details</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-700">
                                            {results.map((result, index) => (
                                                <tr key={index} className="hover:bg-gray-900/30 transition-colors">
                                                    <td className="px-6 py-4 font-mono text-gray-200">{result.batchId}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(result.status)}`}>
                                                            {result.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-gray-300">
                                                        {result.reason}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
