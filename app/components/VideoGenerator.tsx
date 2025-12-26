'use client'

import { useState } from 'react'
import { VideoData } from '../page'
import { Video, Sparkles } from 'lucide-react'

type Props = {
  onGenerate: (data: VideoData) => void
  isGenerating: boolean
  setIsGenerating: (value: boolean) => void
}

export function VideoGenerator({ onGenerate, isGenerating, setIsGenerating }: Props) {
  const [idea, setIdea] = useState('')
  const [language, setLanguage] = useState('English')
  const [tone, setTone] = useState('cinematic')
  const [platform, setPlatform] = useState('YouTube Shorts')
  const [audience, setAudience] = useState('general')

  const handleGenerate = async () => {
    if (!idea.trim()) return

    setIsGenerating(true)

    // Simulate AI generation (in a real app, this would call an API)
    await new Promise(resolve => setTimeout(resolve, 2000))

    const videoData = generateVideoData(idea, language, tone, platform, audience)
    onGenerate(videoData)
    setIsGenerating(false)
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
      <div className="flex items-center gap-2 mb-6">
        <Video className="w-6 h-6 text-purple-600" />
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Create Your Video</h2>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Video Idea / Topic *
          </label>
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="E.g., A motivational story about overcoming challenges"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            rows={4}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500"
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Spanish</option>
              <option>French</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Tone
            </label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500"
            >
              <option value="motivational">Motivational</option>
              <option value="cinematic">Cinematic</option>
              <option value="funny">Funny</option>
              <option value="educational">Educational</option>
              <option value="emotional">Emotional</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Platform
            </label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500"
            >
              <option>YouTube Shorts</option>
              <option>Instagram Reels</option>
              <option>TikTok</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Target Audience
            </label>
            <select
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500"
            >
              <option value="general">General</option>
              <option value="kids">Kids</option>
              <option value="youth">Youth</option>
              <option value="professionals">Professionals</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={!idea.trim() || isGenerating}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-4 px-6 rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate Video
            </>
          )}
        </button>
      </div>
    </div>
  )
}

