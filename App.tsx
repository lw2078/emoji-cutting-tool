import React, { useState, useEffect, useCallback } from 'react';
import DropZone from './components/DropZone';
import GridOverlay from './components/GridOverlay';
import { sliceImage, downloadZip } from './utils/imageProcessor';
import { SlicedImage } from './types';

const App: React.FC = () => {
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [rows, setRows] = useState<number>(6);
  const [cols, setCols] = useState<number>(4);
  const [slicedImages, setSlicedImages] = useState<SlicedImage[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const handleFileSelect = (file: File) => {
    const url = URL.createObjectURL(file);
    setSourceImage(url);
  };

  const handleReset = () => {
    setSourceImage(null);
    setSlicedImages([]);
  };

  const processImage = useCallback(async () => {
    if (!sourceImage) return;

    setIsProcessing(true);
    try {
      // Small delay to allow UI to show processing state
      await new Promise(r => setTimeout(r, 100));
      const result = await sliceImage(sourceImage, rows, cols);
      setSlicedImages(result);
    } catch (error) {
      console.error("Failed to slice image:", error);
      alert("Failed to process image.");
    } finally {
      setIsProcessing(false);
    }
  }, [sourceImage, rows, cols]);

  // Auto-process when configuration changes
  useEffect(() => {
    if (sourceImage) {
      const timeoutId = setTimeout(() => {
        processImage();
      }, 500); // Debounce slider changes
      return () => clearTimeout(timeoutId);
    }
  }, [sourceImage, rows, cols, processImage]);

  const handleDownloadAll = () => {
    if (slicedImages.length === 0) return;
    downloadZip(slicedImages);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white">
              <i className="fas fa-th"></i>
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-brand-400">
              Meme Slicer Pro
            </h1>
          </div>
          <div className="flex items-center gap-4">
             <a href="#" className="text-slate-500 hover:text-brand-600 transition-colors">
               <i className="fab fa-github text-xl"></i>
             </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {!sourceImage ? (
          <div className="max-w-2xl mx-auto mt-12">
             <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Split your image collection instantly</h2>
                <p className="text-slate-500 text-lg">Upload your 4x6 meme grids, sprite sheets, or photo collages and download the individual pieces in seconds.</p>
             </div>
             <DropZone onFileSelect={handleFileSelect} />
             
             {/* Features */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm border border-slate-100">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center text-xl mb-4">
                        <i className="fas fa-magic"></i>
                    </div>
                    <h3 className="font-bold text-slate-800 mb-2">Auto Slice</h3>
                    <p className="text-sm text-slate-500">Automatically divides your image into a perfect grid.</p>
                </div>
                <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm border border-slate-100">
                    <div className="w-12 h-12 bg-pink-50 text-pink-600 rounded-full flex items-center justify-center text-xl mb-4">
                        <i className="fas fa-sliders-h"></i>
                    </div>
                    <h3 className="font-bold text-slate-800 mb-2">Custom Grid</h3>
                    <p className="text-sm text-slate-500">Adjust rows and columns to fit any image format.</p>
                </div>
                <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm border border-slate-100">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center text-xl mb-4">
                        <i className="fas fa-file-archive"></i>
                    </div>
                    <h3 className="font-bold text-slate-800 mb-2">Bulk Download</h3>
                    <p className="text-sm text-slate-500">Download all pieces as a single ZIP file instantly.</p>
                </div>
             </div>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left Column: Controls & Preview */}
            <div className="w-full lg:w-1/3 flex flex-col gap-6">
              
              {/* Controls Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                 <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-lg text-slate-800">Configuration</h3>
                    <button 
                      onClick={handleReset}
                      className="text-sm text-red-500 hover:text-red-600 font-medium flex items-center gap-1"
                    >
                      <i className="fas fa-trash-alt"></i> Reset
                    </button>
                 </div>

                 <div className="space-y-6">
                    <div>
                      <div className="flex justify-between mb-2">
                        <label className="text-sm font-medium text-slate-700">Columns (Horizontal)</label>
                        <span className="text-sm font-bold text-brand-600 bg-brand-50 px-2 rounded">{cols}</span>
                      </div>
                      <input 
                        type="range" 
                        min="1" 
                        max="10" 
                        value={cols} 
                        onChange={(e) => setCols(parseInt(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <label className="text-sm font-medium text-slate-700">Rows (Vertical)</label>
                        <span className="text-sm font-bold text-brand-600 bg-brand-50 px-2 rounded">{rows}</span>
                      </div>
                      <input 
                        type="range" 
                        min="1" 
                        max="10" 
                        value={rows} 
                        onChange={(e) => setRows(parseInt(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
                      />
                    </div>
                 </div>

                 <div className="mt-8 pt-6 border-t border-slate-100">
                    <div className="flex items-center justify-between text-sm text-slate-500 mb-2">
                      <span>Total Slices:</span>
                      <span className="font-bold text-slate-900">{rows * cols} images</span>
                    </div>
                 </div>
              </div>

              {/* Source Preview with Grid Overlay */}
              <div className="bg-slate-100 rounded-2xl p-4 border border-slate-200 flex flex-col">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Source Preview</h4>
                <div className="relative w-full aspect-auto flex justify-center">
                   <GridOverlay imageSrc={sourceImage} rows={rows} cols={cols} />
                </div>
              </div>

            </div>

            {/* Right Column: Results */}
            <div className="w-full lg:w-2/3 flex flex-col gap-6">
               <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-800">
                    Results 
                    {isProcessing && <span className="ml-3 text-sm font-normal text-slate-500 animate-pulse">Processing...</span>}
                  </h3>
                  <button
                    onClick={handleDownloadAll}
                    disabled={slicedImages.length === 0 || isProcessing}
                    className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg shadow-brand-500/30 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <i className="fas fa-download"></i> Download ZIP
                  </button>
               </div>

               <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 min-h-[500px]">
                  {slicedImages.length > 0 ? (
                    <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(100px, 1fr))` }}>
                      {slicedImages.map((slice) => (
                        <div key={slice.id} className="group relative bg-slate-50 rounded-lg border border-slate-200 overflow-hidden aspect-square hover:shadow-md transition-shadow">
                           <img src={slice.url} alt={slice.name} className="w-full h-full object-cover" />
                           <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <a 
                                href={slice.url} 
                                download={slice.name}
                                className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-slate-900 hover:text-brand-600 hover:scale-110 transition-all"
                                title="Download image"
                              >
                                <i className="fas fa-arrow-down text-xs"></i>
                              </a>
                           </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400">
                       <i className="fas fa-image text-4xl mb-4 opacity-50"></i>
                       <p>Preview will appear here</p>
                    </div>
                  )}
               </div>
            </div>

          </div>
        )}
      </main>
    </div>
  );
};

export default App;