'use client'

import { VideoData } from '../page'
import { FileVideo, Music, Camera, Type, Download } from 'lucide-react'
import { useState } from 'react'

type Props = {
  videoData: VideoData
}

export function VideoOutput({ videoData }: Props) {
  const [activeTab, setActiveTab] = useState<'overview' | 'scenes' | 'production'>('overview')

  const downloadJSON = () => {
    const dataStr = JSON.stringify(videoData, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr)
    const exportFileDefaultName = 'video-plan.json'

    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <FileVideo className="w-6 h-6 text-purple-600" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Video Plan</h2>
        </div>
        <button
          onClick={downloadJSON}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-700">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === 'overview'
              ? 'text-purple-600 border-b-2 border-purple-600'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('scenes')}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === 'scenes'
              ? 'text-purple-600 border-b-2 border-purple-600'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
          }`}
        >
          Scenes
        </button>
        <button
          onClick={() => setActiveTab('production')}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === 'production'
              ? 'text-purple-600 border-b-2 border-purple-600'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
          }`}
        >
          Production
        </button>
      </div>

      <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
        {activeTab === 'overview' && (
          <>
            <Section title="Optimized Idea" icon="💡">
              <p className="text-gray-700 dark:text-gray-300">{videoData.optimizedIdea}</p>
            </Section>

            <Section title="Script" icon="📝">
              <pre className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-sans">
                {videoData.script}
              </pre>
              <button
                onClick={() => copyToClipboard(videoData.script)}
                className="mt-2 text-sm text-purple-600 hover:text-purple-700"
              >
                Copy Script
              </button>
            </Section>

            <Section title="Voice-Over" icon="🎙️">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <InfoItem label="Gender" value={videoData.voiceOver.gender} />
                <InfoItem label="Speed" value={videoData.voiceOver.speed} />
                <InfoItem label="Tone" value={videoData.voiceOver.tone} />
                <InfoItem label="Emotion" value={videoData.voiceOver.emotionCues} />
              </div>
            </Section>

            <Section title="Music & Sound" icon="🎵">
              <InfoItem label="Background Music" value={videoData.musicAndSFX.backgroundMusicType} />
              <InfoItem label="Intensity Curve" value={videoData.musicAndSFX.musicIntensityCurve} />
              <div className="mt-2">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Sound Effects:
                </p>
                <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  {videoData.musicAndSFX.soundEffects.map((sfx, i) => (
                    <li key={i}>{sfx}</li>
                  ))}
                </ul>
              </div>
            </Section>
          </>
        )}

        {activeTab === 'scenes' && (
          <>
            {videoData.scenes.map((scene, index) => (
              <Section key={index} title={`Scene ${scene.sceneNumber}`} icon="🎬">
                <div className="space-y-2 text-sm">
                  <InfoItem label="Duration" value={scene.duration} />
                  <InfoItem label="Visual" value={scene.visualDescription} />
                  <InfoItem label="Camera" value={scene.cameraStyle} />
                  <InfoItem label="Lighting" value={scene.lighting} />
                  <div className="mt-2 p-2 bg-purple-50 dark:bg-purple-900/20 rounded">
                    <p className="font-medium text-purple-700 dark:text-purple-300">
                      On-Screen: {scene.onScreenText}
                    </p>
                  </div>
                </div>
              </Section>
            ))}
          </>
        )}

        {activeTab === 'production' && (
          <>
            <Section title="Visual Generation Prompts" icon="🎨">
              {videoData.visualPrompts.map((prompt, i) => (
                <div key={i} className="mb-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-800 dark:text-gray-200">
                      Scene {prompt.sceneNumber}
                    </span>
                    <span className="text-xs text-purple-600 dark:text-purple-400">
                      {prompt.toolSuggestion}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{prompt.prompt}</p>
                  <button
                    onClick={() => copyToClipboard(prompt.prompt)}
                    className="mt-2 text-xs text-purple-600 hover:text-purple-700"
                  >
                    Copy Prompt
                  </button>
                </div>
              ))}
            </Section>

            <Section title="Captions" icon="💬">
              <div className="grid grid-cols-2 gap-2">
                {videoData.captions.map((caption, i) => (
                  <div
                    key={i}
                    className="p-2 bg-gray-50 dark:bg-gray-700/50 rounded text-sm text-center font-medium"
                  >
                    {caption}
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Assembly Steps" icon="⚙️">
              <ol className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                {videoData.assemblySteps.map((step, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-xs font-bold">
                      {i + 1}
                    </span>
                    <span>{step.replace(/^\d+\.\s*/, '')}</span>
                  </li>
                ))}
              </ol>
            </Section>
          </>
        )}
      </div>
    </div>
  )
}

function Section({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
        <span>{icon}</span>
        {title}
      </h3>
      {children}
    </div>
  )
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{label}</p>
      <p className="text-sm text-gray-700 dark:text-gray-300">{value}</p>
    </div>
  )
}
