import { X, UploadCloud } from "lucide-react";
import type { UploadZoneProps } from "../types";

const UploadZone = ({ label, file, onClear, onChange }: UploadZoneProps) => {
  return (
    <div className="relative group">
      <div
        className={`relative h-64 rounded-2xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center bg-white/5 p-6 ${
          file
            ? "border-violet-600/50 bg-violet-500/5"
            : "border-white/10 hover:border-violet-500/30 hover:bg-white/5"
        }`}
      >
        {file ? (
          // === STATE: File Selected ===
          <>
            {/* Image Preview */}
            <img
              src={URL.createObjectURL(file)}
              alt="preview"
              className="absolute inset-0 h-full w-full rounded-xl object-cover opacity-60"
            />

            {/* Clear Button (Top Right) */}
            <div className="absolute right-4 top-4 z-20">
              <button
                onClick={onClear}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-red-500"
              >
                <X size={18} />
              </button>
            </div>
            
            {/* File name overlay has been removed from here */}
          </>
        ) : (
          // === STATE: Empty / Upload ===
          <>
            {/* Icon Wrapper */}
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/5 transition-transform duration-300 group-hover:scale-110">
              <UploadCloud
                className="h-8 w-8 text-gray-400 transition-colors group-hover:text-violet-400"
              />
            </div>

            {/* Label & Instructions */}
            <h3 className="text-white font-semibold">{label}</h3>
            <p className="mt-2 text-sm text-gray-400">
              Drag & drop or click to upload
            </p>

            {/* Hidden Input */}
            <input
              type="file"
              accept="image/*"
              onChange={onChange}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </>
        )}
      </div>
    </div>
  );
};

export default UploadZone;