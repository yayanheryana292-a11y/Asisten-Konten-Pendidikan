export interface ContentIdea {
  number: number;
  title: string;
  format: string;
  hook: string;
  description: string;
}

export interface ScriptSection {
  timeRange: string;
  visual: string;
  spoken: string;
}

export interface VideoScript {
  title: string;
  targetDuration: string;
  visualSetting: string;
  hook: ScriptSection;
  body: ScriptSection;
  callToAction: ScriptSection;
  fullScriptText: string;
}

export interface SocialCaption {
  headline: string;
  story: string;
  questionToEngage: string;
  fullCaption: string;
}

export interface StoryboardScene {
  sceneNumber: number;
  timeRange: string;
  sceneTitle: string;
  voLine: string;
  visualSummary: string;
  nanoBananaPrompt: string;
  chatgptPrompt: string;
  googleFlowPrompt: string;
}

export interface AiStudioVoPackage {
  voiceStyleInstruction: string;
  recommendedVoice: string;
  pacingNotes: string;
  cleanVoText: string;
  markedVoText: string;
}

export interface GeneratedContentResult {
  topic: string;
  summaryTip: string;
  ideas: ContentIdea[];
  videoScript: VideoScript;
  storyboard?: StoryboardScene[];
  aiStudioVo?: AiStudioVoPackage;
  socialCaption: SocialCaption;
  hashtags: string[];
}

export interface PresetTopic {
  title: string;
  category: string;
  description: string;
}
