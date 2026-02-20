import type React from "react"
import type { Project } from "../types"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import {
  EllipsisIcon,
  ImageIcon,
  Loader2Icon,
  PlaySquareIcon,
  Share2Icon,
  Trash2Icon,
} from "lucide-react"
import { GhostButton, PrimaryButton } from "./Buttons"

const ProjectCard = ({
  gen,
  setGenerations,
  forCommunity = false,
}: {
  gen: Project
  setGenerations: React.Dispatch<React.SetStateAction<Project[]>>
  forCommunity?: boolean
}) => {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  // FRONTEND ONLY DELETE
  const handleDelete = (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    )
    if (!confirmDelete) return

    setGenerations((generations) =>
      generations.filter((g) => g.id !== id)
    )
  }

  // FRONTEND ONLY PUBLISH TOGGLE
  const togglePublish = (projectId: string) => {
    setGenerations((generations) =>
      generations.map((g) =>
        g.id === projectId
          ? { ...g, isPublished: !g.isPublished }
          : g
      )
    )
  }

  return (
    <div className="mb-4 break-inside-avoid">
      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-white/20 transition group">
        {/* Preview */}
        <div
          className={`${
            gen?.aspectRatio === "9:16"
              ? "aspect-[9/16]"
              : "aspect-video"
          } relative overflow-hidden`}
        >
          {gen.generatedImage && (
            <img
              src={gen.generatedImage}
              alt={gen.productName}
              className={`absolute inset-0 w-full h-full object-cover transition duration-500 ${
                gen.generatedVideo
                  ? "group-hover:opacity-0"
                  : "group-hover:scale-105"
              }`}
            />
          )}

          {gen.generatedVideo && (
            <video
              src={gen.generatedVideo}
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition duration-500"
              onMouseEnter={(e) => e.currentTarget.play()}
              onMouseLeave={(e) => e.currentTarget.pause()}
            />
          )}

          {!gen?.generatedImage && !gen?.generatedVideo && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <Loader2Icon className="size-7 animate-spin" />
            </div>
          )}

          {/* Status Badges */}
          <div className="absolute left-3 top-3 flex gap-2">
            {gen.isGenerating && (
              <span className="text-xs px-2 py-1 bg-yellow-600/30 rounded-full">
                Generating
              </span>
            )}

            {gen.isPublished && (
              <span className="text-xs px-2 py-1 bg-green-600/30 rounded-full">
                Published
              </span>
            )}
          </div>

          {/* Menu */}
          {!forCommunity && (
            <div
              onMouseEnter={() => setMenuOpen(true)}
              onMouseLeave={() => setMenuOpen(false)}
              className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition"
            >
              <EllipsisIcon className="bg-black/20 rounded-full p-1 size-7 cursor-pointer" />

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-black/60 backdrop-blur border border-white/10 rounded-lg shadow-md py-1 text-xs">
                  {gen.generatedImage && (
                    <a
                      href={gen.generatedImage}
                      download
                      className="flex gap-2 items-center px-4 py-2 hover:bg-black/30"
                    >
                      <ImageIcon size={14} />
                      Download Image
                    </a>
                  )}

                  {gen.generatedVideo && (
                    <a
                      href={gen.generatedVideo}
                      download
                      className="flex gap-2 items-center px-4 py-2 hover:bg-black/30"
                    >
                      <PlaySquareIcon size={14} />
                      Download Video
                    </a>
                  )}

                  <button
                    onClick={() => handleDelete(gen.id)}
                    className="w-full flex gap-2 items-center px-4 py-2 hover:bg-red-900/30 text-red-400"
                  >
                    <Trash2Icon size={14} />
                    Delete
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Source Images */}
          <div className="absolute right-3 bottom-3 flex">
            <img
              src={gen.uploadedImages[0]}
              alt="product"
              className="size-16 object-cover rounded-full"
            />
            <img
              src={gen.uploadedImages[1]}
              alt="model"
              className="size-16 object-cover rounded-full -ml-8"
            />
          </div>
        </div>

        {/* Details */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="font-medium text-lg mb-1">
                {gen.productName}
              </h3>
              <p className="text-sm text-gray-400">
                Created:{" "}
                {new Date(gen.createdAt).toLocaleString()}
              </p>
            </div>

            <span className="text-xs px-2 py-1 bg-white/5 rounded-full">
              Aspect: {gen.aspectRatio}
            </span>
          </div>

          {gen.productDescription && (
            <div className="mt-3 text-sm text-gray-300 bg-white/5 p-2 rounded-md">
              {gen.productDescription}
            </div>
          )}

          {gen.userPrompt && (
            <div className="mt-3 text-sm text-gray-300">
              {gen.userPrompt}
            </div>
          )}

          {!forCommunity && (
            <div className="mt-4 grid grid-cols-2 gap-3">
              <GhostButton
                className="text-xs justify-center"
                onClick={() => navigate(`/result/${gen.id}`)}
              >
                View Details
              </GhostButton>

              <PrimaryButton
                onClick={() => togglePublish(gen.id)}
                className="rounded-md"
              >
                {gen.isPublished
                  ? "Unpublish"
                  : "Publish"}
              </PrimaryButton>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
