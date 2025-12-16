import { GoogleGenAI } from "@google/genai";
import { GeneratedCard, Language } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateCardContent = async (
  language: Language,
  traits: string[]
): Promise<GeneratedCard> => {
  
  // 1. Generate the Text Message AND Song Recommendation
  const textPrompt = `
    You are a Gen Z creative copywriter and music curator.
    Based on these personality traits: ${traits.join(', ')}.
    
    1. Write a SHORT Christmas card message (max 2 sentences, max 140 chars).
       Language: ${language === 'FR' ? 'French (use informal "tu")' : 'English'}.
       Tone: Ironic, warm, slightly absurd but wholesome. "Vibe coding" style.
       No hashtags. No emojis.

    2. Suggest ONE specific Christmas (or winter vibe) song that perfectly matches these traits.
       It can be a classic, a pop hit, or something alternative.
    
    RETURN ONLY A JSON OBJECT. NO MARKDOWN.
    Format:
    {
      "message": "The text message here",
      "songTitle": "Song Title",
      "songArtist": "Artist Name"
    }
  `;

  const textPromise = ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: textPrompt,
    config: {
        responseMimeType: 'application/json'
    }
  }).then(res => {
      const text = res.text?.trim();
      if (!text) throw new Error("No text generated");
      try {
          return JSON.parse(text);
      } catch (e) {
          console.error("JSON parse error", e);
          return {
              message: language === 'FR' ? "Joyeux Noël, je suppose." : "Merry Christmas, I guess.",
              songTitle: "All I Want for Christmas Is You",
              songArtist: "Mariah Carey"
          };
      }
  });

  // 2. Generate the Illustration
  const imagePrompt = `
    Create a 2D flat vector illustration for a Christmas Card.
    Style: GEN Z CARTOON, RETRO 90s ANIMATION STYLE. 
    Bold thick black outlines, flat vibrant colors. 
    NOT realistic. NOT 3D. NOT detailed painting.
    Visual elements must strictly represent these specific traits: ${traits.join(', ')}.
    The composition should be simple, iconic and funny.
    Vertical aspect ratio (4:5).
    No text inside the image.
  `;

  const imagePromise = ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: imagePrompt }
      ]
    }
  }).then(res => {
     const parts = res.candidates?.[0]?.content?.parts;
     if (parts) {
         for (const part of parts) {
             if (part.inlineData && part.inlineData.data) {
                 return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
             }
         }
     }
     return 'https://picsum.photos/1024/1024'; 
  });

  const [textResult, imageUrl] = await Promise.all([textPromise, imagePromise]);

  const songUrl = `https://open.spotify.com/search/${encodeURIComponent(textResult.songTitle + " " + textResult.songArtist)}`;

  return {
    message: textResult.message,
    song: {
        title: textResult.songTitle,
        artist: textResult.songArtist,
        url: songUrl
    },
    imageUrl
  };
};