import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Batch {
    id: string;
    batch_id: string;
    manufacturer_address: string;
    medicine_name: string;
    dosage: string;
    quantity: number;
    manufacturing_date: string;
    expiry_date: string;
    status: 'CREATED' | 'IN_TRANSIT' | 'DELIVERED' | 'FLAGGED';
    trust_score: number;
    keplo_hash?: string;
    metadata_hash?: string;
    created_at: string;
    updated_at: string;
}

export interface Transfer {
    id: string;
    batch_id: string;
    from_address: string;
    to_address: string;
    from_role: string;
    to_role: string;
    location?: string;
    transaction_hash?: string;
    timestamp: string;
}

export interface Scan {
    id: string;
    batch_id: string;
    scanner_address?: string;
    timestamp: string;
    geo_hash?: string;
    ip_address?: string;
    qr_nonce?: string;
    is_valid: boolean;
    scan_location?: string;
}

export interface Analytics {
    id: string;
    event_type: string;
    batch_id?: string;
    manufacturer_address?: string;
    details?: any;
    severity: 'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL';
    timestamp: string;
}

// Database service functions
export const db = {
    // Batches
    async createBatch(batch: Omit<Batch, 'id' | 'created_at' | 'updated_at'>) {
        const { data, error } = await supabase
            .from('batches')
            .insert([batch])
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async getBatch(batchId: string) {
        const { data, error } = await supabase
            .from('batches')
            .select('*')
            .eq('batch_id', batchId)
            .single();

        if (error) throw error;
        return data;
    },

    async listBatches(manufacturerAddress?: string) {
        let query = supabase.from('batches').select('*').order('created_at', { ascending: false });

        if (manufacturerAddress) {
            query = query.eq('manufacturer_address', manufacturerAddress);
        }

        const { data, error } = await query;
        if (error) throw error;
        return data;
    },

    async updateBatchStatus(batchId: string, status: Batch['status']) {
        const { data, error } = await supabase
            .from('batches')
            .update({ status })
            .eq('batch_id', batchId)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async updateTrustScore(batchId: string, trustScore: number) {
        const { data, error } = await supabase
            .from('batches')
            .update({ trust_score: trustScore })
            .eq('batch_id', batchId)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    // Transfers
    async createTransfer(transfer: Omit<Transfer, 'id' | 'timestamp'>) {
        const { data, error } = await supabase
            .from('transfers')
            .insert([transfer])
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async getTransferHistory(batchId: string) {
        const { data, error } = await supabase
            .from('transfers')
            .select('*')
            .eq('batch_id', batchId)
            .order('timestamp', { ascending: true });

        if (error) throw error;
        return data;
    },

    // Scans
    async recordScan(scan: Omit<Scan, 'id' | 'timestamp'>) {
        const { data, error } = await supabase
            .from('scans')
            .insert([scan])
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async getScanHistory(batchId: string) {
        const { data, error } = await supabase
            .from('scans')
            .select('*')
            .eq('batch_id', batchId)
            .order('timestamp', { ascending: false });

        if (error) throw error;
        return data;
    },

    async getScanCount(batchId: string) {
        const { count, error } = await supabase
            .from('scans')
            .select('*', { count: 'exact', head: true })
            .eq('batch_id', batchId)
            .eq('is_valid', true);

        if (error) throw error;
        return count || 0;
    },

    // Analytics
    async logEvent(event: Omit<Analytics, 'id' | 'timestamp'>) {
        const { data, error } = await supabase
            .from('analytics')
            .insert([event])
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async getAnalytics(eventType?: string) {
        let query = supabase.from('analytics').select('*').order('timestamp', { ascending: false });

        if (eventType) {
            query = query.eq('event_type', eventType);
        }

        const { data, error } = await query;
        if (error) throw error;
        return data;
    },

    async getCounterfeitAttempts() {
        const { data, error } = await supabase
            .from('analytics')
            .select('*')
            .in('event_type', ['COUNTERFEIT_DETECTED', 'MISSING_LINK', 'DUPLICATE_SCAN', 'EXPIRED_BATCH'])
            .order('timestamp', { ascending: false });

        if (error) throw error;
        return data;
    },
};
