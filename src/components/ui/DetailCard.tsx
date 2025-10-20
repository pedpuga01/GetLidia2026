import React from 'react';

type DetailCardProps = {
  title: string;
  children: React.ReactNode;
};

export function DetailCard({ title, children }: DetailCardProps) {
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      {children}
    </div>
  );
}