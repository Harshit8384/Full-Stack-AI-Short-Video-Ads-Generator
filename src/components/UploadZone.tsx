import { XIcon, UploadIcon } from "lucide-react"
import type { UploadZoneProps } from "../types"

const UploadZone = ({
  label,
  file,
  onClear,
  onChange,
}: UploadZoneProps) => {
  return (
    <div className="relative group">
      <div
        className={`relative h-64 rounded-2xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center bg-white/2 p-6 overflow-hidden ${
          file
            ? "border-violet-600/50 bg-violet-500/5"
            : "border-white/10 hover:border-violet-500/30 hover:bg-white/5"
        }`}
      >
        {file ? (
          <>
            {/* Preview Image */}
            <img
              src={URL.createObjectURL(file)}
              alt="preview"
              className="absolute inset-0 w-full h-full object-cover rounded-2xl transition-all duration-300 group-hover:blur-sm group-hover:brightness-50"
            />

            {/* Center Delete Button */}
            <button
              type="button"
              onClick={onClear}
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-red-500/30 transition-colors">
                <XIcon className="w-6 h-6 text-white" />
              </div>
            </button>

            {/* File Name Bottom */}
            <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-md p-3 rounded-lg border border-white/10">
              <p className="text-sm font-medium truncate text-white">
                {file.name}
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <UploadIcon className="w-8 h-8 text-gray-400 group-hover:text-violet-400 transition-colors" />
            </div>

            <h3 className="text-lg font-semibold mb-2 text-white">
              {label}
            </h3>

            <p className="text-sm text-gray-400 text-center max-w-[200px]">
              Drag & drop or click to upload
            </p>

            <input
              type="file"
              accept="image/*"
              onChange={onChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </>
        )}
      </div>
    </div>
  )
}

export default UploadZone
