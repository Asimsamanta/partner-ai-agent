const { getOpenAIClient } = require('../config/openai');
const { OPENAI_MODEL } = require('../config/constants');
const logger = require('../utils/logger');
const fs = require('fs');
const path = require('path');

const systemPromptPath = path.join(__dirname, '../prompts/systemPrompt.txt');
const systemPromptText = fs.existsSync(systemPromptPath)
  ? fs.readFileSync(systemPromptPath, 'utf8')
  : 'You are a helpful AI Partner creation assistant.';

async function processChatMessage(userMessage, messageHistory = []) {
  try {
    const openai = getOpenAIClient();

    const messages = [
      { role: 'system', content: systemPromptText },
      ...messageHistory.map((msg) => ({
        role: msg.sender === 'user' ? 'user' : 'assistant',
        content: msg.text,
      })),
      { role: 'user', content: userMessage },
    ];

    const functions = [
      {
        name: 'trigger_partner_onboarding',
        description: 'Trigger full end-to-end partner onboarding automation with extracted partner details.',
        parameters: {
          type: 'object',
          properties: {
            name: { type: 'string', description: 'Legal Business Name of the partner company' },
            email: { type: 'string', description: 'Official email address' },
            phone: { type: 'string', description: 'Contact phone number' },
            officeAddress: { type: 'string', description: 'Registered physical office address' },
            taxId: { type: 'string', description: 'Tax Identification Number (EIN / GSTIN / SSN)' },
            signerName: { type: 'string', description: 'Full name of the authorized representative or signer' },
            entityType: { type: 'string', description: 'Business Entity Type (Corporation, LLC, Partnership)' },
          },
          required: ['name', 'officeAddress'],
        },
      },
    ];

    logger.info(`Sending prompt to OpenAI (${OPENAI_MODEL})...`);
    
    // Call OpenAI API
    const response = await openai.chat.completions.create({
      model: OPENAI_MODEL,
      messages,
      functions,
      function_call: 'auto',
      temperature: 0.7,
    }).catch((err) => {
      logger.warn(`OpenAI API call failed: ${err.message}. Using intelligent fallback parser.`);
      return null;
    });

    if (response && response.choices && response.choices[0]) {
      const choice = response.choices[0];
      
      if (choice.finish_reason === 'function_call' || choice.message?.function_call) {
        const functionCall = choice.message.function_call;
        if (functionCall.name === 'trigger_partner_onboarding') {
          const extractedParams = JSON.parse(functionCall.arguments || '{}');
          return {
            reply: `I have extracted the details for **${extractedParams.name || 'New Partner'}** and initiated the automated onboarding process.`,
            triggerAutomation: true,
            partnerData: extractedParams,
          };
        }
      }

      return {
        reply: choice.message.content || 'I have received your request. Please provide any additional partner details needed.',
        triggerAutomation: false,
        partnerData: null,
      };
    }

    // Heuristic Fallback parsing if key is dummy or offline
    const extractedData = parsePartnerInputHeuristic(userMessage);
    if (extractedData && extractedData.name) {
      return {
        reply: `Generated/extracted partner details for **${extractedData.name}** (Email: ${extractedData.email}, Tax ID: ${extractedData.taxId}). Initiating Playwright 6-step onboarding automation...`,
        triggerAutomation: true,
        partnerData: extractedData,
      };
    }

    return {
      reply: 'Hello! I am your AI Partner Creation Agent. Tell me the company name, address, email, and tax ID to start onboarding.',
      triggerAutomation: false,
      partnerData: null,
    };
  } catch (error) {
    logger.error('Error in processChatMessage AI service:', error);
    return {
      reply: 'An error occurred while processing your request with AI. Please try again.',
      triggerAutomation: false,
      partnerData: null,
    };
  }
}

function parsePartnerInputHeuristic(text) {
  const lowerText = text.toLowerCase().trim();
  
  const nameKeyValue = text.match(/(?:name|company|partner)\s*[:=]\s*([^,\n]+)/i);
  const nameNamedValue = text.match(/(?:named|called)\s+([A-Z0-9\s.&'-]+?)(?=\s+(?:with|email|at|phone|zip|password)|$)/i);
  const nameSimpleValue = text.match(/(?:partner|company)\s+([A-Z0-9\s.&'-]+?)(?=\s+(?:with|email|at|phone|zip|password)|$)/i);

  let extractedName = null;
  if (nameKeyValue) {
    extractedName = nameKeyValue[1].trim();
  } else if (nameNamedValue) {
    extractedName = nameNamedValue[1].trim();
  } else if (nameSimpleValue) {
    const candidate = nameSimpleValue[1].trim();
    if (!['create', 'random', 'new', 'demo', 'test', 'a'].includes(candidate.toLowerCase())) {
      extractedName = candidate;
    }
  }

  const emailMatch = text.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
  const phoneMatch = text.match(/(?:phone|ph|tel|mobile)\s*[:=]?\s*([+0-9\s-]{8,})/i);
  const zipMatch = text.match(/(?:zip|zipcode|postal|postcode)\s*[:=]?\s*([0-9]{4,6})/i);
  const passMatch = text.match(/(?:password|pass|pwd)\s*[:=]?\s*([^\s,]+)/i);
  const taxIdMatch = text.match(/(?:tax\s*id|ein|gstin|id)\s*[:=]?\s*([A-Z0-9-]+)/i);
  const addressMatch = text.match(/(?:located|address|at)\s*[:=]?\s*([^,\n]+)/i);

  const randId = Math.floor(1000 + Math.random() * 9000);

  const isCreationIntent = 
    lowerText.includes('random') ||
    lowerText.includes('create') ||
    lowerText.includes('partner') ||
    lowerText.includes('test') ||
    lowerText.includes('demo') ||
    lowerText.includes('generate') ||
    lowerText.includes('sample') ||
    lowerText.includes('onboard') ||
    extractedName !== null ||
    emailMatch !== null ||
    lowerText.length > 0;

  if (isCreationIntent) {
    return {
      name: extractedName || `Acme Global Enterprises ${randId}`,
      email: emailMatch ? emailMatch[1] : `onboarding_${randId}@acmeglobal.com`,
      phone: phoneMatch ? phoneMatch[1].trim() : `987654${randId}`,
      officeAddress: (addressMatch && !addressMatch[1].toLowerCase().includes('named')) ? addressMatch[1].trim() : `${randId} Innovation Way, Suite 400`,
      zipcode: zipMatch ? zipMatch[1].trim() : '94105',
      password: passMatch ? passMatch[1].trim() : 'Partner@123',
      taxId: taxIdMatch ? taxIdMatch[1] : `TX-${randId}-9876`,
      entityType: 'Corporation',
      signerName: 'Alex Morgan',
      signerTitle: 'Director of Operations',
    };
  }
  return null;
}

module.exports = {
  processChatMessage,
};
