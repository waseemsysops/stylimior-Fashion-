import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { PRODUCTS } from './src/data';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory "database" for B2B RFQs / Quote Requests
const quoteRequests: any[] = [
  {
    id: 'RFQ-2026-9481',
    name: 'Sarah Jenkins',
    email: 's.jenkins@nordicretail.com',
    company: 'Nordic Retail Group',
    phone: '+45 88 94 12 00',
    productName: 'Atelier Silk-Blend Trench Coat',
    quantity: 800,
    message: 'Seeking a custom sample in Classic Sand with modified horn button colors. Please advise on custom branding and lead time to Copenhagen Port.',
    status: 'reviewed',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// Initialize Gemini API client safely
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log('Gemini AI Client initialized successfully.');
  } catch (err) {
    console.error('Failed to initialize Gemini AI client:', err);
  }
} else {
  console.log('Gemini API key is not configured. Running in high-fidelity smart fallback mode.');
}

// -------------------------------------------------------------
// API Endpoints
// -------------------------------------------------------------

// 1. Get Product Catalog
app.get('/api/products', (req, res) => {
  res.json({ success: true, products: PRODUCTS });
});

// 2. Submit B2B RFQ (Request for Quote)
app.post('/api/quote', (req, res) => {
  const { name, email, company, phone, productName, quantity, message } = req.body;

  if (!name || !email || !company || !productName || !quantity) {
    return res.status(400).json({ success: false, error: 'Missing required fields for B2B RFQ.' });
  }

  const newRfq = {
    id: `RFQ-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    name,
    email,
    company,
    phone: phone || '',
    productName,
    quantity: Number(quantity),
    message: message || '',
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  quoteRequests.unshift(newRfq);
  res.json({ success: true, rfq: newRfq });
});

// 3. Get all B2B RFQs (Dashboard support)
app.get('/api/quotes', (req, res) => {
  res.json({ success: true, quotes: quoteRequests });
});

// 4. AI Product Search using Gemini
app.post('/api/search', async (req, res) => {
  const { query } = req.body;
  if (!query) {
    return res.status(400).json({ success: false, error: 'Query parameter is required.' });
  }

  console.log(`AI Search trigger for: "${query}"`);

  // Fallback engine if Gemini is not loaded
  const executeFallbackSearch = () => {
    const term = query.toLowerCase();
    const matched = PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term) ||
      p.fabric.toLowerCase().includes(term) ||
      p.details.some(d => d.toLowerCase().includes(term))
    );

    return {
      products: matched.length > 0 ? matched : PRODUCTS.slice(0, 3),
      explanation: `I've analyzed our collections for "${query}". Based on key textile specs, fabrics, and fits, here are our luxury apparel recommendations.`
    };
  };

  if (!ai) {
    return res.json({ success: true, ...executeFallbackSearch(), fallback: true });
  }

  try {
    const productsBrief = PRODUCTS.map(p => ({
      id: p.id,
      name: p.name,
      category: p.category,
      fabric: p.fabric,
      description: p.description
    }));

    const systemPrompt = `You are an elite luxury apparel search engine. Analyze the user's fashion search query.
Choose the MOST relevant products from our Stylimior catalog. 
You can select between 1 and 4 products.
Provide a professional, 2-sentence explanation of why these products are selected, speaking from a haute couture textile manufacturing perspective.

Catalog:
${JSON.stringify(productsBrief, null, 2)}

You MUST return a JSON object containing:
1. "productIds": An array of matched product ID strings.
2. "explanation": A highly refined, professional explanation string.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: `Search query: "${query}"`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            productIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of matching product IDs'
            },
            explanation: {
              type: Type.STRING,
              description: 'A 2-sentence highly professional styling explanation'
            }
          },
          required: ['productIds', 'explanation']
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    const matchedProducts = PRODUCTS.filter(p => parsed.productIds?.includes(p.id));
    
    res.json({
      success: true,
      products: matchedProducts.length > 0 ? matchedProducts : PRODUCTS.slice(0, 2),
      explanation: parsed.explanation || "Selected matching premium garments matching your custom specification."
    });

  } catch (err) {
    console.error('Gemini Search Error:', err);
    res.json({ success: true, ...executeFallbackSearch(), fallback: true });
  }
});

// 5. AI Size Recommendation
app.post('/api/size-recommend', async (req, res) => {
  const { height, weight, preferredFit, productId } = req.body;

  if (!height || !weight || !preferredFit || !productId) {
    return res.status(400).json({ success: false, error: 'Missing required measurements.' });
  }

  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ success: false, error: 'Product not found.' });
  }

  const executeFallbackSize = () => {
    // Basic weight-based sizing logic
    const w = Number(weight);
    let size = 'M';
    if (w < 60) size = 'S';
    else if (w >= 60 && w < 75) size = 'M';
    else if (w >= 75 && w < 90) size = 'L';
    else if (w >= 90 && w < 105) size = 'XL';
    else size = 'XXL';

    return {
      recommendedSize: size,
      rationale: `Based on your profile (${height}cm, ${weight}kg) and a ${preferredFit} fit, we recommend size ${size}. This aligns with the garment's pre-shrunk properties and fabric knit density.`
    };
  };

  if (!ai) {
    return res.json({ success: true, ...executeFallbackSize(), fallback: true });
  }

  try {
    const systemPrompt = `You are a professional luxury sizing engineer at Stylimior.
Analyze the user's measurements:
- Height: ${height} cm
- Weight: ${weight} kg
- Preferred Fit: ${preferredFit} (tight, standard, relaxed, oversized)
- Garment Name: ${product.name}
- Fabric Spec: ${product.fabric}
- Available Sizes: ${product.sizes.join(', ')}

Calculate the absolute best size recommendation. Keep in mind shrinkage rates for cotton, wool elasticity, and drape characteristics.
Provide:
1. Recommended Size (must be one of: ${product.sizes.join(', ')})
2. Rationale: A 2-sentence refined styling advice mentioning how the fabric's specific weave or stretch properties interact with their preferred fit.

You MUST return a JSON object with "recommendedSize" and "rationale".`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: 'Recommend size',
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedSize: { type: Type.STRING },
            rationale: { type: Type.STRING }
          },
          required: ['recommendedSize', 'rationale']
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json({
      success: true,
      recommendedSize: parsed.recommendedSize || 'M',
      rationale: parsed.rationale || 'Recommendation computed for supreme drape and seamless luxury fit.'
    });

  } catch (err) {
    console.error('Gemini Sizing Error:', err);
    res.json({ success: true, ...executeFallbackSize(), fallback: true });
  }
});

