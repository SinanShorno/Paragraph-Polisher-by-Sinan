
import { GoogleGenAI, Type } from "@google/genai";
import { ParagraphType, AnalysisResult, FeedbackItem, SummaryAndKeywords } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToGenerativePart = (base64: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64,
      mimeType,
    },
  };
};

export const analyzeStyleAndContent = async (imagesBase64: string[]): Promise<AnalysisResult> => {
  const imageParts = imagesBase64.map(img => fileToGenerativePart(img.split(',')[1], img.split(';')[0].split(':')[1]));

  const prompt = `
    Analyze the writing style, tone, sentence structure, vocabulary, and common grammatical patterns from the provided images of a handwritten paragraph.
    Also, transcribe the full text from the image(s).
    Provide the analysis and the transcription in a JSON format.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: { parts: [...imageParts, { text: prompt }] },
    config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                styleAnalysis: {
                    type: Type.STRING,
                    description: "A detailed analysis of the user's writing style, tone, sentence complexity, and vocabulary."
                },
                transcribedText: {
                    type: Type.STRING,
                    description: "The complete and accurate transcription of the text from the images."
                }
            },
            required: ["styleAnalysis", "transcribedText"]
        }
    }
  });
  
  const jsonString = response.text;
  return JSON.parse(jsonString) as AnalysisResult;
};

export const generateImprovedParagraph = async (styleAnalysis: string, paragraphType: ParagraphType, topic: string): Promise<string> => {
  const prompt = `
    Based on the following writing style analysis: "${styleAnalysis}"

    Generate a high-quality ${paragraphType} paragraph on the topic: "${topic}".

    Follow these rules strictly:
    1. The paragraph must have a single Topic Sentence (TS) that introduces the main idea.
    2. It must have at least three Supporting Details (SDs). Each SD should be expanded into 1-3 sentences providing evidence, examples, or explanations.
    3. It must have a single Concluding Sentence (CS) that rephrases the TS and provides a sense of closure.
    4. The generated paragraph MUST adopt the user's analyzed tone, making it sound human and authentic, as if the original writer wrote it after careful preparation with improved English skills. It must not sound robotic or like generic AI output.
    5. The content can include extra information to create a high-quality, well-developed response.

    Return ONLY the generated paragraph as a single block of text.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt
  });

  return response.text;
};

export const provideFeedback = async (transcribedText: string): Promise<FeedbackItem[]> => {
  const prompt = `
    Analyze the following text, which was transcribed from a user's handwritten paragraph: "${transcribedText}"

    Identify grammatical errors, awkward phrasing, and areas for improvement in structure and clarity. For each point of feedback, provide the original sentence or phrase, a suggested correction, and a brief, helpful explanation. Focus on the most important issues.

    Format the output as a JSON array of objects.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    original: { type: Type.STRING, description: "The original sentence or phrase with an error." },
                    suggestion: { type: Type.STRING, description: "The corrected version of the sentence or phrase." },
                    explanation: { type: Type.STRING, description: "A brief explanation of the error and the correction." }
                },
                required: ["original", "suggestion", "explanation"]
            }
        }
    }
  });

  const jsonString = response.text;
  return JSON.parse(jsonString) as FeedbackItem[];
};

export const generateSummaryAndKeywords = async (paragraph: string): Promise<SummaryAndKeywords> => {
  const prompt = `
    Generate a concise one-sentence summary and a list of 5-7 important keywords for the following paragraph: "${paragraph}".
    Return the result as a JSON object.
  `;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                summary: { type: Type.STRING, description: "A one-sentence summary of the paragraph." },
                keywords: { 
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "A list of 5-7 keywords."
                }
            },
            required: ["summary", "keywords"]
        }
    }
  });

  const jsonString = response.text;
  return JSON.parse(jsonString) as SummaryAndKeywords;
};
