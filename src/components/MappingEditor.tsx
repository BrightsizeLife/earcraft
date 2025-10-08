'use client';

import { useState } from 'react';
import { useMappings } from '@/store/useMappings';
import { ColorMapping } from '@/data/colors';
import { PlantMapping } from '@/data/plants';

interface MappingEditorProps {
  type: 'note' | 'interval';
}

export default function MappingEditor({ type }: MappingEditorProps) {
  const { noteMapping, intervalMapping, saveNoteMapping, saveIntervalMapping, exportMapping, importMapping } = useMappings();
  const [editMode, setEditMode] = useState(false);
  const [localMapping, setLocalMapping] = useState<ColorMapping[] | PlantMapping[]>(
    type === 'note' ? noteMapping : intervalMapping
  );

  const handleSave = async () => {
    if (type === 'note') {
      await saveNoteMapping(localMapping as ColorMapping[]);
    } else {
      await saveIntervalMapping(localMapping as PlantMapping[]);
    }
    setEditMode(false);
  };

  const handleExport = () => {
    const json = exportMapping(type);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${type}-mapping.json`;
    a.click();
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const text = await file.text();
    try {
      await importMapping(type, text);
      setLocalMapping(type === 'note' ? noteMapping : intervalMapping);
    } catch (err) {
      alert('Invalid mapping file');
    }
  };

  const handleColorChange = (index: number, color: string) => {
    const updated = [...localMapping] as ColorMapping[];
    updated[index] = { ...updated[index], color };
    setLocalMapping(updated);
  };

  const handleLabelChange = (index: number, label: string) => {
    const updated = [...localMapping];
    if (type === 'note') {
      (updated as ColorMapping[])[index] = { ...(updated[index] as ColorMapping), label };
    } else {
      (updated as PlantMapping[])[index] = { ...(updated[index] as PlantMapping), displayName: label };
    }
    setLocalMapping(updated);
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">
          {type === 'note' ? 'Note → Color' : 'Interval → Plant'} Mapping
        </h2>
        <div className="space-x-2">
          <button onClick={handleExport} className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">
            Export
          </button>
          <label className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 cursor-pointer">
            Import
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
          </label>
          {editMode ? (
            <>
              <button onClick={handleSave} className="px-3 py-1 bg-purple-500 text-white rounded hover:bg-purple-600">
                Save
              </button>
              <button onClick={() => setEditMode(false)} className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600">
                Cancel
              </button>
            </>
          ) : (
            <button onClick={() => setEditMode(true)} className="px-3 py-1 bg-orange-500 text-white rounded hover:bg-orange-600">
              Edit
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-2">
        {localMapping.map((item, index) => {
          const isNote = type === 'note';
          const key = isNote ? (item as ColorMapping).pitch : (item as PlantMapping).id;
          const color = isNote ? (item as ColorMapping).color : '#cccccc';
          const label = isNote ? (item as ColorMapping).label : (item as PlantMapping).displayName;
          const conceptName = isNote ? (item as ColorMapping).pitch : (item as PlantMapping).name;

          return (
            <div key={key} className="flex items-center gap-3 p-3 border rounded">
              <div className="w-24 font-mono font-bold">{conceptName}</div>
              <div className="flex items-center gap-2 flex-1">
                {isNote && editMode && (
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => handleColorChange(index, e.target.value)}
                    className="w-12 h-8 cursor-pointer"
                  />
                )}
                {isNote && !editMode && (
                  <div className="w-12 h-8 rounded border" style={{ backgroundColor: color }} />
                )}
                {editMode ? (
                  <input
                    type="text"
                    value={label}
                    onChange={(e) => handleLabelChange(index, e.target.value)}
                    className="flex-1 px-2 py-1 border rounded"
                  />
                ) : (
                  <div className="flex-1">{label}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
