
import { useEffect, useState } from "react"
// 👇 DOUBLE CHECK THIS PATH:
// If your assets file is at "src/assets/assets.ts", keep this.
// If your assets file is at "src/assets.ts", change to "../assets"
import { dummyGenerations } from "../assets/assets" 
import { Loader2Icon } from "lucide-react"
import ProjectCard from "../components/ProjectCard"
import type { Projects } from "../types"

const Community = () => {
  const [projects, setProjects] = useState<Projects[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // We remove the setTimeout to fix the stuck loading issue.
    // We also add a check to make sure data exists.
    console.log("Community Page Mounted. Data:", dummyGenerations);

    if (dummyGenerations && dummyGenerations.length > 0) {
      setProjects(dummyGenerations as unknown as Projects[]);
    } else {
      console.error("⚠️ dummyGenerations data is missing or empty!");
    }
    
    // Always turn off loading, even if data is missing
    setLoading(false);
  }, [])

  // 1. Loading State
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <Loader2Icon className="w-8 h-8 animate-spin text-indigo-500"/>
      </div>
    )
  }

  // 2. Main Community Feed
  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 pt-28">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-3xl md:text-4xl font-semibold mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent inline-block">
            Community
          </h1>
          <p className="text-gray-400">See what others have created with UGC.ai</p>
        </header>

        {/* 3. Empty State Check */}
        {projects.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
             <p>No projects found. Check your assets file.</p>
          </div>
        ) : (
          /* Masonry Grid */
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                gen={project}
                setGenerations={setProjects}
                forCommunity={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Community