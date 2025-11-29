import { GoogleGenerativeAI, GenerativeModel } from "@google/generative-ai";

let model: GenerativeModel | null = null;

// Priority list of models (same as in the Streamlit app)
const priorityModels = [
  'gemini-2.5-flash',
  'models/gemini-2.5-flash',
  'gemini-1.5-flash',
  'models/gemini-1.5-flash',
  'gemini-1.5-pro',
  'models/gemini-1.5-pro'
];

export async function initializeModel(apiKey: string): Promise<GenerativeModel> {
  if (model) {
    return model;
  }

  const genai = new GoogleGenerativeAI(apiKey);
  
  // Try models in order until one works
  for (const modelName of priorityModels) {
    try {
      const testModel = genai.getGenerativeModel({ model: modelName });
      // Test if the model is accessible
      await testModel.countTokens("test");
      model = testModel;
      console.log(`Successfully connected to model: ${modelName}`);
      return model;
    } catch (error) {
      console.warn(`Failed to connect to model ${modelName}:`, error);
      continue;
    }
  }
  
  throw new Error("Could not find a working model. Please check your API key permissions.");
}

export async function analyzeImageForScam(apiKey: string, imageBase64: string): Promise<string> {
  const model = await initializeModel(apiKey);
  
  const prompt = `
    You are GrandPal, a protective AI assistant for seniors.
    Analyze this image. 
    1. VERDICT: DANGEROUS 🔴, CAUTION 🟡, or SAFE 🟢.
    2. EXPLANATION: Simple, non-technical reason why.
    3. ACTION: What exactly should they do?
  `;
  
  const image = {
    inlineData: {
      data: imageBase64,
      mimeType: "image/png"
    }
  };
  
  const result = await model.generateContent([prompt, image]);
  return result.response.text();
}

export async function simplifyJargon(apiKey: string, text: string): Promise<string> {
  const model = await initializeModel(apiKey);
  
  const prompt = `
    Translate this technical text into a fun, simple analogy (like a shop, library, or house) for a senior.
    Text: "${text}"
  `;
  
  const result = await model.generateContent(prompt);
  return result.response.text();
}

export async function generateReplyDraft(apiKey: string, recipient: string, tone: string, topic: string): Promise<string> {
  const model = await initializeModel(apiKey);
  
  const prompt = `
    Draft 3 text messages for a senior to send.
    - To: ${recipient}
    - Topic: ${topic}
    - Tone: ${tone}
    Make them sound natural.
  `;
  
  const result = await model.generateContent(prompt);
  return result.response.text();
}

export async function readMedicineLabel(apiKey: string, imageBase64: string): Promise<string> {
  const model = await initializeModel(apiKey);
  
  const prompt = `
    You are a helpful vision assistant for a senior citizen. 
    Look at this medicine container or label.
    
    Identify and summarize in LARGE, CLEAR text:
    1. 💊 Name of the medicine.
    2. 🩺 Purpose (What is it usually for? Keep it simple).
    3. 📋 Key Instructions (Dosage, with food/without food).
    4. ⚠️ Important Warnings.
    
    If you cannot read the label clearly, say "The image is too blurry, please try again."
  `;
  
  const image = {
    inlineData: {
      data: imageBase64,
      mimeType: "image/png"
    }
  };
  
  const result = await model.generateContent([prompt, image]);
  return result.response.text();
}