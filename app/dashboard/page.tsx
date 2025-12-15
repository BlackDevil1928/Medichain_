'use client';

import Link from 'next/link';
import { Factory, Truck, Building2, User, ArrowRight, Building, Shield, CheckCircle2, BarChart3, Package, Globe, Zap, Sparkles, TrendingUp, Activity } from 'lucide-react';
import { DemoModeToggle } from '@/components/DemoModeToggle';
import { useAuth } from '@/contexts/AuthContext';
import { USER_ROLES, ROLE_LABELS, type UserRole } from '@/lib/roles';

export default function Dashboard() {
    const { user, userRole } = useAuth();

    // Define all portals with their role requirements
    const allPortals = [
        {
            role: USER_ROLES.MANUFACTURER,
            href: '/manufacturer',
            icon: Factory,
            title: 'Manufacturer Portal',
            description: 'Create batches and generate QR codes for your products',
            color: 'green',
        },
        {
            role: USER_ROLES.DISTRIBUTOR,
            href: '/distributor',
            icon: Truck,
            title: 'Distributor Portal',
            description: 'Transfer batches in the supply chain network',
            color: 'yellow',
        },
        {
            role: USER_ROLES.PHARMACY,
            href: '/pharmacy',
            icon: Building2,
            title: 'Pharmacy Portal',
            description: 'Receive and manage your medicine inventory',
            color: 'blue',
        },
        {
            role: USER_ROLES.HOSPITAL,
            href: '/hospital/bulk-verify',
            icon: Building,
            title: 'Hospital Portal',
            description: 'Bulk verify medicines via CSV upload',
            color: 'purple',
        },
        {
            role: USER_ROLES.CUSTOMER,
            href: '/verify',
            icon: User,
            title: 'Customer Verification',
            description: 'Scan QR code to verify medicine authenticity',
            color: 'pink',
        },
        {
            role: USER_ROLES.ADMIN,
            href: '/admin',
            icon: Shield,
            title: 'Admin Dashboard',
            description: 'Analytics, monitoring, and fraud detection',
            color: 'red',
        },
    ];

    // Filter portals based on user role
    const visiblePortals = userRole === USER_ROLES.ADMIN
        ? allPortals // Admin sees all portals
        : allPortals.filter(portal =>
            portal.role === userRole || portal.role === USER_ROLES.CUSTOMER // Users see their portal + customer verification
        );

    const getColorClasses = (color: string) => {
        const colors: Record<string, any> = {
            green: {
                border: 'border-green-500/50',
                bg: 'from-green-500/0 to-green-500/10',
                iconBg: 'bg-green-500/20',
                iconBgHover: 'group-hover:bg-green-500/30',
                text: 'text-green-400',
                textHover: 'group-hover:text-green-400',
                shadow: 'hover:shadow-green-500/20',
            },
            yellow: {
                border: 'border-yellow-500/50',
                bg: 'from-yellow-500/0 to-yellow-500/10',
                iconBg: 'bg-yellow-500/20',
                iconBgHover: 'group-hover:bg-yellow-500/30',
                text: 'text-yellow-400',
                textHover: 'group-hover:text-yellow-400',
                shadow: 'hover:shadow-yellow-500/20',
            },
            blue: {
                border: 'border-blue-500/50',
                bg: 'from-blue-500/0 to-blue-500/10',
                iconBg: 'bg-blue-500/20',
                iconBgHover: 'group-hover:bg-blue-500/30',
                text: 'text-blue-400',
                textHover: 'group-hover:text-blue-400',
                shadow: 'hover:shadow-blue-500/20',
            },
            purple: {
                border: 'border-purple-500/50',
                bg: 'from-purple-500/0 to-purple-500/10',
                iconBg: 'bg-purple-500/20',
                iconBgHover: 'group-hover:bg-purple-500/30',
                text: 'text-purple-400',
                textHover: 'group-hover:text-purple-400',
                shadow: 'hover:shadow-purple-500/20',
            },
            pink: {
                border: 'border-pink-500/50',
                bg: 'from-pink-500/0 to-pink-500/10',
                iconBg: 'bg-pink-500/20',
                iconBgHover: 'group-hover:bg-pink-500/30',
                text: 'text-pink-400',
                textHover: 'group-hover:text-pink-400',
                shadow: 'hover:shadow-pink-500/20',
            },
            red: {
                border: 'border-red-500/50',
                bg: 'from-red-500/0 to-red-500/10',
                iconBg: 'bg-red-500/20',
                iconBgHover: 'group-hover:bg-red-500/30',
                text: 'text-red-400',
                textHover: 'group-hover:text-red-400',
                shadow: 'hover:shadow-red-500/20',
            },
        };
        return colors[color] || colors.green;
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-gray-100 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
            </div>

            <div className="relative z-10">
                {/* Hero Section */}
                <section className="container mx-auto px-4 py-20">
                    <div className="max-w-5xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full mb-6 backdrop-blur-sm">
                            <Sparkles className="w-4 h-4 text-green-400" />
                            <span className="text-sm text-green-400 font-semibold">Blockchain-Powered Platform</span>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent animate-gradient">
                            Welcome back, {user?.user_metadata?.full_name || 'User'}!
                        </h2>
                        {userRole && (
                            <div className="flex justify-center mb-4">
                                <span className="px-4 py-2 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-full text-sm font-semibold">
                                    {ROLE_LABELS[userRole]}
                                </span>
                            </div>
                        )}
                        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                            Your blockchain-powered medicine verification platform.
                            <span className="text-green-400 font-semibold"> Secure, transparent, and tamper-proof.</span>
                        </p>
                    </div>
                </section>

                {/* Quick Stats with Animations */}
                <section className="container mx-auto px-4 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        <div className="group bg-gradient-to-br from-green-500/10 to-green-600/5 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-green-500/30 hover:border-green-400/50 transition-all hover:scale-105 hover:shadow-green-500/20">
                            <div className="flex items-center justify-between mb-4">
                                <CheckCircle2 className="w-10 h-10 text-green-400 group-hover:scale-110 transition-transform" />
                                <TrendingUp className="w-5 h-5 text-green-400/50" />
                            </div>
                            <div className="text-4xl font-bold text-green-400 mb-2 group-hover:text-green-300 transition-colors">100%</div>
                            <div className="text-gray-400 text-sm font-medium">Blockchain Verified</div>
                        </div>

                        <div className="group bg-gradient-to-br from-blue-500/10 to-blue-600/5 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-blue-500/30 hover:border-blue-400/50 transition-all hover:scale-105 hover:shadow-blue-500/20">
                            <div className="flex items-center justify-between mb-4">
                                <Shield className="w-10 h-10 text-blue-400 group-hover:scale-110 transition-transform" />
                                <Activity className="w-5 h-5 text-blue-400/50" />
                            </div>
                            <div className="text-4xl font-bold text-blue-400 mb-2 group-hover:text-blue-300 transition-colors">Secure</div>
                            <div className="text-gray-400 text-sm font-medium">Tamper-Proof Records</div>
                        </div>

                        <div className="group bg-gradient-to-br from-purple-500/10 to-purple-600/5 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-purple-500/30 hover:border-purple-400/50 transition-all hover:scale-105 hover:shadow-purple-500/20">
                            <div className="flex items-center justify-between mb-4">
                                <Zap className="w-10 h-10 text-purple-400 group-hover:scale-110 transition-transform" />
                                <Sparkles className="w-5 h-5 text-purple-400/50" />
                            </div>
                            <div className="text-4xl font-bold text-purple-400 mb-2 group-hover:text-purple-300 transition-colors">Real-time</div>
                            <div className="text-gray-400 text-sm font-medium">Supply Chain Tracking</div>
                        </div>

                        <div className="group bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-yellow-500/30 hover:border-yellow-400/50 transition-all hover:scale-105 hover:shadow-yellow-500/20">
                            <div className="flex items-center justify-between mb-4">
                                <Globe className="w-10 h-10 text-yellow-400 group-hover:scale-110 transition-transform" />
                                <TrendingUp className="w-5 h-5 text-yellow-400/50" />
                            </div>
                            <div className="text-4xl font-bold text-yellow-400 mb-2 group-hover:text-yellow-300 transition-colors">Global</div>
                            <div className="text-gray-400 text-sm font-medium">Worldwide Access</div>
                        </div>
                    </div>
                </section>

                {/* Access Portals with Role-Based Filtering */}
                <section className="container mx-auto px-4 py-16">
                    <div className="text-center mb-12">
                        <h3 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
                            Access Portals
                        </h3>
                        <p className="text-gray-400 text-lg">Choose your portal to get started</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {visiblePortals.map((portal) => {
                            const Icon = portal.icon;
                            const colors = getColorClasses(portal.color);

                            return (
                                <Link key={portal.href} href={portal.href} className="group">
                                    <div className={`relative bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border-2 border-gray-700/50 group-hover:${colors.border} transition-all duration-300 hover:scale-105 ${colors.shadow} overflow-hidden`}>
                                        <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                                        <div className="relative z-10">
                                            <div className={`w-16 h-16 ${colors.iconBg} rounded-2xl flex items-center justify-center mb-4 ${colors.iconBgHover} transition-colors`}>
                                                <Icon className={`w-10 h-10 ${colors.text} group-hover:scale-110 transition-transform`} />
                                            </div>
                                            <h4 className={`text-2xl font-bold mb-3 text-gray-100 ${colors.textHover} transition-colors`}>{portal.title}</h4>
                                            <p className="text-gray-400 mb-6 leading-relaxed">{portal.description}</p>
                                            <div className={`${colors.text} font-semibold flex items-center gap-2 group-hover:gap-4 transition-all`}>
                                                {portal.role === USER_ROLES.CUSTOMER ? 'Verify Now' : 'Access Portal'} <ArrowRight className="w-5 h-5" />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </section>

                {/* Features Section with Glassmorphism */}
                <section className="container mx-auto px-4 py-20">
                    <div className="max-w-6xl mx-auto bg-gradient-to-br from-green-950/40 to-emerald-950/40 rounded-3xl p-12 backdrop-blur-xl border border-green-500/20 shadow-2xl">
                        <div className="text-center mb-12">
                            <h3 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                                Platform Features
                            </h3>
                            <p className="text-gray-400 text-lg">Everything you need for secure medicine tracking</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <div className="group bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-green-500/20 hover:border-green-500/40 transition-all hover:scale-105">
                                <Package className="w-12 h-12 text-green-400 mb-4 group-hover:scale-110 transition-transform" />
                                <h4 className="text-xl font-bold mb-3 text-gray-100">Batch Management</h4>
                                <p className="text-gray-400 leading-relaxed">Create and track medicine batches throughout the entire supply chain</p>
                            </div>

                            <div className="group bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-blue-500/20 hover:border-blue-500/40 transition-all hover:scale-105">
                                <Shield className="w-12 h-12 text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
                                <h4 className="text-xl font-bold mb-3 text-gray-100">QR Code Generation</h4>
                                <p className="text-gray-400 leading-relaxed">Generate cryptographic QR codes for each medicine batch</p>
                            </div>

                            <div className="group bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105">
                                <BarChart3 className="w-12 h-12 text-purple-400 mb-4 group-hover:scale-110 transition-transform" />
                                <h4 className="text-xl font-bold mb-3 text-gray-100">Analytics Dashboard</h4>
                                <p className="text-gray-400 leading-relaxed">Monitor supply chain metrics and detect fraudulent activity</p>
                            </div>

                            <div className="group bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-yellow-500/20 hover:border-yellow-500/40 transition-all hover:scale-105">
                                <CheckCircle2 className="w-12 h-12 text-yellow-400 mb-4 group-hover:scale-110 transition-transform" />
                                <h4 className="text-xl font-bold mb-3 text-gray-100">Instant Verification</h4>
                                <p className="text-gray-400 leading-relaxed">Verify medicine authenticity in seconds with blockchain</p>
                            </div>

                            <div className="group bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-teal-500/20 hover:border-teal-500/40 transition-all hover:scale-105">
                                <Globe className="w-12 h-12 text-teal-400 mb-4 group-hover:scale-110 transition-transform" />
                                <h4 className="text-xl font-bold mb-3 text-gray-100">Global Network</h4>
                                <p className="text-gray-400 leading-relaxed">Connect with manufacturers, distributors, and pharmacies worldwide</p>
                            </div>

                            <div className="group bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-pink-500/20 hover:border-pink-500/40 transition-all hover:scale-105">
                                <Zap className="w-12 h-12 text-pink-400 mb-4 group-hover:scale-110 transition-transform" />
                                <h4 className="text-xl font-bold mb-3 text-gray-100">Real-time Updates</h4>
                                <p className="text-gray-400 leading-relaxed">Get instant notifications on batch movements and transfers</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section with Gradient */}
                <section className="container mx-auto px-4 py-20">
                    <div className="max-w-4xl mx-auto relative overflow-hidden rounded-3xl shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 animate-gradient"></div>
                        <div className="relative z-10 p-12 text-center text-white">
                            <Sparkles className="w-16 h-16 mx-auto mb-6 animate-pulse" />
                            <h3 className="text-4xl md:text-5xl font-bold mb-4">Need Help Getting Started?</h3>
                            <p className="text-xl mb-8 text-green-50 max-w-2xl mx-auto leading-relaxed">
                                Check out our comprehensive guides and documentation to make the most of MediChain
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/how-it-works"
                                    className="group px-8 py-4 bg-white text-green-600 rounded-xl hover:shadow-2xl transition-all hover:scale-105 font-bold text-lg flex items-center justify-center gap-2"
                                >
                                    How It Works
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link
                                    href="/features"
                                    className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl hover:bg-white/10 transition-all font-bold text-lg backdrop-blur-sm"
                                >
                                    View All Features
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Demo Mode Toggle */}
                <DemoModeToggle />
            </div>

            <style jsx>{`
                @keyframes gradient {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                .animate-gradient {
                    background-size: 200% 200%;
                    animation: gradient 3s ease infinite;
                }
                .delay-1000 {
                    animation-delay: 1s;
                }
                .delay-2000 {
                    animation-delay: 2s;
                }
            `}</style>
        </div>
    );
}
