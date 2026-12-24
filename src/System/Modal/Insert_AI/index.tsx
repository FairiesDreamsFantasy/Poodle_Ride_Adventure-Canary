import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Cpu, Key, Save, AlertCircle, Info, Sparkles, Volume2, Film } from 'lucide-react';
import { SmartArenaPreloader } from '@/src/System/AI/External/Gemini/Smart_Arenas/Preloader';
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
  const [isSaving, setIsSaving] = useState(false);

  React.useEffect(() => {
    if (isOpen) {
      const existingKey =
        localStorage.getItem('GEMINI_API_KEY') ||
        localStorage.getItem('GEMINI_API_KEY_OVERRIDE') ||
        (window as unknown as { GEMINI_API_KEY?: string }).GEMINI_API_KEY ||
        '';
      setApiKey(existingKey);
      setKeyTier(existingKey ? getPlayerAIKeyTier() : 'free');
      setGcsMediaUrl(getPlayerPaidGcsMediaBaseUrl());
      setIsSaving(false);
    }
  }, [isOpen]);

  const handleSave = () => {
    setIsSaving(true);
    const trimmed = apiKey.trim();
    setTimeout(() => {
      if (trimmed) {
        localStorage.setItem('GEMINI_API_KEY', trimmed);
        localStorage.setItem('GEMINI_API_KEY_OVERRIDE', trimmed);
        (window as unknown as { GEMINI_API_KEY?: string }).GEMINI_API_KEY = trimmed;
        setPlayerAIKeyTier(keyTier, gcsMediaUrl);
        if (keyTier === 'free') {
          MP3SoundSystemEngine.stop();
          MP4GraphicsSystemEngine.detachVideoStream();
        }
        void SmartArenaPreloader.triggerAheadOfTimePreGeneration(1, 'insert_ai_modal');
      } else {
        localStorage.removeItem('GEMINI_API_KEY');
        localStorage.removeItem('GEMINI_API_KEY_OVERRIDE');
        delete (window as unknown as { GEMINI_API_KEY?: string }).GEMINI_API_KEY;
        setPlayerAIKeyTier('free', '');
        MP3SoundSystemEngine.stop();
        MP4GraphicsSystemEngine.detachVideoStream();
      }
      setIsSaving(false);
      onClose();
    }, 350);
  };

  const hasKeyInput = apiKey.trim().length > 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" id="ai-modal-overlay">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-lg bg-[#1a1a1a] border border-[#333] rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            id="ai-modal-container"
          >
            <div className="p-5 border-b border-[#333] flex items-center justify-between bg-[#222]" id="ai-modal-header">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <Cpu className="text-purple-400 w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white leading-none">Insert AI (Bring Your Own Key)</h2>
                  <p className="text-gray-400 text-xs mt-1">
                    Unlocks AI-Generated arenas (Castle, Garden &amp; Calibrated templates)
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                id="ai-modal-close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-5 space-y-4 overflow-y-auto" id="ai-modal-body">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-300 flex items-center gap-2">
                  <Key size={14} className="text-purple-400" />
                  Player Gemini API Key
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => {
                    const nextVal = e.target.value;
                    setApiKey(nextVal);
                    if (!nextVal.trim()) setKeyTier('free');
                  }}
                  placeholder="Paste your own API key here..."
                  className="w-full bg-[#111] border border-[#333] rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500/50 transition-colors shadow-inner"
                />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-300">
                  API Key Tier &amp; Media Pipeline
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setKeyTier('free')}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      keyTier === 'free'
                        ? 'bg-emerald-500/15 border-emerald-400 text-white'
                        : 'bg-[#141414] border-[#333] text-gray-400 hover:border-gray-500'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-bold text-xs">
                      <Sparkles size={14} className="text-emerald-400" />
                      Free Tier (Procedural)
                    </div>
                    <p className="text-[11px] text-gray-300 mt-1 leading-snug">
                      Always relies strictly on Procedural Graphics &amp; Procedural Sounds.
                    </p>
                  </button>

                  <button
                    type="button"
                    disabled={!hasKeyInput}
                    onClick={() => hasKeyInput && setKeyTier('paid')}
                    className={`p-3 rounded-xl border text-left transition-all disabled:opacity-45 disabled:cursor-not-allowed ${
                      keyTier === 'paid' && hasKeyInput
                        ? 'bg-amber-500/15 border-amber-400 text-white'
                        : 'bg-[#141414] border-[#333] text-gray-400 hover:border-gray-500'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-bold text-xs">
                      <Film size={14} className="text-amber-400" />
                      Paid API Key (GCP / GCS)
                    </div>
                    <p className="text-[11px] text-gray-300 mt-1 leading-snug">
                      Unlocks MP3 Sound System &amp; MP4-Style Graphics for player-supplied paid keys.
                    </p>
                  </button>
                </div>
              </div>

              {keyTier === 'paid' && hasKeyInput && (
                <div className="space-y-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
                  <label className="text-xs font-bold text-amber-200 flex items-center gap-2">
                    <Volume2 size={14} className="text-amber-400" />
                    Optional Player GCS Media Bucket URL (MP3 / MP4 Assets)
                  </label>
                  <input
                    type="url"
                    value={gcsMediaUrl}
                    onChange={(e) => setGcsMediaUrl(e.target.value)}
                    placeholder="https://storage.googleapis.com/your-bucket-name"
                    className="w-full bg-[#111] border border-amber-500/30 rounded-lg px-3 py-2 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-400"
                  />
                  <p className="text-[11px] text-amber-200/80 leading-relaxed">
                    Exclusively powered by your own paid GCP/GCS API key. Without a bucket URL, MP4-style cinematic shading runs locally with procedural audio fallback.
                  </p>
                </div>
              )}

              <div className="p-3.5 bg-[#222] border border-[#333] rounded-xl flex gap-3" id="ai-modal-info">
                <Info className="text-purple-400 w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    AI-Generated Arenas &amp; Ad Break Calibration
                  </h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Using your own key unlocks AI-Generated arenas with Castle, Garden, and Calibrated templates. Interstitial ads appear only once every {AI_GENERATED_AD_BREAK_INTERVAL_LEVELS} AI-Generated levels.
                  </p>
                </div>
              </div>

              <div className="p-3.5 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex gap-3" id="ai-modal-warning">
                <AlertCircle className="text-yellow-400 w-5 h-5 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-yellow-200/80 leading-relaxed">
                  Your API key stays locally in your browser so you always use your own key. The free tier remains strictly procedural for graphics and sounds.
                </p>
              </div>
            </div>

            <div className="p-5 bg-[#222] border-t border-[#333] flex gap-3" id="ai-modal-footer">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2 bg-transparent border border-[#444] text-gray-300 font-bold rounded-xl hover:bg-white/5 transition-colors"
                id="ai-modal-cancel"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex-1 px-4 py-2 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-purple-900/20"
                id="ai-modal-save"
              >
                {isSaving ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Save size={18} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
