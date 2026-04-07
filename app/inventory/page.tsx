'use client';

import { DashboardShell } from '@/components/layout/DashboardShell';
import { NotFoundPage } from '@/components/ui/404-page-not-found';

export default function InventoryPage() {
    return (
        <DashboardShell>
            <NotFoundPage />
        </DashboardShell>
    );
}
