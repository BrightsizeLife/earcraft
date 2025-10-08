'use client';

import { useParams, useRouter } from 'next/navigation';
import MappingEditor from '@/components/MappingEditor';

export default function SettingsPage() {
  const params = useParams();
  const router = useRouter();
  const type = params?.type as 'note' | 'interval';

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mb-6 px-4">
        <button
          onClick={() => router.push('/')}
          className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
        >
          ← Back to Home
        </button>
      </div>
      <MappingEditor type={type} />
    </div>
  );
}
