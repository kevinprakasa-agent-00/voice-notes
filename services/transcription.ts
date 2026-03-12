// Transcription service using OpenAI Whisper API
// In production, replace the mock with actual API calls

const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';

export interface TranscriptionResult {
  text: string;
  confidence: number;
}

export class TranscriptionService {
  private apiKey: string;

  constructor(apiKey: string = OPENAI_API_KEY) {
    this.apiKey = apiKey;
  }

  /**
   * Transcribe audio file using Whisper API
   * For MVP: Mock transcription (replace with actual API call)
   */
  async transcribe(audioUri: string): Promise<TranscriptionResult> {
    // MOCK MODE: Return realistic transcriptions for MVP
    // TODO: Replace with actual Whisper API integration
    
    const mockTranscriptions = [
      {
        text: "Meeting with the product team tomorrow at 2 PM to discuss the Q2 roadmap and feature prioritization.",
        confidence: 0.95,
      },
      {
        text: "Remember to buy groceries: milk, eggs, sourdough bread, avocados, and coffee beans from the local roaster.",
        confidence: 0.92,
      },
      {
        text: "Idea for the app: implement dark mode, add voice search functionality, and create a widget for quick capture.",
        confidence: 0.88,
      },
      {
        text: "Call John back about the partnership proposal. He mentioned they're interested in the enterprise tier.",
        confidence: 0.94,
      },
      {
        text: "Note to self: finish the presentation slides by Friday and send them to the design team for review.",
        confidence: 0.91,
      },
      {
        text: "Podcast episode idea: interview successful indie hackers about their journey to $10K MRR.",
        confidence: 0.89,
      },
      {
        text: "Feedback from user testing: the onboarding flow is confusing. Need to simplify the first-time experience.",
        confidence: 0.93,
      },
    ];

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const randomIndex = Math.floor(Math.random() * mockTranscriptions.length);
    return mockTranscriptions[randomIndex];
  }

  /**
   * Production-ready Whisper API integration
   * Uncomment and use this for real transcription
   */
  /*
  async transcribeWithWhisper(audioUri: string): Promise<TranscriptionResult> {
    try {
      const formData = new FormData();
      
      // Get file from URI
      const fileInfo = await FileSystem.getInfoAsync(audioUri);
      if (!fileInfo.exists) {
        throw new Error('Audio file not found');
      }

      formData.append('file', {
        uri: audioUri,
        type: 'audio/m4a',
        name: 'recording.m4a',
      } as any);
      formData.append('model', 'whisper-1');
      formData.append('language', 'en');

      const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'multipart/form-data',
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Transcription failed: ${response.statusText}`);
      }

      const data = await response.json();
      return {
        text: data.text,
        confidence: 0.95, // Whisper doesn't return confidence, using default
      };
    } catch (error) {
      console.error('Transcription error:', error);
      throw error;
    }
  }
  */

  /**
   * Generate tags from transcribed text using simple keyword matching
   * In production, use GPT-4 for better tag extraction
   */
  generateTags(text: string): string[] {
    const tags: string[] = [];
    const lowerText = text.toLowerCase();

    const tagMappings: { [key: string]: string[] } = {
      work: ['meeting', 'call', 'team', 'project', 'deadline', 'client', 'proposal', 'presentation'],
      personal: ['buy', 'groceries', 'remember', 'call', 'family', 'home', 'appointment'],
      ideas: ['idea', 'app', 'feature', 'product', 'startup', 'business', 'launch'],
      reminder: ['tomorrow', 'friday', 'monday', 'next week', 'soon', 'remind', 'don\'t forget'],
      finance: ['money', 'budget', 'revenue', 'mrr', 'expense', 'invoice', 'payment'],
      health: ['gym', 'workout', 'doctor', 'medicine', 'appointment', 'diet'],
    };

    for (const [tag, keywords] of Object.entries(tagMappings)) {
      if (keywords.some((keyword) => lowerText.includes(keyword))) {
        tags.push(tag);
      }
    }

    // Add default tag if none found
    if (tags.length === 0) {
      tags.push('note');
    }

    return [...new Set(tags)]; // Remove duplicates
  }
}

export const transcriptionService = new TranscriptionService();
