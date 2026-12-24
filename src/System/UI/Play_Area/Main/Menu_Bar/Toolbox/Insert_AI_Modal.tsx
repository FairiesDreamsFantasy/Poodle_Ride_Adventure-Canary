import React, { useState, useEffect } from 'react';
import { Key, Check, X, Sparkles, Film } from 'lucide-react';
import {
  AIKeyTier,
  AI_GENERATED_AD_BREAK_INTERVAL_LEVELS,
  getPlayerAIKeyTier,
  getPlayerPaidGcsMediaBaseUrl,
  setPlayerAIKeyTier,
} from '@/src/System/AI/External/Gemini/Tier';
import { MP3SoundSystemEngine } from '@/src/System/Sound/MP3_Sound_System';
import { MP4GraphicsSystemEngine } from '@/src/System/Visuals/MP4_Graphics';

interface InsertAIModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InsertAIModal: React.FC<InsertAIModalProps> = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = useState('');
  const [keyTier, setKeyTier] = useState<AIKeyTier>('free');
  const [gcsMediaUrl, setGcsMediaUrl] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const existingKey =
        localStorage.getItem('GEMINI_API_KEY') ||
        localStorage.getItem('GEMINI_API_KEY_OVERRIDE') ||
        (window as unknown as { GEMINI_API_KEY?: string }).GEMINI_API_KEY ||
        '';
      setApiKey(existingKey);
      setKeyTier(existingKey ? getPlayerAIKeyTier() : 'free');
      setGcsMediaUrl(getPlayerPaidGcsMediaBaseUrl());
      setSaved(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const hasKeyInput = apiKey.trim().length > 0;

  const handleSave = () => {
    const trimmed = apiKey.trim();
    if (trimmed) {
      localStorage.setItem('GEMINI_API_KEY', trimmed);
      localStorage.setItem('GEMINI_API_KEY_OVERRIDE', trimmed);
      (window as unknown as { GEMINI_API_KEY?: string }).GEMINI_API_KEY = trimmed;
      setPlayerAIKeyTier(keyTier, gcsMediaUrl);
      if (keyTier === 'free') {
        MP3SoundSystemEngine.stop();
        MP4GraphicsSystemEngine.detachVideoStream();
      }
    } else {
      localStorage.removeItem('GEMINI_API_KEY');
      localStorage.removeItem('GEMINI_API_KEY_OVERRIDE');
      delete (window as unknown as { GEMINI_API_KEY?: string }).GEMINI_API_KEY;
      setPlayerAIKeyTier('free', '');
      MP3SoundSystemEngine.stop();
      MP4GraphicsSystemEngine.detachVideoStream();
    }
    setSaved(true);
    setTimeout(() => {
      onClose();
    }, 650);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-zinc-950 border border-zinc-800 rounded-lg max-w-md w-full p-6 text-white shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-2 mb-3 text-emerald-400">
          <Key size={20} />
          <h2 className="text-sm font-mono font-bold uppercase tracking-wider">
            {(localStorage.getItem('GEMINI_API_KEY') || localStorage.getItem('GEMINI_API_KEY_OVERRIDE'))
              ? 'Edit Player AI API Key'
              : 'Insert Player AI API Key'}
          </h2>
        </div>

        <p className="text-xs font-mono text-zinc-400 mb-4 leading-relaxed">
          Bring your own Gemini API key to unlock West Gate 2 (AI-Generated levels with Castle, Garden &amp; Calibrated templates, plus an interstitial ad break every {AI_GENERATED_AD_BREAK_INTERVAL_LEVELS} levels).
        </p>

        <div className="space-y-3">
          <input
            type="password"
            value={apiKey}
            onChange={(e) => {
              const nextVal = e.target.value;
              setApiKey(nextVal);
              if (!nextVal.trim()) setKeyTier('free');
            }}
            placeholder="AIzaSy..."
            className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
          />

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setKeyTier('free')}
              className={`p-2.5 rounded border text-left font-mono transition-colors ${
                keyTier === 'free'
                  ? 'bg-emerald-950/60 border-emerald-400 text-emerald-200'
                  : 'bg-zinc-900 border-zinc-700 text-zinc-400 hover:border-zinc-500'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-bold">
                <Sparkles size={13} /> Free Tier
              </div>
              <p className="text-[10px] mt-1 leading-snug opacity-85">
                Procedural graphics &amp; procedural sounds only.
              </p>
            </button>

            <button
              type="button"
              disabled={!hasKeyInput}
              onClick={() => hasKeyInput && setKeyTier('paid')}
              className={`p-2.5 rounded border text-left font-mono transition-colors disabled:opacity-45 disabled:cursor-not-allowed ${
                keyTier === 'paid' && hasKeyInput
                  ? 'bg-amber-950/60 border-amber-400 text-amber-200'
                  : 'bg-zinc-900 border-zinc-700 text-zinc-400 hover:border-zinc-500'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-bold">
                <Film size={13} /> Paid GCP/GCS Key
              </div>
              <p className="text-[10px] mt-1 leading-snug opacity-85">
                Unlocks MP3 Sound System &amp; MP4-Style Graphics.
              </p>
            </button>
          </div>

          {keyTier === 'paid' && hasKeyInput && (
            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono uppercase tracking-wider text-amber-300">
                Optional Player GCS Media Bucket URL
              </label>
              <input
                type="url"
                value={gcsMediaUrl}
                onChange={(e) => setGcsMediaUrl(e.target.value)}
                placeholder="https://storage.googleapis.com/your-bucket"
                className="w-full bg-zinc-900 border border-amber-500/40 rounded px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
              />
            </div>
          )}

          <div className="flex gap-2 justify-end pt-2">
            <button
              onClick={onClose}
              className="px-3 py-1.5 text-xs font-mono rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-1.5 text-xs font-mono font-bold rounded bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5"
            >
              {saved ? (
                <>
                  <Check size={14} /> Saved!
                </>
              ) : (
                'Save & Unlock'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
