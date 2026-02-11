import type React from "react"
import type { Projects } from "../types"
import { Loader2, Trash2, Lock } from "lucide-react"


interface ProjectCardProps {
  gen: Projects
  setGenerations: React.Dispatch<React.SetStateAction<Projects[]>>
  forCommunity?: boolean
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  gen,
  setGenerations,
  forCommunity = false,
}) => {
  
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    setGenerations((prev) => prev.filter((p) => p.id !== gen.id))
  }

  return (
    <div className="mb-4 break-inside-avoid">
      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-white/20 transition group">
        
        {/* --- Media Container --- */}
        <div 
          className={`${
            gen.aspectRatio === '9:16' ? 'aspect-[9/16]' : 
            gen.aspectRatio === '1:1' ? 'aspect-square' : 'aspect-video'
          } relative overflow-hidden bg-black/20`}
        >
          {/* 1. GENERATING STATE (Overrides everything if active) */}
          {gen.isGenerating ? (
             <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#181826] z-20">
               <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-2" />
               <span className="text-xs font-medium text-gray-400">Generating...</span>
             </div>
          ) : (
             /* 2. MEDIA LOGIC (Matches your screenshot) */
             <>
                {/* Image Layer */}
                {gen.generatedImage && (
                  <img 
                    src={gen.generatedImage} 
                    alt={gen.productName} 
                    className={`absolute inset-0 w-full h-full object-cover transition duration-500 ${
                       gen.generatedVideo ? 'group-hover:opacity-0' : 'group-hover:scale-105'
                    }`}
                  />
                )}

                {/* Video Layer */}
                {gen.generatedVideo && (
                  <video 
                    src={gen.generatedVideo}
                    muted 
                    loop 
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition duration-500"
                    onMouseEnter={(e) => e.currentTarget.play()}
                    onMouseLeave={(e) => {
                      e.currentTarget.pause();
                      e.currentTarget.currentTime = 0;
                    }}
                  />
                )}

                {/* Status Badges (Top Right) */}
                <div className="absolute top-3 right-3 flex gap-2 z-10">
                  {gen.isPublished && (
                    <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-green-500/20 border border-green-500/40 backdrop-blur-sm">
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                    </div>
                  )}
                  {!gen.isPublished && !forCommunity && (
                    <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-black/40 border border-white/10 backdrop-blur-md">
                      <Lock className="w-3 h-3 text-gray-300" />
                    </div>
                  )}
                </div>
             </>
          )}
        </div>

        {/* --- Footer / Details (Only shown if NOT for community) --- */}
        {!forCommunity && !gen.isGenerating && (
          <div className="p-4 border-t border-white/5">
            <h3 className="font-semibold text-white mb-1 line-clamp-1">
              {gen.productName}
            </h3>
            <p className="text-sm text-gray-400 mb-3 line-clamp-2">
              {gen.productDescription}
            </p>

            {/* Meta Info */}
            <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
              <span className="px-2 py-1 rounded bg-white/5 border border-white/10 uppercase">
                {gen.aspectRatio}
              </span>
              <span>
                {typeof gen.createdAt === "string"
                  ? new Date(gen.createdAt).toLocaleDateString()
                  : gen.createdAt.toLocaleDateString()}
              </span>
            </div>

            {/* Delete Button */}
            <button
              onClick={handleDelete}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm text-gray-300 hover:text-red-400 bg-white/5 hover:bg-red-500/10 border border-white/10 hover:border-red-500/30 rounded-lg transition-all duration-200"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        )}

      </div>
    </div>
  )
}

export default ProjectCard