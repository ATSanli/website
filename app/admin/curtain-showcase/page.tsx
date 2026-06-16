"use client";

import CurtainShowcaseAdmin from '@/components/admin/CurtainShowcaseAdmin';

export default function AdminCurtainShowcasePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-primary">Curtain Showcase</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        <CurtainShowcaseAdmin />
      </div>
    </div>
  );
}
