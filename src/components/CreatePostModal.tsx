import React, { useState } from 'react';
import { X, MapPin, Image, Sparkles, AlertCircle, Camera } from 'lucide-react';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitPost: (data: { imageUrl: string; caption: string; location: string }) => void;
}

// Gorgeous stock images with Indonesian theme presets!
const PRESET_IMAGES = [
  {
    name: '☕️ Cafe & Code',
    url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
    location: 'Dago Coffee, Bandung'
  },
  {
    name: '🏖️ Pantai Sunset',
    url: 'https://images.unsplash.com/photo-1544085311-11a028465b03?w=800&auto=format&fit=crop&q=80',
    location: 'Pantai Kuta, Lombok'
  },
  {
    name: '🏔️ Pendakian Gunung',
    url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&auto=format&fit=crop&q=80',
    location: 'Gunung Bromo, Jawa Timur'
  },
  {
    name: '🍜 Bakso & Food',
    url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80',
    location: 'Warung Kuliner Legendaris'
  },
  {
    name: '✨ Gedung Estetik',
    url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&auto=format&fit=crop&q=80',
    location: 'SCBD, Jakarta'
  }
];

export default function CreatePostModal({
  isOpen,
  onClose,
  onSubmitPost,
}: CreatePostModalProps) {
  const [imageUrl, setImageUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [mode, setMode] = useState<'presets' | 'url'>('presets');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSelectPreset = (preset: { url: string; location: string }) => {
    setImageUrl(preset.url);
    if (!location) setLocation(preset.location);
    setError('');
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    // Simulate drag-drop by selecting a random preset of the list or getting files if uploaded
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      // Just simulate with one of our presets to ensure clean working visual layout without server upload issues
      const randPreset = PRESET_IMAGES[Math.floor(Math.random() * PRESET_IMAGES.length)];
      setImageUrl(randPreset.url);
      if (!location) setLocation(randPreset.location);
      setError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl.trim()) {
      setError('Harap masukkan alamat gambar atau pilih dari galeri preset kami!');
      return;
    }
    if (!caption.trim()) {
      setError('Berikan caption singkat atau cerita menarik untuk kiriman Anda!');
      return;
    }

    onSubmitPost({
      imageUrl: imageUrl.trim(),
      caption: caption.trim(),
      location: location.trim(),
    });

    // Reset Form
    setImageUrl('');
    setCaption('');
    setLocation('');
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-[#262626]/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 font-sans" id="create-post-backdrop">
      {/* Background close click */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative bg-white w-full max-w-xl rounded-xl shadow-lg overflow-hidden z-15 border border-gray-200 flex flex-col md:flex-row max-h-[90vh] md:max-h-[580px] text-[#262626]">
        
        {/* Header mobile title */}
        <div className="md:hidden flex items-center justify-between px-5 py-4 border-b border-gray-200 bg-white">
          <h3 className="font-bold text-[#262626] text-base">Buat Kiriman Baru</h3>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-50 transition-colors cursor-pointer">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Left Half: Image Upload / Preset Selector */}
        <div className="w-full md:w-1/2 bg-gray-50 border-r border-gray-200 p-5 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex gap-2 mb-4 bg-gray-200/50 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setMode('presets')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  mode === 'presets' ? 'bg-white text-[#262626] shadow-xs' : 'text-gray-400 hover:text-[#262626]'
                }`}
              >
                Galeri Preset
              </button>
              <button
                type="button"
                onClick={() => setMode('url')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  mode === 'url' ? 'bg-white text-[#262626] shadow-xs' : 'text-gray-400 hover:text-[#262626]'
                }`}
              >
                Alamat URL
              </button>
            </div>

            {mode === 'presets' ? (
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                  <Camera className="w-3.5 h-3.5 text-gray-400" /> Pilih Foto Siap Pakai
                </p>
                <div className="grid grid-cols-1 gap-2 border-none">
                  {PRESET_IMAGES.map((preset) => {
                    const isSelected = imageUrl === preset.url;
                    return (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => handleSelectPreset(preset)}
                        className={`group flex items-center gap-3 p-2 rounded-xl text-left border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-gray-50 border-[#262626]'
                            : 'bg-white border-gray-200 hover:bg-gray-50'
                        }`}
                        id={`create-preset-${preset.name}`}
                      >
                        <img
                          src={preset.url}
                          alt={preset.name}
                          className="w-9 h-9 object-cover rounded-lg"
                        />
                        <div>
                          <p className={`text-xs font-bold ${isSelected ? 'text-[#262626]' : 'text-gray-700'}`}>
                            {preset.name}
                          </p>
                          <p className="text-[10px] text-gray-400 font-medium truncate max-w-[150px]">
                            {preset.location}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Masukkan Alamat Tautan Gambar</p>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={imageUrl}
                  onChange={(e) => {
                    setImageUrl(e.target.value);
                    setError('');
                  }}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs text-[#262626] focus:border-[#262626] outline-none"
                />

                {/* Simulated Drag & Drop area */}
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${
                    dragActive
                      ? 'border-[#262626] bg-gray-50/50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Image className="w-7 h-7 text-gray-300 mx-auto mb-2" />
                  <p className="text-xs font-bold text-gray-500 mb-0.5">Atau drag foto kesini</p>
                  <p className="text-[10px] text-gray-400">Meniru unggahan gambar lokal</p>
                </div>
              </div>
            )}
          </div>

          {/* Large image preview */}
          <div className="mt-4 pt-4 border-t border-gray-200/50">
            {imageUrl ? (
              <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-50 border border-gray-200 shadow-xs">
                <img
                  src={imageUrl}
                  alt="Review"
                  className="w-full h-full object-cover"
                  onError={() => setError('Tautan tidak valid! Silahkan ganti link foto Anda.')}
                />
                <button
                  type="button"
                  onClick={() => setImageUrl('')}
                  className="absolute top-1.5 right-1.5 p-1 bg-black/50 text-white rounded-full hover:bg-black/70 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="aspect-video bg-gray-50 border border-gray-200 rounded-xl flex flex-col items-center justify-center p-3">
                <Image className="w-7 h-7 text-gray-300 mb-1" />
                <p className="text-[10px] text-gray-450 font-bold">Belum ada foto yang dipilih</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Half: Form Details (Caption, Location, Submit) */}
        <form onSubmit={handleSubmit} className="w-full md:w-1/2 p-5 flex flex-col justify-between overflow-y-auto">
          {/* Desktop header titles */}
          <div className="hidden md:flex items-center justify-between pb-3 border-b border-gray-200 mb-4 font-sans text-[#262626]">
            <h3 className="font-bold text-[#262626] text-base">Buat Kiriman Baru</h3>
            <button type="button" onClick={onClose} className="p-1 rounded-full hover:bg-gray-50 transition-colors cursor-pointer" id="create-close-desktop">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-100 rounded-xl p-3 flex gap-2 items-start text-xs text-red-600">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <p className="font-medium">{error}</p>
              </div>
            )}

            {/* Caption */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Keterangan / Caption</label>
              <textarea
                placeholder="Bagikan moment seru Anda hari ini... Tambahkan tagar atau cerita!"
                value={caption}
                onChange={(e) => {
                  setCaption(e.target.value);
                  setError('');
                }}
                rows={5}
                className="w-full bg-white border border-gray-200 rounded-xl p-3 text-xs text-[#262626] focus:border-[#262626] outline-none resize-none transition-all"
              />
            </div>

            {/* Location */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Lokasi Tambahan</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Misalnya: Kuta, Bali atau Jaksel"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#262626] focus:border-[#262626] outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Submit Footer */}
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
              id="create-submit-btn"
            >
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>Unggah</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
