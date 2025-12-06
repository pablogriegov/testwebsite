import React, { useState, useRef } from 'react';
import { generateListingDescription } from '../services/geminiService';
import { Upload, Sparkles, Copy, Loader2, ArrowRight } from 'lucide-react';

const AiListingGenerator: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [description, setDescription] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [style, setStyle] = useState<'luxury' | 'modern' | 'cozy'>('luxury');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage) return;

    setLoading(true);
    setDescription('');
    
    try {
      const base64Data = selectedImage.split(',')[1];
      const result = await generateListingDescription(base64Data, style);
      setDescription(result);
    } catch (err) {
      setDescription("Error: Analysis failed. System could not generate description.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(description);
  };

  return (
    <div className="bg-black py-32 relative overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        
        <div className="text-center mb-16">
            <h2 className="font-display text-4xl text-white uppercase tracking-tight font-light mb-4">Intelligent Analysis</h2>
            <p className="font-sans text-xs text-gray-500 uppercase tracking-widest">
                AI-Powered Listing Description Generator
            </p>
        </div>

        <div className="glass-panel rounded-xl overflow-hidden shadow-2xl min-h-[600px] grid grid-cols-1 lg:grid-cols-2">
            
            {/* Left Panel: Input */}
            <div className="p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col">
                
                {/* Image Upload Area */}
                <div 
                    className="flex-grow relative rounded-lg border border-dashed border-white/20 hover:border-white/50 transition-colors cursor-pointer overflow-hidden flex flex-col items-center justify-center min-h-[300px] bg-white/[0.02]"
                    onClick={() => fileInputRef.current?.click()}
                >
                    {selectedImage ? (
                        <>
                            <img src={selectedImage} alt="Input" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-white text-xs font-sans uppercase tracking-widest">Change Image</span>
                            </div>
                        </>
                    ) : (
                        <div className="text-center p-8">
                            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                                <Upload className="h-5 w-5 text-gray-400" />
                            </div>
                            <span className="font-sans text-sm text-gray-300 font-light block mb-2">Click to upload property photo</span>
                            <span className="text-[10px] text-gray-600 uppercase tracking-wide">Supports High-Res Formats</span>
                        </div>
                    )}
                    <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
                </div>

                {/* Controls */}
                <div className="mt-8">
                    <label className="font-sans text-[10px] text-gray-500 uppercase block mb-3 tracking-widest font-bold">Narrative Tone</label>
                    <div className="grid grid-cols-3 gap-3 mb-8">
                        {['luxury', 'modern', 'cozy'].map((s) => (
                            <button
                                key={s}
                                onClick={() => setStyle(s as any)}
                                className={`py-3 text-[10px] font-sans uppercase tracking-wider rounded border transition-all ${
                                    style === s 
                                        ? 'bg-white text-black border-white' 
                                        : 'border-white/10 text-gray-500 hover:text-white hover:border-white/30'
                                }`}
                            >
                                {s}
                            </button>
                        ))}
                    </div>

                    <button 
                        onClick={handleGenerate}
                        disabled={!selectedImage || loading}
                        className="w-full py-4 bg-white text-black hover:bg-gray-200 transition-colors font-medium font-sans text-xs uppercase tracking-[0.2em] rounded disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                        <span>{loading ? 'Analyzing...' : 'Generate Description'}</span>
                    </button>
                </div>
            </div>

            {/* Right Panel: Output */}
            <div className="p-8 lg:p-12 bg-black/40 flex flex-col justify-between">
                <div>
                    <div className="flex items-center space-x-2 mb-8 opacity-50">
                        <div className="w-2 h-2 rounded-full bg-white"></div>
                        <span className="text-[10px] text-white uppercase tracking-widest">Generated Output</span>
                    </div>

                    {loading ? (
                         <div className="space-y-4 animate-pulse">
                             <div className="h-2 bg-white/10 rounded w-3/4"></div>
                             <div className="h-2 bg-white/10 rounded w-full"></div>
                             <div className="h-2 bg-white/10 rounded w-5/6"></div>
                             <div className="h-2 bg-white/10 rounded w-2/3"></div>
                         </div>
                    ) : description ? (
                        <div className="animate-[fadeIn_0.5s_ease-out]">
                            <p className="font-sans text-lg md:text-xl font-light leading-relaxed text-gray-200">
                                "{description}"
                            </p>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-[300px] text-gray-700">
                             <ArrowRight className="w-8 h-8 mb-4 opacity-20" />
                             <p className="font-sans text-sm font-light">Upload an image to begin analysis.</p>
                        </div>
                    )}
                </div>

                {description && !loading && (
                    <div className="flex justify-end pt-8 border-t border-white/5">
                        <button 
                            onClick={copyToClipboard}
                            className="flex items-center space-x-2 text-xs text-white hover:text-gray-300 transition-colors uppercase tracking-widest"
                        >
                            <Copy className="w-3 h-3" />
                            <span>Copy to Clipboard</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default AiListingGenerator;