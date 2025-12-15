// Demo data generator for MediChain platform
import { db } from '@/lib/database';

export const DEMO_BATCHES = [
    {
        batch_id: 'DEMO-GENUINE-001',
        manufacturer_address: '0x1234567890123456789012345678901234567890',
        medicine_name: 'Paracetamol 500mg',
        dosage: '500mg',
        quantity: 1000,
        manufacturing_date: new Date('2024-01-15').toISOString(),
        expiry_date: new Date('2026-01-15').toISOString(),
        status: 'DELIVERED' as const,
        trust_score: 95,
        metadata_hash: '0xgenuine001',
    },
    {
        batch_id: 'DEMO-SUSPICIOUS-001',
        manufacturer_address: '0x2345678901234567890123456789012345678901',
        medicine_name: 'Amoxicillin 250mg',
        dosage: '250mg',
        quantity: 500,
        manufacturing_date: new Date('2024-02-01').toISOString(),
        expiry_date: new Date('2025-02-01').toISOString(),
        status: 'FLAGGED' as const,
        trust_score: 55,
        metadata_hash: '0xsuspicious001',
    },
    {
        batch_id: 'DEMO-COUNTERFEIT-001',
        manufacturer_address: '0x3456789012345678901234567890123456789012',
        medicine_name: 'Ibuprofen 400mg',
        dosage: '400mg',
        quantity: 750,
        manufacturing_date: new Date('2024-03-10').toISOString(),
        expiry_date: new Date('2023-12-31').toISOString(), // Expired
        status: 'FLAGGED' as const,
        trust_score: 25,
        metadata_hash: '0xcounterfeit001',
    },
    {
        batch_id: 'DEMO-MISSING-LINK-001',
        manufacturer_address: '0x4567890123456789012345678901234567890123',
        medicine_name: 'Aspirin 100mg',
        dosage: '100mg',
        quantity: 2000,
        manufacturing_date: new Date('2024-04-05').toISOString(),
        expiry_date: new Date('2026-04-05').toISOString(),
        status: 'IN_TRANSIT' as const,
        trust_score: 65,
        metadata_hash: '0xmissinglink001',
    },
];

export const DEMO_TRANSFERS = [
    // Genuine batch - complete supply chain
    {
        batch_id: 'DEMO-GENUINE-001',
        from_address: '0x1234567890123456789012345678901234567890',
        to_address: '0xABCDEF1234567890123456789012345678901234',
        from_role: 'Manufacturer',
        to_role: 'Distributor',
        location: 'Mumbai Warehouse',
    },
    {
        batch_id: 'DEMO-GENUINE-001',
        from_address: '0xABCDEF1234567890123456789012345678901234',
        to_address: '0xFEDCBA0987654321098765432109876543210987',
        from_role: 'Distributor',
        to_role: 'Pharmacy',
        location: 'Delhi Pharmacy',
    },
    // Missing link batch - skips distributor
    {
        batch_id: 'DEMO-MISSING-LINK-001',
        from_address: '0x4567890123456789012345678901234567890123',
        to_address: '0xFEDCBA0987654321098765432109876543210987',
        from_role: 'Manufacturer',
        to_role: 'Pharmacy', // Direct to pharmacy - SUSPICIOUS!
        location: 'Bangalore Pharmacy',
    },
];

export const DEMO_SCANS = [
    // Genuine batch - normal scans
    {
        batch_id: 'DEMO-GENUINE-001',
        scanner_address: '0xUSER123',
        geo_hash: 'tdr1y',
        is_valid: true,
        scan_location: 'Mumbai, India',
    },
    // Suspicious batch - duplicate scans
    {
        batch_id: 'DEMO-SUSPICIOUS-001',
        scanner_address: '0xUSER456',
        geo_hash: 'tdr2x',
        is_valid: true,
        scan_location: 'Delhi, India',
    },
    {
        batch_id: 'DEMO-SUSPICIOUS-001',
        scanner_address: '0xUSER789',
        geo_hash: 'tdr2x', // Same location - duplicate!
        is_valid: false,
        scan_location: 'Delhi, India',
    },
    {
        batch_id: 'DEMO-SUSPICIOUS-001',
        scanner_address: '0xUSERABC',
        geo_hash: 'tdr2x', // Same location again!
        is_valid: false,
        scan_location: 'Delhi, India',
    },
];

