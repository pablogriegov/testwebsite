import { GoogleGenAI } from "@google/genai";

// Safe access to environment variable
const getApiKey = () => {
  try {
    return process.env.API_KEY;
  } catch (e) {
    return undefined;
  }
};

export const generateListingDescription = async (base64Image: string, style: 'luxury' | 'modern' | 'cozy'): Promise<string> => {
  const apiKey = getApiKey();

  // If no API key is present, return a realistic mock response to prevent app breakage
  if (!apiKey || apiKey === 'undefined' || apiKey === '') {
    console.log("Demo Mode: No API Key provided. Returning mock description.");
    // Simulate network delay for realism
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockDescriptions = {
      luxury: "Experience the epitome of refined living in this breathtaking residence. Bathed in natural light, the expansive open floor plan seamlessly blends indoor and outdoor living, perfect for entertaining. High-end finishes, custom millwork, and panoramic views characterize this architectural masterpiece, offering a sanctuary of sophistication and comfort for the discerning homeowner.",
      modern: "Step into the future of design with this stunning modern estate. Clean lines, minimalist aesthetics, and state-of-the-art amenities define the space. Floor-to-ceiling windows frame the surrounding landscape, while the chef-inspired kitchen features top-of-the-line appliances and sleek surfaces. This property represents the perfect convergence of form and function.",
      cozy: "Welcome home to this charming retreat. Warm textures and inviting spaces create an atmosphere of comfort and relaxation. The spacious living area, anchored by a beautiful fireplace, is the perfect spot to unwind. With its thoughtful layout and nurturing ambiance, this property offers a peaceful escape from the everyday hustle."
    };
    
    return mockDescriptions[style];
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `You are an expert real estate copywriter. Look at this image and write a compelling, high-end real estate listing description paragraph focusing on the features visible.
    
    Style: ${style}
    Target Audience: High-net-worth individuals.
    Tone: Professional, evocative, and sophisticated.
    Length: Approximately 100 words.
    
    Do not include markdown formatting like **bold** or *italics*. Just plain text.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg', // Assuming JPEG for simplicity from canvas/input
              data: base64Image
            }
          },
          {
            text: prompt
          }
        ]
      }
    });

    return response.text || "Could not generate description. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback if the API call itself fails
    return "This property features stunning architectural details and premium finishes throughout. The open floor plan maximizes natural light, creating an inviting atmosphere perfect for both relaxing and entertaining. (System note: AI service is currently unavailable, please try again later.)";
  }
};