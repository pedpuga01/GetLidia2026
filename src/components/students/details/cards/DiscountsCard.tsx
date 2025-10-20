import React from 'react';
import { Discount } from '@/types/student';
import { formatDate } from '@/lib/dateUtils';
import { DetailCard } from '@/components/ui/DetailCard';

type DiscountsCardProps = {
  discounts: Discount[];
};

export function DiscountsCard({ discounts }: DiscountsCardProps) {
  return (
    <DetailCard title="Descuentos">
      {discounts.length > 0 ? (
        <ul className="space-y-4">
          {discounts.map(discount => (
            <li key={discount.id} className="border-b pb-4 last:border-0">
              <div className="font-medium text-gray-900">
                {discount.amount}{discount.isPercentage ? '%' : ' CLP'}
              </div>
              <div className="text-sm text-gray-500">{discount.reason}</div>
              <div className="text-sm text-gray-500">
                {formatDate(discount.createdAt)}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No hay descuentos aplicados</p>
      )}
    </DetailCard>
  );
}