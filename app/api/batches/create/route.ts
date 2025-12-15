import type { NextApiRequest, NextApiResponse } from 'next';
import { db } from '@/lib/database';

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    if (req.method === 'POST') {
        try {
            const {
                batch_id,
                manufacturer_address,
                medicine_name,
                dosage,
                quantity,
                manufacturing_date,
                expiry_date,
                metadata_hash,
            } = req.body;

            // Validate required fields
            if (!batch_id || !manufacturer_address || !medicine_name || !dosage || !quantity || !manufacturing_date || !expiry_date) {
                return res.status(400).json({ error: 'Missing required fields' });
            }

            // Create batch in database
            const batch = await db.createBatch({
                batch_id,
                manufacturer_address,
                medicine_name,
                dosage,
                quantity: parseInt(quantity),
                manufacturing_date,
                expiry_date,
                status: 'CREATED',
                trust_score: 100,
                metadata_hash,
            });

            // Log analytics event
            await db.logEvent({
                event_type: 'BATCH_CREATED',
                batch_id,
                manufacturer_address,
                details: {
                    medicine_name,
                    quantity,
                },
                severity: 'INFO',
            });

            return res.status(201).json({
                success: true,
                batch,
            });
        } catch (error: any) {
            console.error('Error creating batch:', error);
            return res.status(500).json({ error: error.message || 'Failed to create batch' });
        }
    }

    return res.status(405).json({ error: 'Method not allowed' });
}
