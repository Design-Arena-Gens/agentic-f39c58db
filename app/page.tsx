'use client'

import { useState } from 'react'
import { VideoGenerator } from './components/VideoGenerator'
import { VideoOutput } from './components/VideoOutput'
import { Sparkles } from 'lucide-react'

export type VideoData = {
  optimizedIdea: string
  script: string
  scenes: Scene[]
  voiceOver: VoiceOver
  musicAndSFX: MusicAndSFX
  visualPrompts: VisualPrompt[]
  captions: string[]
  assemblySteps: string[]
}

export type Scene = {
  sceneNumber: number
  duration: string
  visualDescription: string
  cameraStyle: string
  lighting: string
  onScreenText: string
}

export type VoiceOver = {
  gender: string
  tone: string
  speed: string
  emotionCues: string
}

export type MusicAndSFX = {
  backgroundMusicType: string
  musicIntensityCurve: string
  soundEffects: string[]
}

export type VisualPrompt = {
  sceneNumber: number
  prompt: string
  toolSuggestion: string
}

export default function Home() {
  const [videoData, setVideoData] = useState<VideoData | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-purple-600" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              AI Short Video Creator
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Transform your ideas into professional short videos in seconds
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          <VideoGenerator
            onGenerate={setVideoData}
            isGenerating={isGenerating}
            setIsGenerating={setIsGenerating}
          />
          {videoData && <VideoOutput videoData={videoData} />}
        </div>
      </div>
    </main>
  )
}
