import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">
          🎵 Earcraft
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Musical Ear Training with Customizable Mappings
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Link
            href="/play/note"
            className="p-6 bg-gradient-to-br from-red-400 to-pink-500 text-white rounded-xl hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-bold mb-2">🎨 Notes</h2>
            <p className="text-white/90">Train pitch recognition with colors</p>
          </Link>

          <Link
            href="/play/interval"
            className="p-6 bg-gradient-to-br from-green-400 to-emerald-500 text-white rounded-xl hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-bold mb-2">🌿 Intervals</h2>
            <p className="text-white/90">Master intervals with plant mnemonics</p>
          </Link>
        </div>

        <div className="border-t pt-6 space-y-3">
          <Link
            href="/settings/note"
            className="block w-full p-4 text-center border-2 border-gray-200 rounded-lg hover:border-blue-400 transition-colors"
          >
            ⚙️ Edit Note Mappings
          </Link>
          <Link
            href="/settings/interval"
            className="block w-full p-4 text-center border-2 border-gray-200 rounded-lg hover:border-green-400 transition-colors"
          >
            ⚙️ Edit Interval Mappings
          </Link>
        </div>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Phase 1 • Notes + Intervals • Local Storage</p>
        </div>
      </div>
    </div>
  );
}