export const DEMO_ANALYTICS = [
    {
        event_type: 'COUNTERFEIT_DETECTED',
        batch_id: 'DEMO-COUNTERFEIT-001',
        manufacturer_address: '0x3456789012345678901234567890123456789012',
        details: { reason: 'Expired batch detected' },
        severity: 'ERROR' as const,
    },
    {
        event_type: 'MISSING_LINK',
        batch_id: 'DEMO-MISSING-LINK-001',
        manufacturer_address: '0x4567890123456789012345678901234567890123',
        details: { missing_role: 'Distributor' },
        severity: 'WARNING' as const,
    },
    {
        event_type: 'DUPLICATE_SCAN',
        batch_id: 'DEMO-SUSPICIOUS-001',
        details: { scan_count: 3, location: 'Delhi, India' },
        severity: 'WARNING' as const,
    },
];

export async function seedDemoData() {
    try {
        console.log('🌱 Seeding demo data...');

        // Upsert batches (insert or update if exists)
        for (const batch of DEMO_BATCHES) {
            try {
                // Check if batch already exists
                const existing = await db.getBatch(batch.batch_id).catch(() => null);

                if (!existing) {
                    await db.createBatch(batch);
                    console.log(`✅ Created batch: ${batch.batch_id}`);
                } else {
                    console.log(`ℹ️  Batch already exists: ${batch.batch_id}`);
                }
            } catch (err: any) {
                // If it's a duplicate key error, skip it
                if (err.code !== '23505') {
                    throw err;
                }
                console.log(`ℹ️  Batch already exists: ${batch.batch_id}`);
            }
        }
        console.log('✅ Processed demo batches');

        // Create transfers (skip if similar ones exist)
        for (const transfer of DEMO_TRANSFERS) {
            try {
                await db.createTransfer(transfer);
                console.log(`✅ Created transfer for: ${transfer.batch_id}`);
            } catch (err: any) {
                // Skip duplicate errors
                if (err.code === '23505') {
                    console.log(`ℹ️  Transfer already exists for: ${transfer.batch_id}`);
                } else {
                    console.warn(`⚠️  Error creating transfer:`, err.message);
                }
            }
        }
        console.log('✅ Processed demo transfers');

        // Create scans (skip if similar ones exist)
        for (const scan of DEMO_SCANS) {
            try {
                await db.recordScan(scan);
                console.log(`✅ Created scan for: ${scan.batch_id}`);
            } catch (err: any) {
                // Skip duplicate errors
                if (err.code === '23505') {
                    console.log(`ℹ️  Scan already exists for: ${scan.batch_id}`);
                } else {
                    console.warn(`⚠️  Error creating scan:`, err.message);
                }
            }
        }
        console.log('✅ Processed demo scans');

        // Create analytics events (skip if similar ones exist)
        for (const event of DEMO_ANALYTICS) {
            try {
                await db.logEvent(event);
                console.log(`✅ Created analytics event: ${event.event_type}`);
            } catch (err: any) {
                // Skip duplicate errors
                if (err.code === '23505') {
                    console.log(`ℹ️  Analytics event already exists: ${event.event_type}`);
                } else {
                    console.warn(`⚠️  Error creating analytics:`, err.message);
                }
            }
        }
        console.log('✅ Processed demo analytics');

        console.log('🎉 Demo data seeded successfully!');
        return { success: true };
    } catch (error: any) {
        console.error('❌ Error seeding demo data:', error);
        return { success: false, error: error.message };
    }
}

export function isDemoMode() {
    return typeof window !== 'undefined' && localStorage.getItem('medichain_demo_mode') === 'true';
}

export function enableDemoMode() {
    if (typeof window !== 'undefined') {
        localStorage.setItem('medichain_demo_mode', 'true');
    }
}

export function disableDemoMode() {
    if (typeof window !== 'undefined') {
        localStorage.removeItem('medichain_demo_mode');
    }
}
