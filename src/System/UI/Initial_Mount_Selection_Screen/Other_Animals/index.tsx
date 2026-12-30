/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
import React from 'react';
import { PoodleOption } from '@/src/System/AI/In-Game/Category/UI/Initial_Mount_Selection_Screen/Poodle/Crafted';

interface OtherAnimalGridProps {
  animals: PoodleOption[];
  selectedAnimalId: string;
  onSelect: (animal: PoodleOption) => void;
}

export const OtherAnimalGrid: React.FC<OtherAnimalGridProps> = ({
  animals,
  selectedAnimalId,
  onSelect,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 w-full" id="Other_Animals_Grid">
      {animals.map((a) => {
        const isActive = selectedAnimalId === a.id;
        return (
          <button
            key={a.id}
            onClick={() => onSelect(a)}
            aria-pressed={isActive}
            className={`cursor-pointer border-2 p-4 rounded-xl text-left transition-all duration-150 flex flex-col justify-between min-h-[140px] relative overflow-hidden group ${
              isActive
                ? 'bg-pink-600/20 border-pink-400 text-pink-200 shadow-[0_0_20px_rgba(236,72,153,0.4)] scale-[1.02]'
                : 'bg-neutral-950/90 border-pink-900/40 text-stone-300 hover:border-pink-500/60 hover:text-pink-200'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-base text-stone-100 group-hover:text-pink-300">
                  {a.name}
                </span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-pink-950 text-pink-400 border border-pink-800/40">
                  {a.category}
                </span>
              </div>
              <div className="text-xs font-mono text-pink-400 mt-1">
                Shoulder: {a.shoulderHeight}
              </div>
              <div className="text-xs text-stone-400 mt-0.5">
                Butterfly Wings • Eats Flowers
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-pink-950/40 flex items-center justify-between text-[11px] text-stone-400">
              <span className="truncate italic">{a.nose}</span>
              <span className="font-mono text-pink-400">Fox Yip</span>
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default OtherAnimalGrid;