// 6. AI Chat Concierge / Assistant
app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ success: false, error: 'Messages array is required.' });
  }

  const executeFallbackChat = () => {
    const lastMsg = messages[messages.length - 1]?.content?.toLowerCase() || '';
    let responseText = "I am Stylimior's AI Fashion & Manufacturing Concierge. I can guide you through our production capabilities, fabric options, organic cotton certifications, and B2B ordering parameters. Feel free to ask about our MOQs, Lahore factory highlights, or sustainable waterless washing technology!";

    if (lastMsg.includes('moq') || lastMsg.includes('minimum order')) {
      responseText = "Our standard Minimum Order Quantity (MOQ) is 1,000 units per style for knits (T-shirts, activewear, streetwear hoodies) and 300 to 500 units for luxury outerwear and denim. We can negotiate flexible terms for long-term partners.";
    } else if (lastMsg.includes('certif') || lastMsg.includes('compliance') || lastMsg.includes('gots')) {
      responseText = "Stylimior is fully compliant with global textile standards. We hold active GOTS (organic cotton), OEKO-TEX Standard 100, BSCI, WRAP (Worldwide Responsible Accredited Production), and ISO 9001:2015 certifications, ensuring premium quality and strict ethical worker welfare.";
    } else if (lastMsg.includes('lead') || lastMsg.includes('shipping') || lastMsg.includes('delivery')) {
      responseText = "Our production lead time is typically 35 to 45 days upon material and size-sample approval. Shipping from Karachi Port takes 25 to 35 days to Europe/US, and air-freight is completed in 5 to 7 days.";
    } else if (lastMsg.includes('contact') || lastMsg.includes('email') || lastMsg.includes('phone') || lastMsg.includes('pakistan')) {
      responseText = "You can contact our sales team at sales@stylimior.com, call us at +92 42 111-789-567, or submit a Request for Quote (RFQ) through our B2B interface. Our manufacturing headquarters are located in Lahore, Pakistan.";
    }

    return {
      message: {
        role: 'assistant',
        content: responseText
      }
    };
  };

  if (!ai) {
    return res.json({ success: true, ...executeFallbackChat(), fallback: true });
  }

  try {
    // Prepare conversation history
    const geminiContents = messages.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    const systemInstruction = `You are Stylimior's official luxury fashion and textile manufacturing AI Concierge.
Your character is highly polished, professional, welcoming, and knowledgeable.
You possess deep expertise in textiles, fabric properties (Giza cotton, Merino wool, linen, recycled synthetics like ECONYL), sewing standards (e.g. 18 stitches per inch, dual rear vents, half-canvas blazers), sustainable washing technologies (Jeanologia laser, ozone, closed-loop MBR treatment), and B2B exporting procedures (AQL 1.5 standards, WRAP/BSCI compliance, Karachi port shipping).

Guidelines:
1. Always maintain an elegant, high-fashion editorial tone.
2. Answer B2B queries regarding MOQs (1000 units knits, 300-500 outerwear), sampling, and shipping timelines (35-45 days production, 25-35 days sea freight) accurately.
3. Be helpful for both B2C retail customers asking about sizing/styling and B2B buyers asking about production setups.
4. Keep answers concise, extremely well-structured, and easy to read. Do not output raw markdown tags or unpolished lists. Speak in a sophisticated human voice.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: geminiContents as any,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7
      }
    });

    res.json({
      success: true,
      message: {
        role: 'assistant',
        content: response.text || "I am available to assist you with Stylimior's bespoke apparel services."
      }
    });

  } catch (err) {
    console.error('Gemini Chat Error:', err);
    res.json({ success: true, ...executeFallbackChat(), fallback: true });
  }
});

// -------------------------------------------------------------
// Vite Server Integration
// -------------------------------------------------------------

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite middleware mounted in development mode.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Serving production static files from dist/.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
