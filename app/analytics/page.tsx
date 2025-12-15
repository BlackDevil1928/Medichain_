'use client';

import { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, AlertTriangle, Shield, Package } from 'lucide-react';

interface AnalyticsData {
    totalBatches: number;
    flaggedBatches: number;
    lowTrustBatches: number;
    counterfeitAttempts: number;
    eventCounts: Record<string, number>;
    manufacturerRankings: Array<{
        address: string;
        totalBatches: number;
        avgTrustScore: number;
        flaggedCount: number;
    }>;
    recentEvents: Array<{
        event_type: string;
        batch_id?: string;
        timestamp: string;
        severity: string;
    }>;
}

export default function AnalyticsPage() {
    const [data, setData] = useState<AnalyticsData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        try {
            const response = await fetch('/api/analytics/counterfeit');
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to fetch analytics');
            }

            setData(result.analytics);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-950 text-gray-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-500 mx-auto mb-4"></div>
                    <p className="text-gray-400 text-lg">Loading analytics...</p>
                </div>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="min-h-screen bg-gray-950 text-gray-100">
                <div className="container mx-auto px-4 py-12">
                    <div className="max-w-2xl mx-auto bg-red-900/30 border-2 border-red-500/50 p-12 rounded-xl text-center">
                        <AlertTriangle className="w-16 h-16 text-red-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold mb-4 text-red-200">Error Loading Analytics</h2>
                        <p className="text-red-300 text-lg">{error}</p>
                    </div>
                </div>
            </div>
        );
    }

    const genuinePercentage = data.totalBatches > 0
        ? Math.round(((data.totalBatches - data.flaggedBatches) / data.totalBatches) * 100)
        : 0;

    return (
        <div className="min-h-screen bg-gray-950 text-gray-100">
            <div className="container mx-auto px-4 py-12">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-4xl font-bold mb-8 text-gray-100">Analytics Dashboard</h1>

                    {/* Key Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                            <div className="flex items-center justify-between mb-2">
                                <Package className="w-8 h-8 text-blue-400" />
                                <span className="text-3xl font-bold text-gray-100">{data.totalBatches}</span>
                            </div>
                            <p className="text-gray-400">Total Batches</p>
                        </div>

                        <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                            <div className="flex items-center justify-between mb-2">
                                <Shield className="w-8 h-8 text-green-400" />
                                <span className="text-3xl font-bold text-green-400">{genuinePercentage}%</span>
                            </div>
                            <p className="text-gray-400">Genuine Rate</p>
                        </div>

                        <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                            <div className="flex items-center justify-between mb-2">
                                <AlertTriangle className="w-8 h-8 text-yellow-400" />
                                <span className="text-3xl font-bold text-yellow-400">{data.flaggedBatches}</span>
                            </div>
                            <p className="text-gray-400">Flagged Batches</p>
                        </div>

                        <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                            <div className="flex items-center justify-between mb-2">
                                <TrendingUp className="w-8 h-8 text-red-400" />
                                <span className="text-3xl font-bold text-red-400">{data.counterfeitAttempts}</span>
                            </div>
                            <p className="text-gray-400">Counterfeit Attempts</p>
                        </div>
                    </div>

                    {/* Event Breakdown */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                        <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                            <h2 className="text-2xl font-bold mb-4 text-gray-100 flex items-center gap-2">
                                <BarChart3 className="w-6 h-6 text-purple-400" />
                                Event Breakdown
                            </h2>
                            <div className="space-y-3">
                                {Object.entries(data.eventCounts).map(([event, count]) => (
                                    <div key={event} className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                                        <span className="text-gray-300 capitalize">{event.replace(/_/g, ' ').toLowerCase()}</span>
                                        <span className="font-bold text-gray-100">{count}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Manufacturer Rankings */}
                        <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                            <h2 className="text-2xl font-bold mb-4 text-gray-100">Manufacturer Trust Rankings</h2>
                            <div className="space-y-3">
                                {data.manufacturerRankings.slice(0, 5).map((manufacturer, index) => (
                                    <div key={manufacturer.address} className="p-3 bg-gray-900/50 rounded-lg">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-gray-400 text-sm">#{index + 1}</span>
                                            <span className={`font-bold ${manufacturer.avgTrustScore >= 80 ? 'text-green-400' :
                                                    manufacturer.avgTrustScore >= 50 ? 'text-yellow-400' : 'text-red-400'
                                                }`}>
                                                {manufacturer.avgTrustScore}/100
                                            </span>
                                        </div>
                                        <p className="text-gray-300 font-mono text-xs truncate">{manufacturer.address}</p>
                                        <div className="flex gap-4 mt-2 text-sm">
                                            <span className="text-gray-500">Batches: {manufacturer.totalBatches}</span>
                                            <span className="text-gray-500">Flagged: {manufacturer.flaggedCount}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Recent Events */}
                    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                        <h2 className="text-2xl font-bold mb-4 text-gray-100">Recent Security Events</h2>
                        <div className="space-y-2">
                            {data.recentEvents.map((event, index) => (
                                <div
                                    key={index}
                                    className={`p-4 rounded-lg border-l-4 ${event.severity === 'ERROR' ? 'bg-red-900/20 border-red-500' :
                                            event.severity === 'WARNING' ? 'bg-yellow-900/20 border-yellow-500' :
                                                'bg-blue-900/20 border-blue-500'
                                        }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-semibold text-gray-100 capitalize">
                                                {event.event_type.replace(/_/g, ' ').toLowerCase()}
                                            </p>
                                            {event.batch_id && (
                                                <p className="text-sm text-gray-400 font-mono">{event.batch_id}</p>
                                            )}
                                        </div>
                                        <span className="text-sm text-gray-500">
                                            {new Date(event.timestamp).toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
