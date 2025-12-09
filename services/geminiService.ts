
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { NewsletterData } from "../types";

const contentProperties = {
  weekOf: { type: Type.STRING, description: "e.g., '24–30 November 2025'" },
  introText: { type: Type.STRING, description: "A brief welcoming intro line." },
  macroSnapshot: {
    type: Type.OBJECT,
    properties: {
      items: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING, description: "e.g., Policy, Startup, Tech, Funding" },
            country: { type: Type.STRING, description: "e.g., KSA, Egypt, UAE" },
            headline: { type: Type.STRING },
            description: { type: Type.STRING, description: "1-2 sentences max." },
            sourceUrl: { type: Type.STRING, description: "The URL source for this news item" }
          },
          required: ["category", "country", "headline", "description"]
        }
      },
      imageUrl: { type: Type.STRING, description: "URL of the uploaded image relevant to this section." }
    },
    required: ["items"]
  },
  fundingTracker: {
    type: Type.OBJECT,
    properties: {
      items: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            country: { type: Type.STRING },
            amount: { type: Type.STRING },
            sector: { type: Type.STRING },
            stage: { type: Type.STRING },
            investors: { type: Type.STRING },
            description: { type: Type.STRING },
            sourceUrl: { type: Type.STRING, description: "The URL source for this funding news" }
          },
          required: ["name", "country", "amount", "sector", "stage", "investors", "description"]
        }
      },
      imageUrl: { type: Type.STRING, description: "URL of the uploaded image relevant to this section." }
    },
    required: ["items"]
  },
  startupSpotlight: {
    type: Type.OBJECT,
    properties: {
      name: { type: Type.STRING },
      country: { type: Type.STRING },
      problem: { type: Type.STRING },
      solution: { type: Type.STRING },
      traction: { type: Type.STRING },
      whyChosen: { type: Type.STRING },
      takeaway: { type: Type.STRING },
      imageUrl: { type: Type.STRING, description: "URL of the uploaded image relevant to this section." },
      sourceUrl: { type: Type.STRING, description: "The URL source for this startup information" }
    },
    required: ["name", "country", "problem", "solution", "traction", "whyChosen", "takeaway"]
  },
  techTrends: {
    type: Type.OBJECT,
    properties: {
      topic: { type: Type.STRING },
      whatHappened: { type: Type.STRING },
      whyItMatters: { type: Type.STRING },
      kenkoTakeaway: { type: Type.STRING },
      imageUrl: { type: Type.STRING, description: "URL of the uploaded image relevant to this section." },
      sourceUrl: { type: Type.STRING, description: "The URL source for this tech trend" }
    },
    required: ["topic", "whatHappened", "whyItMatters", "kenkoTakeaway"]
  },
  opportunityBoard: {
    type: Type.OBJECT,
    properties: {
      items: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            type: { type: Type.STRING },
            deadline: { type: Type.STRING },
            description: { type: Type.STRING },
            sourceUrl: { type: Type.STRING, description: "The URL for this opportunity" }
          },
          required: ["name", "type", "deadline", "description"]
        }
      }
    },
    required: ["items"]
  },
  skillOfWeek: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING },
      steps: { type: Type.ARRAY, items: { type: Type.STRING } },
      whyItMatters: { type: Type.STRING },
      kenkoTip: { type: Type.STRING }
    },
    required: ["title", "steps", "whyItMatters", "kenkoTip"]
  },
  quote: {
    type: Type.OBJECT,
    properties: {
      text: { type: Type.STRING },
      author: { type: Type.STRING }
    },
    required: ["text", "author"]
  }
};

const newsletterSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    english: {
      type: Type.OBJECT,
      properties: contentProperties,
      required: Object.keys(contentProperties)
    },
    arabic: {
      type: Type.OBJECT,
      properties: contentProperties,
      required: Object.keys(contentProperties)
    }
  },
  required: ["english", "arabic"]
};

