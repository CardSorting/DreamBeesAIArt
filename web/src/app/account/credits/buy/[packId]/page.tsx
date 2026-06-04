import React from 'react';
import BuyPackClient from './BuyPackClient';

const PACKS = ['taste', 'starter', 'booster', 'vault', 'infinite', 'mystic'];

export function generateStaticParams() {
    return PACKS.map((packId) => ({
        packId: packId,
    }));
}

export default function BuyPackPage() {
    return <BuyPackClient />;
}
