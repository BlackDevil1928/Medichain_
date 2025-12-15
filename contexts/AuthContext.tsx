'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';
import { UserRole, hasPortalAccess } from '@/lib/roles';

interface AuthContextType {
    user: User | null;
    userRole: UserRole | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    signup: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
    logout: () => Promise<void>;
    hasAccess: (portalPath: string) => boolean;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [userRole, setUserRole] = useState<UserRole | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    // Check for existing session on mount
    useEffect(() => {
        checkUser();

        // Listen for auth changes
        const { data: authListener } = supabase.auth.onAuthStateChange(
            async (event, session) => {
                // Clear wallet connection on any auth state change
                if (typeof window !== 'undefined') {
                    localStorage.removeItem('medichain_wallet_auto_connect');
                }

                const currentUser = session?.user ?? null;
                setUser(currentUser);
                setIsAuthenticated(!!currentUser);

                // Extract role from user metadata
                if (currentUser?.user_metadata?.role) {
                    setUserRole(currentUser.user_metadata.role as UserRole);
                } else {
                    setUserRole(null);
                }

                setLoading(false);
            }
        );

        return () => {
            authListener.subscription.unsubscribe();
        };
    }, []);

    const checkUser = async () => {
        try {
            const { data: { session } } = await supabase.auth.getSession();
            const currentUser = session?.user ?? null;
            setUser(currentUser);
            setIsAuthenticated(!!currentUser);

            // Extract role from user metadata
            if (currentUser?.user_metadata?.role) {
                setUserRole(currentUser.user_metadata.role as UserRole);
            } else {
                setUserRole(null);
            }
        } catch (error) {
            console.error('Error checking user session:', error);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email: string, password: string) => {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) throw error;

        setUser(data.user);
        setIsAuthenticated(true);
    };

    const signup = async (name: string, email: string, password: string, role: UserRole) => {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: name,
                    role: role, // Store role in user metadata
                },
            },
        });

        if (error) throw error;

        setUser(data.user);
        setIsAuthenticated(true);
        setUserRole(role);
    };

    const logout = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;

        setUser(null);
        setIsAuthenticated(false);
        setUserRole(null);
    };

    const hasAccess = (portalPath: string): boolean => {
        return hasPortalAccess(userRole, portalPath);
    };

    return (
        <AuthContext.Provider value={{ user, userRole, isAuthenticated, login, signup, logout, hasAccess, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
