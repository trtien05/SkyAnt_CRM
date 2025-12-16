export interface AffiliateTransaction {
    id: string;
    type: 'commission' | 'bonus' | 'payout' | 'refund';
    amount: number;
    description: string;
    affiliateId: string;
    affiliateName: string;
    affiliateLevel: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
    orderId?: string;
    customerId?: string;
    customerName?: string;
    date: string;
    status: 'completed' | 'pending' | 'cancelled' | 'processing';
    paymentMethod: 'bank_transfer' | 'digital_wallet' | 'cash' | 'other';
    reference?: string;
    commissionRate?: number;
    notes?: string;
    processedBy?: string;
    processedAt?: string;
}

export interface AffiliateFilter {
    type?: 'commission' | 'bonus' | 'payout' | 'refund' | 'all';
    status?: 'completed' | 'pending' | 'cancelled' | 'processing' | 'all';
    affiliateLevel?: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond' | 'all';
    paymentMethod?: string;
    dateRange?: string[];
    amountRange?: [number, number];
    affiliateId?: string;
}

export interface AffiliateSummary {
    totalCommission: number;
    totalBonus: number;
    totalPayout: number;
    totalRefund: number;
    netAmount: number;
    transactionCount: number;
    pendingAmount: number;
    completedAmount: number;
}
