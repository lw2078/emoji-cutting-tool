import React, { useCallback } from 'react';

interface DropZoneProps {
  onFileSelect: (file: File) => void;
}

const DropZone: React.FC<DropZoneProps> = ({ onFileSelect }) => {
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      const files = e.dataTransfer.files;
      if (files && files.length > 0) {
        if (files[0].type.startsWith('image/')) {
          onFileSelect(files[0]);
        }
      }
    },
    [onFileSelect]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className="group relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50 hover:bg-slate-100 hover:border-brand-500 transition-all cursor-pointer overflow-hidden"
    >
      <input
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
      />
      <div className="flex flex-col items-center justify-center pt-5 pb-6 text-slate-500 group-hover:text-brand-600 transition-colors">
        <div className="mb-4 rounded-full bg-slate-100 p-4 group-hover:bg-brand-50 transition-colors">
            <i className="fas fa-cloud-upload-alt text-3xl"></i>
        </div>
        <p className="mb-2 text-sm font-semibold">
          <span className="font-bold">Click to upload</span> or drag and drop
        </p>
        <p className="text-xs text-slate-400">PNG, JPG, GIF up to 10MB</p>
      </div>
    </div>
  );
};

export default DropZone;