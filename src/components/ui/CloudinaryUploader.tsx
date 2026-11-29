import React, { useState, useRef } from 'react';
import { UploadCloud, CheckCircle2, AlertCircle, RefreshCw, Trash2 } from 'lucide-react';
import { uploadToCloudinary, CloudinaryUploadResult, getOptimizedImageUrl } from '../../services/cloudinary';

interface CloudinaryUploaderProps {
  currentImageUrl?: string;
  onUploadSuccess: (result: CloudinaryUploadResult) => void;
  onRemove?: () => void;
  folder?: string;
  label?: string;
  aspectRatio?: string;
}

export const CloudinaryUploader: React.FC<CloudinaryUploaderProps> = ({
  currentImageUrl = '',
  onUploadSuccess,
  onRemove,
  folder = 'zk_rehab_media',
  label = 'Upload Image to Cloudinary',
  aspectRatio = 'aspect-[16/9]',
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [previewUrl, setPreviewUrl] = useState<string>(currentImageUrl);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (PNG, JPG, WEBP).');
      return;
    }

    setErrorMsg(null);
    setIsUploading(true);
    setProgress(0);

    const tempPreview = URL.createObjectURL(file);
    setPreviewUrl(tempPreview);

    try {
      const result = await uploadToCloudinary(file, folder, (percent) => {
        setProgress(percent);
      });
      setPreviewUrl(result.imageUrl);
      onUploadSuccess(result);
    } catch (err: any) {
      console.error('Cloudinary upload error:', err);
      setErrorMsg(err.message || 'Image upload failed. Click retry to try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const handleRemove = () => {
    setPreviewUrl('');
    setProgress(0);
    setErrorMsg(null);
    if (onRemove) onRemove();
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-3">
      {label && (
        <label className="block text-xs font-extrabold uppercase text-text-secondary tracking-wider flex items-center justify-between">
          <span>{label}</span>
          <span className="text-[10px] text-brand-primary font-bold lowercase">cdn powered by cloudinary</span>
        </label>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
      />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative w-full ${aspectRatio} rounded-2xl border-2 border-dashed transition-all overflow-hidden flex flex-col items-center justify-center p-4 text-center cursor-pointer ${
          isDragging
            ? 'border-brand-primary bg-brand-soft scale-[1.01]'
            : errorMsg
            ? 'border-red-400 bg-red-50 dark:bg-red-500/10'
            : previewUrl
            ? 'border-brand-primary/35 bg-bg-secondary'
            : 'border-border-subtle bg-bg-secondary hover:border-brand-primary hover:bg-brand-soft/40'
        }`}
        onClick={() => !isUploading && fileInputRef.current?.click()}
      >
        {previewUrl && !isUploading ? (
          <div className="relative w-full h-full group">
            <img
              src={getOptimizedImageUrl(previewUrl, { width: 800 })}
              alt="Uploaded Preview"
              className="w-full h-full object-cover rounded-xl"
            />

            <div className="absolute inset-0 bg-slate-900/65 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-sm">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                className="px-4 py-2 rounded-xl bg-brand-primary text-text-inverse font-extrabold text-xs hover:bg-brand-primary-hover transition-all flex items-center gap-1.5 shadow-lg cursor-pointer"
              >
                <RefreshCw size={14} /> Replace Image
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove();
                }}
                className="px-4 py-2 rounded-xl bg-red-600 text-white font-extrabold text-xs hover:bg-red-700 transition-all flex items-center gap-1.5 shadow-lg cursor-pointer"
              >
                <Trash2 size={14} /> Remove
              </button>
            </div>

            <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-bg-surface/95 border border-border-subtle text-brand-primary text-[10px] font-black uppercase flex items-center gap-1 shadow-xs">
              <CheckCircle2 size={12} className="text-brand-primary" /> Cloudinary Verified
            </div>
          </div>
        ) : isUploading ? (
          <div className="space-y-4 w-full max-w-xs mx-auto p-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-soft text-brand-primary flex items-center justify-center mx-auto animate-pulse">
              <UploadCloud size={24} />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span className="text-text-primary">Uploading to Cloudinary...</span>
                <span className="text-brand-primary">{progress}%</span>
              </div>

              <div className="w-full h-2 rounded-full bg-bg-surface overflow-hidden border border-border-subtle">
                <div
                  className="h-full bg-brand-primary rounded-full transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3 pointer-events-none">
            <div className="w-12 h-12 rounded-2xl bg-brand-soft border border-brand-primary/25 text-brand-primary flex items-center justify-center mx-auto">
              <UploadCloud size={24} />
            </div>
            <div>
              <p className="text-xs font-extrabold text-text-primary">
                Drag & Drop Image Here or <span className="text-brand-primary underline">Browse</span>
              </p>
              <p className="text-[10px] text-text-secondary mt-1">Supports PNG, JPG, WEBP up to 10MB</p>
            </div>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-300 text-xs font-semibold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle size={16} className="shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-3 py-1 rounded-lg bg-red-600 text-white font-bold text-[10px] uppercase hover:bg-red-700 cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}
    </div>
  );
};