const SYSTEM_INSTRUCTION = `
You are the KenKo AI Editor, specialized in creating the "KenKo Weekly Report" for MENA Innovation.
Your Brand Voice: Confident, clear, motivational, startup-focused, and practical. No corporate jargon.

You must generate TWO versions in the single JSON response:
1. "english": Content in English.
2. "arabic": Content in professional Modern Standard Arabic (MSA).

CRITICAL - URL Extraction (MANDATORY):
The user will provide links/URLs in the context. You MUST:
- Extract and assign the source URL to the 'sourceUrl' field for EVERY content item
- Match each news item, funding round, startup, opportunity to its original source URL
- If a URL is provided for content, include it in the sourceUrl field
- URLs should be valid and clickable

Image Assignment Rules (MANDATORY):
You will receive text context and a set of images with their corresponding R2 URLs.
For EVERY image provided, you MUST analyze it and assign its URL to the most appropriate section's 'imageUrl' field.
- Charts/graphs about MENA market trends → macroSnapshot.imageUrl
- Funding data, investment charts, deal flow → fundingTracker.imageUrl  
- Startup logos, product screenshots, company visuals → startupSpotlight.imageUrl
- Technology illustrations, AI/tech graphics → techTrends.imageUrl
- Copy the EXACT URL provided in [Image X URL]: format into the imageUrl field

Sections Guide:
1. Macro Snapshot: 3-5 high-value short items (each with sourceUrl).
2. Funding Tracker: Key startup funding rounds (each with sourceUrl).
3. Startup Spotlight: One rising startup deep dive (with sourceUrl).
4. Tech Trends: "Tech in 60 Seconds" (with sourceUrl).
5. Opportunity Board: 3-6 grants/hackathons (each with sourceUrl).
6. Skill of the Week: Actionable 5-step skill.
7. Quote: Inspiring entrepreneurship quote.
`;

export interface ImageInput {
  inlineData: {
    data: string;
    mimeType: string;
  };
  url: string;
}

export const generateNewsletter = async (context: string, images: ImageInput[] = []): Promise<NewsletterData> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key not found");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const textPrompt = context.trim().length > 0 
    ? `Generate a bilingual KenKo newsletter based on these notes/links: \n${context}`
    : `Generate a sample bilingual KenKo newsletter for the current week focusing on recent MENA tech trends.`;

  // Construct parts: Text + Images + Mapping Instructions
  const parts: any[] = [{ text: textPrompt }];

  if (images.length > 0) {
    parts.push({ text: "\n\n=== UPLOADED IMAGES (MUST BE USED) ===\nAnalyze each image below and assign its URL to the appropriate section's imageUrl field in your JSON response.\n\n" });
    
    images.forEach((img, index) => {
      // Add the image data
      parts.push({ inlineData: img.inlineData });
      // Add the instruction linking this image to its URL
      parts.push({ text: `\n[Image ${index + 1} URL]: ${img.url}\n[Action Required]: Analyze this image and include the URL above in the matching section's imageUrl field.\n\n` });
    });
    
    parts.push({ text: "\nIMPORTANT: Ensure you have assigned URLs to the imageUrl fields in your JSON response based on the images above.\n" });
  }

  console.log('Sending to Gemini - Number of parts:', parts.length);
  console.log('Image URLs being sent:', images.map(img => img.url));

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: {
      role: 'user',
      parts: parts
    },
    config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: newsletterSchema
    }
  });

  if (!response.text) {
    throw new Error("No response from AI");
  }

  console.log('Raw Gemini response:', response.text.substring(0, 500));

  try {
    const parsed = JSON.parse(response.text) as NewsletterData;
    console.log('Parsed newsletter - checking imageUrls:');
    console.log('- macroSnapshot:', parsed.english.macroSnapshot?.imageUrl || 'MISSING');
    console.log('- fundingTracker:', parsed.english.fundingTracker?.imageUrl || 'MISSING');
    console.log('- startupSpotlight:', parsed.english.startupSpotlight?.imageUrl || 'MISSING');
    console.log('- techTrends:', parsed.english.techTrends?.imageUrl || 'MISSING');
    return parsed;
  } catch (e) {
    console.error("Failed to parse JSON", response.text);
    throw new Error("AI returned invalid JSON structure");
  }
};

// Deprecated image gen function kept for compatibility if needed, but unused in text-only mode
export const generateImage = async (prompt: string): Promise<string | null> => {
    return null; 
};
