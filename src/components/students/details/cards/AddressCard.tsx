import React from 'react';
import { regions } from '@/data/regions';
import { DetailCard } from '@/components/ui/DetailCard';

type AddressCardProps = {
  address: {
    street: string;
    number: string;
    unit?: string;
    commune: string;
    region: number;
  };
};

export function AddressCard({ address }: AddressCardProps) {
  const region = regions.find(r => r.id === address.region);

  return (
    <DetailCard title="Dirección">
      <dl className="grid grid-cols-1 gap-4">
        <div>
          <dt className="text-sm font-medium text-gray-500">Calle y Número</dt>
          <dd className="text-lg text-gray-900">
            {`${address.street} ${address.number}`}
            {address.unit && `, ${address.unit}`}
          </dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-gray-500">Comuna</dt>
          <dd className="text-lg text-gray-900">{address.commune}</dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-gray-500">Región</dt>
          <dd className="text-lg text-gray-900">{region?.name}</dd>
        </div>
      </dl>
    </DetailCard>
  );
}