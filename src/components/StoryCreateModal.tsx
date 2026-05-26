import React, { useState } from 'react';
import { X, Sparkles, AlertCircle, Palette, Image } from 'lucide-react';
import { GRADIENTS } from '../mockData';

interface StoryCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitStory: (data: {
    mediaType: 'image' | 'text';
    backgroundColor?: string;
    textContent?: string;
    mediaUrl?: string;
  }) => void;
}

const PRESET_STORY_IMAGES = [
  { name: '✨ Gunung Estetik', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&auto=format&fit=crop&q=80' },
  { name: '🍳 Morning Coffee', url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80' },
  { name: '🏝️ Bali Trip', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80' },
  { name: '🍕 Best Pizza', url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80' },
];

export default function StoryCreateModal({
  isOpen,
  onClose,
  onSubmitStory,
}: StoryCreateModalProps) {
  const [type, setType] = useState<'text' | 'image'>('text');
  const [textContent, setTextContent] = useState('');
  const [gradientIndex, setGradientIndex] = useState(0);
  
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handlePresetImageSelect = (url: string) => {
    setImageUrl(url);
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (type === 'text') {
      if (!textContent.trim()) {
        setError('Harap masukkan beberapa kata seru untuk Cerita teks Anda!');
        return;
      }
      onSubmitStory({
        mediaType: 'text',
        backgroundColor: GRADIENTS[gradientIndex],
        textContent: textContent.trim(),
      });
    } else {
      if (!imageUrl.trim()) {
        setError('Harap lampirkan tautan foto atau pilih salah satu preset estetik!');
        return;
      }
      onSubmitStory({
        mediaType: 'image',
        mediaUrl: imageUrl.trim(),
        backgroundColor: 'linear-gradient(to right, #1a1a1a, #000000)'
      });
    }

    // Reset fields
    setTextContent('');
    setImageUrl('');
    setGradientIndex(0);
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-[#262626]/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 font-sans" id="create-story-backdrop">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative bg-white w-full max-w-2xl rounded-xl shadow-lg overflow-hidden z-15 border border-gray-200 flex flex-col md:flex-row max-h-[90vh] md:max-h-[580px] text-[#262626]">
        {/* Left Side: Story Mobile-styled live preview (Real interactive display) */}
        <div className="w-full md:w-1/2 bg-gray-900 p-5 flex flex-col items-center justify-center border-r border-gray-800">
          <p className="text-[10px] font-bold text-white/40 tracking-wider uppercase mb-3 font-sans">Pratinjau Cerita (Preview)</p>
          
          <div className="relative w-[190px] aspect-[9/16] rounded-xl overflow-hidden shadow-sm bg-gray-950 border-4 border-gray-800 flex items-center justify-center">
            {type === 'text' ? (
              <div
                className="w-full h-full flex items-center justify-center p-4 text-center transition-all duration-300"
                style={{ background: GRADIENTS[gradientIndex] }}
              >
                <p className="text-white text-[13px] font-extrabold tracking-tight break-words max-w-[150px]">
                  {textContent ? textContent : 'Tulis kata-kata seru Anda di samping... 💬'}
                </p>
              </div>
            ) : (
              <div className="w-full h-full bg-neutral-950 relative flex items-center justify-center">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt="Story preview"
                    className="w-full h-full object-cover"
                    onError={() => setError('Gambar tidak terdeteksi! Gunakan link foto valid.')}
                  />
                ) : (
                  <div className="text-center p-3">
                    <Image className="w-8 h-8 text-neutral-600 mx-auto mb-1.5" />
                    <p className="text-neutral-500 font-bold text-[9px]">Pilih atau masukkan link foto</p>
                  </div>
                )}
              </div>
            )}

            {/* Simulated overlays */}
            <div className="absolute top-2.5 left-2.5 flex items-center gap-1">
              <div className="w-4 h-4 bg-white/40 rounded-full" />
              <div className="w-12 h-1.5 bg-white/40 rounded" />
            </div>
          </div>
        </div>

        {/* Right Side: Tab Options, Presets, Form */}
        <form onSubmit={handleSubmit} className="w-full md:w-1/2 p-5 flex flex-col justify-between overflow-y-auto bg-white">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-gray-200 mb-4">
              <h3 className="font-bold text-[#262626] text-base">Buat Cerita Baru</h3>
              <button type="button" onClick={onClose} className="p-1 rounded-full hover:bg-gray-50 cursor-pointer transition-colors" id="story-create-close">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-100 rounded-xl p-3 mb-4 flex gap-2 text-xs text-red-600">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <p className="font-semibold">{error}</p>
              </div>
            )}

            {/* Media Type Switcher */}
            <div className="flex bg-gray-200/50 p-1 rounded-xl mb-4.5">
              <button
                type="button"
                onClick={() => {
                  setType('text');
                  setError('');
                }}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  type === 'text' ? 'bg-white text-[#262626] shadow-xs' : 'text-gray-400'
                }`}
              >
                Cerita Teks
              </button>
              <button
                type="button"
                onClick={() => {
                  setType('image');
                  setError('');
                }}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  type === 'image' ? 'bg-white text-[#262626] shadow-xs' : 'text-gray-400'
                }`}
              >
                Cerita Foto
              </button>
            </div>

            {type === 'text' ? (
              <div className="space-y-4">
                {/* Content text */}
                <div className="space-y-1.5 font-sans">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Teks Cerita</label>
                  <textarea
                    placeholder="Masukkan pesan atau isi cerita harian Anda..."
                    value={textContent}
                    onChange={(e) => {
                      setTextContent(e.target.value);
                      setError('');
                    }}
                    maxLength={100}
                    rows={4}
                    className="w-full bg-white border border-gray-200 rounded-xl p-3 text-xs text-[#262626] focus:border-[#262626] outline-none resize-none transition-all"
                  />
                  <div className="flex justify-between text-[9px] font-bold text-gray-400">
                    <span>Maksimal 100 karakter</span>
                    <span>{textContent.length}/100</span>
                  </div>
                </div>

                {/* Color Gradients Presets */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block flex items-center gap-1">
                    <Palette className="w-3.5 h-3.5 text-gray-400" /> Pilih Latar Belakang
                  </label>
                  <div className="flex gap-2 flex-wrap">
                    {GRADIENTS.map((g, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setGradientIndex(idx)}
                        className={`w-6.5 h-6.5 rounded-full border-2 transition-transform cursor-pointer ${
                          gradientIndex === idx ? 'border-[#262626] scale-105 shadow-xs' : 'border-transparent hover:scale-105'
                        }`}
                        style={{ background: g }}
                        id={`story-gradient-${idx}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Custom URL */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Tautan URL Foto</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/photo-..."
                    value={imageUrl}
                    onChange={(e) => {
                      setImageUrl(e.target.value);
                      setError('');
                    }}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4.5 py-2.5 text-xs text-[#262626] focus:border-[#262626] outline-none transition-all"
                  />
                </div>

                {/* Preset collections */}
                <div className="space-y-1.5 font-sans">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Pilih dari Galeri Populer</label>
                  <div className="grid grid-cols-2 gap-2 border-none">
                    {PRESET_STORY_IMAGES.map((preset) => (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => handlePresetImageSelect(preset.url)}
                        className={`group flex items-center gap-2 p-1.5 rounded-xl border text-left transition-all cursor-pointer ${
                          imageUrl === preset.url
                            ? 'bg-gray-50 border-[#262626]'
                            : 'bg-white border-gray-200 hover:bg-gray-50'
                        }`}
                        id={`story-preset-${preset.name}`}
                      >
                        <img src={preset.url} alt={preset.name} className="w-8 h-8 object-cover rounded-md" />
                        <span className="text-[10px] font-bold text-gray-700 truncate">{preset.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 pt-4 border-t border-gray-200 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 text-xs font-bold text-gray-500 hover:bg-gray-50 rounded-xl transition-all cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 py-2 text-xs font-bold bg-[#262626] text-white rounded-xl shadow-xs hover:opacity-90 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              id="story-submit-btn"
            >
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>Terbitkan Cerita</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