function generateVideoData(
  idea: string,
  language: string,
  tone: string,
  platform: string,
  audience: string
): VideoData {
  // This is a mock implementation. In production, this would call an AI API.

  const optimizedIdea = `Create an engaging ${tone} short video about: "${idea}" optimized for ${platform} targeting ${audience} audience in ${language}.`

  const script = `HOOK (0-3s): Did you know this one thing could change everything?

BUILD-UP (3-20s): Most people struggle with ${idea.toLowerCase() || 'challenges'}, spending years trying to find the answer. They try everything, but nothing seems to work.

CLIMAX (20-45s): But here's what they don't tell you: the secret isn't in doing more—it's in doing things differently. When you shift your perspective and take focused action, everything transforms. It's not about working harder; it's about working smarter.

POWER ENDING (45-50s): So ask yourself: are you ready to make that change? The choice is yours. Start today.`

  const scenes = [
    {
      sceneNumber: 1,
      duration: '0-3s',
      visualDescription: 'Dramatic close-up with striking lighting, mysterious atmosphere',
      cameraStyle: 'Fast zoom in, shallow depth of field',
      lighting: 'High contrast, dramatic side lighting with dark background',
      onScreenText: 'THIS CHANGES EVERYTHING'
    },
    {
      sceneNumber: 2,
      duration: '3-10s',
      visualDescription: 'Person struggling, frustrated expression, dim environment',
      cameraStyle: 'Slow pan, medium shot',
      lighting: 'Low key, moody blue tones',
      onScreenText: 'STRUGGLING FOR YEARS'
    },
    {
      sceneNumber: 3,
      duration: '10-20s',
      visualDescription: 'Multiple failed attempts montage, clock ticking',
      cameraStyle: 'Quick cuts, dynamic movement',
      lighting: 'Cool tones, slightly desaturated',
      onScreenText: 'NOTHING WORKS?'
    },
    {
      sceneNumber: 4,
      duration: '20-30s',
      visualDescription: 'Moment of realization, light breaking through',
      cameraStyle: 'Slow motion, close-up on eyes widening',
      lighting: 'Warm golden hour glow, soft focus',
      onScreenText: 'THE SECRET'
    },
    {
      sceneNumber: 5,
      duration: '30-40s',
      visualDescription: 'Transformation sequence, person taking action with confidence',
      cameraStyle: 'Smooth tracking shot, rising angle',
      lighting: 'Bright, vibrant colors, high energy',
      onScreenText: 'SHIFT YOUR PERSPECTIVE'
    },
    {
      sceneNumber: 6,
      duration: '40-50s',
      visualDescription: 'Success achieved, person smiling, inspiring environment',
      cameraStyle: 'Wide shot pulling back to reveal success',
      lighting: 'Bright natural light, warm tones',
      onScreenText: 'START TODAY'
    }
  ]

  const voiceOver = {
    gender: 'Male',
    tone: 'Confident, inspirational, authoritative',
    speed: 'Medium with strategic pauses',
    emotionCues: 'Start mysterious, build tension, peak at revelation, end powerful and hopeful'
  }

  const musicAndSFX = {
    backgroundMusicType: 'Cinematic orchestral building to uplifting',
    musicIntensityCurve: 'Soft mysterious intro → tension build → powerful climax → hopeful ending',
    soundEffects: [
      'Whoosh for scene transitions',
      'Soft hit on key words (everything, secret, change)',
      'Clock ticking during struggle scenes',
      'Rising swell for transformation',
      'Subtle ambient sounds for atmosphere'
    ]
  }

  const visualPrompts = [
    {
      sceneNumber: 1,
      prompt: 'Cinematic close-up shot, dramatic lighting with high contrast, mysterious dark background with light rays, professional color grading, 9:16 vertical format, ultra detailed, 4K quality',
      toolSuggestion: 'Runway Gen-3 or Pika Labs'
    },
    {
      sceneNumber: 2,
      prompt: 'Medium shot of person looking frustrated and overwhelmed, dim blue-tinted environment, moody atmosphere, realistic lighting, cinematic composition, 9:16 aspect ratio, high resolution',
      toolSuggestion: 'Stock footage (Storyblocks) or Runway'
    },
    {
      sceneNumber: 3,
      prompt: 'Fast-paced montage of failed attempts, clock showing time passing, dynamic camera movements, cool desaturated color palette, cinematic style, vertical 9:16 format',
      toolSuggestion: 'Adobe Stock or Pexels with editing'
    },
    {
      sceneNumber: 4,
      prompt: 'Extreme close-up of eyes widening in slow motion, golden hour lighting breaking through, moment of realization, warm color grading, soft focus background, 9:16 vertical, cinematic',
      toolSuggestion: 'Runway ML or Stable Diffusion Video'
    },
    {
      sceneNumber: 5,
      prompt: 'Smooth tracking shot following confident person taking decisive action, bright vibrant colors, high energy atmosphere, professional cinematography, 1080x1920 resolution, modern aesthetic',
      toolSuggestion: 'Stock footage (Artgrid) or Pika Labs'
    },
    {
      sceneNumber: 6,
      prompt: 'Wide cinematic shot pulling back to reveal success, person in inspiring environment with natural bright lighting, warm color palette, professional composition, 9:16 vertical format, 4K',
      toolSuggestion: 'Stock footage or Runway Gen-3'
    }
  ]

  const captions = [
    'Did you know this one thing',
    'could CHANGE everything?',
    'Most people STRUGGLE',
    'trying to find the answer',
    'But here\'s the SECRET',
    'It\'s not about doing MORE',
    'It\'s about doing things DIFFERENTLY',
    'SHIFT your perspective',
    'Everything TRANSFORMS',
    'Are you READY?',
    'START TODAY'
  ]

  const assemblySteps = [
    '1. Import all generated visual assets into video editor (DaVinci Resolve, Premiere Pro, or CapCut)',
    '2. Arrange scenes in timeline according to duration (total 45-50 seconds)',
    '3. Import and sync voice-over audio with visuals',
    '4. Add background music layer (reduce volume to -20dB to not overpower voice)',
    '5. Insert sound effects at specified moments',
    '6. Add captions using bold font (Montserrat or Bebas Neue), white text with black stroke, center-aligned',
    '7. Highlight important words in yellow or by scaling up slightly',
    '8. Apply smooth cross-dissolve transitions between scenes (0.3-0.5 seconds)',
    '9. Add subtle zoom/ken burns effect for static images',
    '10. Color grade for consistency and mood',
    '11. Export settings: 1080x1920 (9:16), H.264, 30fps, High bitrate, MP4 format',
    '12. Review and ensure captions sync perfectly with voice-over',
    '13. Final check for audio levels and visual flow'
  ]

  return {
    optimizedIdea,
    script,
    scenes,
    voiceOver,
    musicAndSFX,
    visualPrompts,
    captions,
    assemblySteps
  }
}
