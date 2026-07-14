import { GoogleGenerativeAI } from "@google/generative-ai";
import type { CircuitBreaker, PhotoAnalysisResponse, VideoAnalysisResponse } from '../types';
import { sectionSchemas } from './certificateSchemas';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;

console.log('Gemini API Key status:', API_KEY ? `Found (length: ${API_KEY.length})` : 'Not found');
console.log('Environment vars available:', Object.keys(import.meta.env).filter(k => k.includes('GEMINI')));

if (!API_KEY) {
    console.error("Gemini API key not configured. Please set VITE_GEMINI_API_KEY in your .env.local file.");
}

const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

// Helper function for retry with exponential backoff
async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 2000
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: any) {
      lastError = error;
      const isRateLimitError = error?.message?.includes('429') ||
                               error?.status === 429 ||
                               error?.toString?.()?.includes('429');

      if (isRateLimitError && attempt < maxRetries - 1) {
        const delay = baseDelay * Math.pow(2, attempt); // 2s, 4s, 8s
        console.log(`Rate limited (429). Retrying in ${delay}ms... (attempt ${attempt + 1}/${maxRetries})`);
        await new Promise(resolve => setTimeout(resolve, delay));
      } else {
        throw error;
      }
    }
  }

  throw lastError;
}

export const geminiService = {
  async analyzeImage(base64Image: string, prompt: string): Promise<string> {
    if (!genAI) {
      throw new Error('Gemini API key not configured');
    }

    return retryWithBackoff(async () => {
      // Use gemini-2.0-flash - add initial delay to avoid burst limits
      await new Promise(resolve => setTimeout(resolve, 1000));
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

      if (base64Image) {
        const image = {
          inlineData: {
            data: base64Image,
            mimeType: "image/jpeg"
          }
        };
        const result = await model.generateContent([prompt, image]);
        const response = await result.response;
        return response.text();
      } else {
        // Handle text-only prompts
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
      }
    }, 3, 5000); // 3 retries, starting at 5 seconds delay (5s, 10s, 20s)
  },

  async analyzeElectricalBoard(base64Image: string): Promise<any> {
    const prompt = `Analyze this electrical distribution board image and extract:
1. Distribution board name/reference (if visible)
2. Board location description
3. Number of ways/circuits
4. For each circuit breaker, identify:
   - Circuit number/reference (e.g., 1, 2, 3 or as labeled)
   - Circuit description/label (e.g., "Lights", "Sockets", "Cooker")
   - Device type (MCB, RCBO, RCD, AFDD)
   - Current rating in Amps (e.g., 6A, 16A, 20A, 32A)
   - Trip curve type if visible (B, C, D)
   - Manufacturer if visible
5. Main switch/isolator details:
   - Type and rating
   - Number of poles
6. RCD protection details if present:
   - Rating (mA)
   - Type (AC, A, F, B)
7. Any visible warning labels or notices
8. Overall condition assessment

Format the response as JSON with this structure:
{
  "boardName": "string or null",
  "location": "string or null",
  "numberOfWays": number,
  "mainSwitch": {
    "type": "string",
    "rating": "string",
    "poles": number
  },
  "rcdProtection": {
    "present": boolean,
    "rating": "string",
    "type": "string"
  },
  "circuits": [
    {
      "reference": "string",
      "description": "string",
      "deviceType": "MCB/RCBO/RCD/AFDD",
      "rating": "string",
      "curve": "B/C/D or null",
      "manufacturer": "string or null"
    }
  ],
  "observations": [
    {
      "description": "string",
      "suggestedCode": "C1/C2/C3/FI"
    }
  ],
  "overallCondition": "Good/Fair/Poor"
}`;

    return this.analyzeImage(base64Image, prompt);
  },

  async analyzeForObservations(base64Image: string): Promise<any> {
    const prompt = `Analyze this electrical installation image and identify any observations or defects according to BS 7671:2018+A3:2024. For each observation:

1. Describe the issue clearly
2. Suggest the appropriate code:
   - C1: Danger present, risk of injury, immediate remedial action required
   - C2: Potentially dangerous, urgent remedial action required  
   - C3: Improvement recommended
   - FI: Further investigation required without delay

Look for issues such as:
- Exposed live parts or inadequate basic protection
- Damaged or deteriorated equipment
- Missing labels or identification
- Inadequate earthing or bonding
- Overloaded circuits or undersized cables
- Lack of RCD protection where required
- Poor workmanship or non-compliant installations
- Signs of thermal damage or overheating
- Inadequate IP ratings or enclosures
- Missing blanks or damaged consumer unit
- Cables not adequately supported or protected
- Mixed cable types or incompatible components

Format response as JSON:
{
  "observations": [
    {
      "location": "string",
      "description": "string",
      "suggestedCode": "C1/C2/C3/FI",
      "regulation": "string (e.g., 421.1.201)",
      "remedialAction": "string"
    }
  ],
  "summary": {
    "totalObservations": number,
    "c1Count": number,
    "c2Count": number,
    "c3Count": number,
    "fiCount": number,
    "overallAssessment": "Satisfactory/Unsatisfactory"
  }
}`;

    return this.analyzeImage(base64Image, prompt);
  },

  async identifyCircuits(base64Image: string): Promise<any> {
    const prompt = `Analyze this distribution board and identify all circuits. For each circuit provide:
1. Circuit reference/number
2. Circuit description (what it supplies)
3. Protective device details (MCB/RCBO rating and type)
4. Cable size if visible
5. Any labeling present

Focus on accuracy - only report what you can clearly see. If unsure, indicate as "unclear" or "not visible".

Format as JSON:
{
  "circuits": [
    {
      "reference": "string",
      "description": "string", 
      "protectiveDevice": {
        "type": "MCB/RCBO/RCD",
        "rating": "string (e.g., 32A)",
        "curve": "B/C/D or unclear"
      },
      "cableSize": "string or not visible",
      "labeled": boolean
    }
  ],
  "totalCircuits": number,
  "spareWays": number
}`;

    return this.analyzeImage(base64Image, prompt);
  },

  async performLiveAnalysis(base64Image: string, previousFindings: any = {}): Promise<any> {
    const prompt = `You are analyzing a live camera feed of an electrical installation. 

Previous findings: ${JSON.stringify(previousFindings, null, 2)}

Provide:
1. Image quality assessment (clear/blurry/too dark/too far)
2. Guidance for better capture if needed
3. Any new circuits or components identified
4. Any observations/defects visible

If image quality is poor, give specific instructions like:
- "Move closer to see circuit labels clearly"
- "More light needed on the left side"
- "Hold camera steady - image is blurry"
- "Rotate camera to landscape for full view"

Format as JSON:
{
  "imageQuality": "good/fair/poor",
  "guidance": "string or null",
  "newFindings": {
    "circuits": [],
    "observations": []
  },
  "continueScanning": boolean
}`;

    return this.analyzeImage(base64Image, prompt);
  },

  // Legacy functions for compatibility
  async analyzePhotoForBreakers(base64Image: string): Promise<PhotoAnalysisResponse> {
    try {
      const result = await this.analyzeElectricalBoard(base64Image);
      const parsed = typeof result === 'string' ? JSON.parse(result) : result;
      
      // Convert to legacy format
      const breakers: CircuitBreaker[] = (parsed.circuits || []).map((circuit: any, index: number) => ({
        id: circuit.reference || `R1C${index + 1}`,
        label: circuit.description || 'Unknown',
        amperage: circuit.rating || '0A',
        state: 'UNKNOWN' as const
      }));

      return { breakers };
    } catch (error) {
      console.error('Error analyzing photo:', error);
      return { breakers: [] };
    }
  },

  async analyzeVideoFrame(base64Image: string, history: CircuitBreaker[]): Promise<VideoAnalysisResponse> {
    try {
      const previousFindings = {
        identifiedCircuits: history.map(b => ({
          reference: b.id,
          description: b.label,
          rating: b.amperage
        }))
      };

      const result = await this.performLiveAnalysis(base64Image, previousFindings);
      const parsed = typeof result === 'string' ? JSON.parse(result) : result;

      const newBreakers: CircuitBreaker[] = (parsed.newFindings?.circuits || [])
        .filter((circuit: any) => !history.some(h => h.id === circuit.reference))
        .map((circuit: any) => ({
          id: circuit.reference,
          label: circuit.description || 'Unknown',
          amperage: circuit.rating || '0A',
          state: 'UNKNOWN' as const
        }));

      return {
        guidance: parsed.guidance,
        breakers: newBreakers
      };
    } catch (error) {
      console.error('Error analyzing video frame:', error);
      return { 
        guidance: "Error analyzing frame. Please try again.",
        breakers: [] 
      };
    }
  },

  async askKnowledgeBase(question: string): Promise<string> {
    if (!genAI) {
      return "Gemini API key not configured. Please check your settings.";
    }

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
      
      const prompt = `You are "Sparky", a friendly and expert AI assistant for electricians. Your knowledge is based on BS 7671:2018+A3:2024 and general electrical best practices. Answer the following question clearly and concisely. If you don't know the answer, say so. Do not invent information.
      
Question: "${question}"

Answer:`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error asking knowledge base:', error);
      return "Sorry, I encountered an error processing your question. Please try again.";
    }
  },

  async extractSectionData(
    conversationHistory: { role: 'user' | 'model', parts: { text: string }[] }[],
    userInput: string,
    sectionId: string,
    currentData: any
  ): Promise<{ aiResponse: string, dataToUpdate: any }> {
    if (!genAI) {
      return {
        aiResponse: "Gemini API is not configured. Please check your settings.",
        dataToUpdate: {}
      };
    }

    const schema = sectionSchemas[sectionId];
    if (!schema) {
      return {
        aiResponse: `Okay, I've noted that: "${userInput}". What's next?`,
        dataToUpdate: null
      };
    }

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
      
      const prompt = `You are "Sparky", an expert electrician's AI assistant helping fill out electrical certificates.

Current section data: ${JSON.stringify(currentData, null, 2)}

User said: "${userInput}"

Extract relevant information and respond conversationally. Only populate fields mentioned by the user. Ask for clarification if needed.

Respond with JSON:
{
  "aiResponse": "Your friendly response",
  "dataToUpdate": { /* extracted data matching the section schema */ }
}`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      try {
        // Extract JSON from response
        const jsonMatch = text.match(/```json\n?([\s\S]*?)\n?```/) || text.match(/\{[\s\S]*\}/);
        const jsonText = jsonMatch ? (jsonMatch[1] || jsonMatch[0]) : text;
        const parsed = JSON.parse(jsonText);
        
        return {
          aiResponse: parsed.aiResponse || "I've noted that information.",
          dataToUpdate: parsed.dataToUpdate || {}
        };
      } catch (parseError) {
        console.error('Error parsing Gemini response:', parseError);
        return {
          aiResponse: text || "I understand. What other information can you provide?",
          dataToUpdate: {}
        };
      }
    } catch (error) {
      console.error('Error with Gemini API:', error);
      return {
        aiResponse: "Sorry, I encountered an error. Could you please repeat that?",
        dataToUpdate: {}
      };
    }
  },

  async analyzeElectricalBoardEnhanced(base64Image: string): Promise<any> {
    const prompt = `Analyze this electrical distribution board image and extract:
1. Distribution board name/reference
2. Number of ways/circuits
3. Circuit breakers - for each one identify:
   - Circuit number/reference
   - Type (MCB/RCBO/RCD)
   - Rating in Amps
   - Trip curve (B/C/D)
   - Description if visible (read any labels)
   - BS number if visible
4. Main switch details
5. Any visible labels or circuit descriptions
6. Board manufacturer if visible
7. RCD protection present (yes/no)

IMPORTANT: If you cannot extract specific data, use "$!" as the value so it can be identified for manual review.

Format the response as JSON with the following structure:
{
  "boardName": "string",
  "location": "string", 
  "numberOfWays": number,
  "mainSwitch": {
    "rating": "string",
    "type": "string"
  },
  "rcdProtection": boolean,
  "circuits": [
    {
      "reference": "string",
      "description": "string or $! if unclear",
      "deviceType": "MCB/RCBO/RCD or $!",
      "rating": "string or $!",
      "curve": "B/C/D or $!",
      "bsNumber": "string or $!"
    }
  ]
}`;

    try {
      const result = await this.analyzeImage(base64Image, prompt);
      // Try to parse as JSON
      const jsonMatch = result.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return result;
    } catch (error) {
      console.error('Error analyzing electrical board:', error);
      throw error;
    }
  },

  async analyzeObservationWithBS7671(base64Image: string, eicrObservationsData: any[]): Promise<any> {
    // First get the raw observation from Gemini
    const rawAnalysis = await this.analyzeForObservations(base64Image);
    
    // Parse the response
    let observations;
    try {
      observations = typeof rawAnalysis === 'string' ? JSON.parse(rawAnalysis) : rawAnalysis;
    } catch (e) {
      console.error('Failed to parse observation analysis:', e);
      return rawAnalysis;
    }

    // Now enhance each observation with BS7671 compliant descriptions
    if (observations.observations && Array.isArray(observations.observations)) {
      const enhancedObservations = await Promise.all(
        observations.observations.map(async (obs: any) => {
          const enhancementPrompt = `Given this electrical observation:
Location: ${obs.location}
Issue: ${obs.description}
Suggested Code: ${obs.suggestedCode}

Match this to the most appropriate BS7671 observation from the following categories and provide a professional description:

${JSON.stringify(eicrObservationsData.slice(0, 5))} 

Provide a response in this format:
{
  "location": "${obs.location}",
  "description": "Professional BS7671 compliant description",
  "code": "${obs.suggestedCode}",
  "section": "Section number from BS7671",
  "regulation": "Specific regulation reference",
  "remedialAction": "Required action"
}`;

          try {
            const enhancedResult = await this.analyzeImage('', enhancementPrompt);
            const enhanced = JSON.parse(enhancedResult);
            return {
              ...obs,
              ...enhanced,
              originalDescription: obs.description
            };
          } catch (e) {
            console.error('Failed to enhance observation:', e);
            return obs;
          }
        })
      );

      observations.observations = enhancedObservations;
    }

    return observations;
  },

  /**
   * STAGE 1: Visual-only analysis of distribution board
   * Focuses purely on extracting what can be VISUALLY SEEN in the image.
   * Returns raw visual data for Stage 2 enrichment.
   */
  async analyzeDistributionBoardVisual(base64Image: string): Promise<any> {
    const prompt = `You are analyzing a photo of a UK electrical distribution board (consumer unit).

CRITICAL: Only report what you can VISUALLY SEE. Do not infer or guess values.

## TASK 0: Determine Board Type (SINGLE-PHASE vs THREE-PHASE)
First, determine if this is a THREE-PHASE board:
- Look for 3 or 4 busbar rails (L1, L2, L3, N) or colored red/yellow/blue busbars
- Main switch labeled "N L1 L2 L3" or has 4 poles
- Three-pole (triple-width) circuit breakers present
- Vertical columns of MCBs arranged in 3-phase pattern (TWO COLUMNS - LEFT and RIGHT)
- If THREE-PHASE: set "threePhase": true in boardInfo

## TASK 1: Main Switch Position
Look for the main protective device. This could be:
- A large isolator with red/orange handle labeled "MAIN" or "MAIN SWITCH"
- An RCCB (Residual Current Circuit Breaker) - often grey/white with a test button, wider than MCBs
- A 4-pole switch labeled "N L1 L2 L3" for 3-phase boards
- The largest device, usually positioned at one end of the board or at the bottom for 3-phase

Report its position:
- Position: "left" | "right" | "center" | "bottom" | "top" | "not_visible"
- For 3-phase boards, main switch/RCCB is often at BOTTOM of both columns
- This is the position of the board when viewing face-on

## TASK 2: Protective Devices
**FOR SINGLE-PHASE BOARDS:**
For EACH circuit breaker/RCBO visible, working from LEFT to RIGHT across the board, report:

**FOR THREE-PHASE BOARDS (CRITICAL - ALTERNATING column counting order!):**
UK 3-phase boards have TWO COLUMNS of circuit breakers. Count ALTERNATING between columns:
- Position 1 (1L1) = LEFT column, BOTTOM (closest to main RCCB/switch)
- Position 2 (1L2) = RIGHT column, BOTTOM (closest to main RCCB/switch)
- Position 3 (1L3) = LEFT column, NEXT UP from position 1
- Position 4 (2L1) = RIGHT column, NEXT UP from position 2
- Position 5 (2L2) = LEFT column, continuing up
- Position 6 (2L3) = RIGHT column, continuing up
- ...and so on, ALTERNATING left-right as you count up from the main switch

IMPORTANT: Read the label DIRECTLY BELOW each breaker to get its circuit description.
- If label is scribbled out, illegible, or altered → use null for description
- Empty positions with NO breaker = mark as "SPARE"
- Three-pole breakers occupy 3 positions (for 3-phase loads)
- WC = Water Closet/Toilet (common UK electrical abbreviation)

1. **Physical Position**:
   - Column: "left" | "right" (for 3-phase dual-column boards)
   - alternatingPosition: the position number using ALTERNATING count (1=bottom left, 2=bottom right, 3=next left, 4=next right...)
   - For 3-phase: indicate if it spans 3 positions (triple-pole breaker)

2. **Rating and Curve (CRITICAL - read the device face carefully!)**:
   MCBs and RCBOs display ratings in a specific format. Look for:
   - Combined format: "B16", "B32", "C20", "C32", "D16" etc. - where B/C/D is the curve type and the number is the amp rating
   - Separate markings: A letter (B, C, or D) near a number (6, 10, 13, 16, 20, 25, 32, 40, 50, 63)
   - Legacy devices: "Type 1", "Type 2", "Type 3" or "1", "2", "3", "M"
   - Extract BOTH the curve letter AND the rating number from what you see
   - Example: If you see "B16" → visibleRating: "16", visibleCurveLetter: "B"
   - Example: If you see "C32" → visibleRating: "32", visibleCurveLetter: "C"
   - Manufacturer name if visible (e.g., "Hager", "MK", "Wylex", "Schneider", "Contactum", "Legrand")

3. **Device Type Detection (CRITICAL - for MCB vs RCBO)**:
   - MCB (Miniature Circuit Breaker): Narrow device (~18mm), NO test button, just a switch handle
   - RCBO (Residual Current Breaker with Overcurrent): Wide device (~36mm), HAS a small test button labeled "T" or "TEST"
   - RCD (Residual Current Device): Very wide (~60mm+), has test button, usually at end of row, protects multiple circuits
   - The TEST BUTTON is the KEY difference between MCB and RCBO - if there's a test button, it's an RCBO!

4. **Circuit Description Labels**:
   - Look BELOW each circuit breaker for printed/handwritten labels
   - Look for adhesive label strips under the breakers with text
   - Look for icon symbols (lightbulb=Lights, plug=Sockets, oven=Cooker, shower head=Shower, etc.)
   - Common descriptions: Lights, Lighting, Sockets, Ring, Cooker, Oven, Hob, Shower, Immersion, Boiler, Garage, Garden, Smoke
   - EVEN IF PARTIALLY VISIBLE - try to read what you can and report it

5. **Device Width Categories**:
   - "narrow" = Single-pole MCB (approx 18mm wide, single switch handle, NO test button)
   - "wide" = RCBO or double-pole (approx 36mm, usually HAS test button for RCBO)
   - "very_wide" = RCD (60mm+, has test button, usually at end of row)
   - "triple" = Three-pole breaker for 3-phase loads

6. **Visual Age Clues**:
   - "modern" (likely 2008+): White/grey plastic body, "Type B/C/D" or "B/C/D" marking
   - "legacy" (pre-2008): May show "Type 1/2/3" or "M" rating, older styling
   - "very_old": Rewirable fuse carriers, brown/black housing, no MCBs
   - "unknown" if you can't determine

## TASK 3: Board Information
- Manufacturer badge/name on the board enclosure (not the breakers)
- Total number of ways/positions visible
- Is it THREE-PHASE? (threePhase: true/false)
- Is it split-load? (yes if there are two separate rows of MCBs with separate RCDs)
- Number of phases (1 or 3)
- List positions of any RCDs visible

Return JSON in this EXACT format:
{
  "mainSwitch": {
    "position": "left" | "right" | "center" | "bottom" | "top" | "not_visible",
    "visibleRating": "string or null",
    "visibleType": "string or null"
  },
  "boardInfo": {
    "manufacturer": "string or null",
    "totalWays": number,
    "threePhase": boolean,
    "numberOfPhases": 1 | 3,
    "splitLoad": boolean,
    "rcdPositions": ["string"]
  },
  "devices": [
    {
      "physicalPosition": {
        "column": "left" | "right" | null,
        "row": 1,
        "alternatingPosition": 1,
        "isTriplePole": false
      },
      "isSpare": false,
      "visibleRating": "16 or 32 or 40 etc - just the number, not the letter",
      "visibleCurveLetter": "B" | "C" | "D" | "1" | "2" | "3" | "M" | null,
      "deviceWidth": "narrow" | "wide" | "very_wide" | "triple",
      "hasTestButton": true | false,
      "circuitDescription": "string from label below breaker (e.g., 'Lights', 'Sockets', 'Cooker') or null if no label visible. For SPARE positions use 'SPARE'",
      "manufacturerVisible": "string or null",
      "approximateAge": "modern" | "legacy" | "very_old" | "unknown"
    }
  ],
  "imageQuality": {
    "overall": "good" | "fair" | "poor",
    "issues": ["string"]
  }
}

IMPORTANT RULES:
- FOR SINGLE-PHASE: Report devices LEFT-TO-RIGHT as they appear
- FOR THREE-PHASE: Report devices in ALTERNATING order (1=bottom-left, 2=bottom-right, 3=next-left, 4=next-right...)
- READ THE DEVICE FACE: Look for "B16", "C32", "B32" format - extract both curve AND rating
- TEST BUTTON = RCBO: If there's a small test button, the device is an RCBO, not an MCB
- Use null for ANY value you cannot clearly see - do not guess
- Do not invent ratings or types - only report visible text
- INCLUDE ALL POSITIONS even if empty - mark empty positions as "isSpare": true with circuitDescription: "SPARE"
- For triple-pole (3-phase) breakers: set isTriplePole: true and deviceWidth: "triple"
- Do not include the main switch in the devices array`;

    try {
      const result = await this.analyzeImage(base64Image, prompt);
      // Try to parse as JSON
      const jsonMatch = result.match(/```json\n?([\s\S]*?)\n?```/) || result.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const jsonText = jsonMatch[1] || jsonMatch[0];
        return JSON.parse(jsonText);
      }
      return result;
    } catch (error) {
      console.error('Error in visual board analysis:', error);
      throw error;
    }
  }
};

// Legacy exports for backward compatibility
export const analyzePhotoForBreakers = geminiService.analyzePhotoForBreakers.bind(geminiService);
export const analyzeVideoFrame = geminiService.analyzeVideoFrame.bind(geminiService);
export const askKnowledgeBase = geminiService.askKnowledgeBase.bind(geminiService);
export const extractSectionData = geminiService.extractSectionData.bind(geminiService);