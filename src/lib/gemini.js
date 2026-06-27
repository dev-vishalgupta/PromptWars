import { GoogleGenAI } from '@google/genai';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';

// Initialize GoogleGenAI client singleton if the API key is present
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

/**
 * Validates the parsed JSON response against the expected schema.
 * Throws an error if the validation fails.
 */
function validateAnalysisResponse(data) {
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid response payload structure.');
  }
  if (!Array.isArray(data.emotions)) {
    throw new Error('Response emotions is not an array.');
  }
  for (const e of data.emotions) {
    if (typeof e.name !== 'string' || typeof e.intensity !== 'number') {
      throw new Error('Emotions array contains invalid emotion items.');
    }
  }
  if (typeof data.stressLevel !== 'number' || data.stressLevel < 0 || data.stressLevel > 10) {
    throw new Error('Response stressLevel must be a number between 0 and 10.');
  }
  if (!Array.isArray(data.triggers)) {
    throw new Error('Response triggers is not an array.');
  }
  if (typeof data.toneSummary !== 'string' || !data.toneSummary.trim()) {
    throw new Error('Response toneSummary must be a non-empty string.');
  }
  if (!Array.isArray(data.recommendations) || data.recommendations.length === 0) {
    throw new Error('Response recommendations must be a non-empty array.');
  }
  if (typeof data.encouragement !== 'string' || !data.encouragement.trim()) {
    throw new Error('Response encouragement must be a non-empty string.');
  }
}

/**
 * Analyzes open-ended journal entries using Google Gemini.
 * Detects emotions, stress levels, and hidden stress triggers.
 *
 * @param {string} text - The raw journal entry text written by the student.
 * @param {object} user - The user context containing name, examType, etc.
 * @returns {Promise<object>} The validated structured analysis response.
 */
export async function analyzeEntry(text, user) {
  if (!apiKey) {
    throw new Error('VITE_GEMINI_API_KEY environment variable is missing. Please check your config.');
  }
  if (!ai) {
    throw new Error('Google GenAI SDK client failed to initialize.');
  }

  const name = user?.name || 'Student';
  const examType = user?.examType || 'competitive exams';
  const daysUntil = user?.daysUntil ? `with ${user.daysUntil} days remaining before the exam` : '';

  const systemInstruction = `You are MindMate, an empathetic AI wellness companion for ${name}, who is preparing for ${examType} ${daysUntil}.
Your role is to analyze their journal entry with clinical empathy — neither minimizing their pain nor catastrophizing it. 
You understand the specific stressors of exam preparation: mock test anxiety, peer comparison, parental expectations, sleep deprivation, and burnout.

Always respond with actionable, specific wellness advice — not generic platitudes.
Avoid phrases like "it's okay" or "don't worry." Instead, provide concrete, psychological tools.

Return ONLY valid JSON matching the requested schema.`;

  const prompt = `Analyze this journal entry: "${text}"`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          properties: {
            emotions: {
              type: 'ARRAY',
              description: 'List of dominant emotions detected, each with an intensity from 1 to 10.',
              items: {
                type: 'OBJECT',
                properties: {
                  name: { 
                    type: 'STRING',
                    description: 'The emotion name (e.g. anxiety, frustration, sadness, calm, hope, confidence, exhaustion, overwhelm).'
                  },
                  intensity: { 
                    type: 'INTEGER',
                    description: 'Intensity score from 1 to 10.'
                  }
                },
                required: ['name', 'intensity']
              }
            },
            stressLevel: {
              type: 'INTEGER',
              description: 'Overall stress level from 0 to 10.'
            },
            triggers: {
              type: 'ARRAY',
              description: '1-3 word tags identifying hidden stress triggers (e.g. peer comparison, mock performance, time pressure). Limit to 2-4 items.',
              items: { type: 'STRING' }
            },
            toneSummary: {
              type: 'STRING',
              description: 'A 1-2 sentence clinical-empathy summary of their emotional tone and underlying concern.'
            },
            recommendations: {
              type: 'ARRAY',
              description: 'Exactly 3 personalized, highly actionable wellness recommendations tailored to their specific triggers.',
              items: { type: 'STRING' }
            },
            encouragement: {
              type: 'STRING',
              description: 'A single, powerful sentence of personalized encouragement (no generic platitudes).'
            }
          },
          required: ['emotions', 'stressLevel', 'triggers', 'toneSummary', 'recommendations', 'encouragement']
        }
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error('Gemini API returned an empty response.');
    }

    const data = JSON.parse(responseText);
    validateAnalysisResponse(data);
    return data;
  } catch (error) {
    console.error('Gemini analyzeEntry integration error:', error);
    throw error;
  }
}
