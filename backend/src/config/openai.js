const OpenAI = require('openai');
const { OPENAI_API_KEY } = require('./constants');

let openaiInstance = null;

function getOpenAIClient() {
  if (!openaiInstance) {
    if (!OPENAI_API_KEY || OPENAI_API_KEY === 'your_openai_api_key_here') {
      console.warn('⚠️ Warning: OPENAI_API_KEY is not configured in environment variables.');
    }
    openaiInstance = new OpenAI({
      apiKey: OPENAI_API_KEY || 'dummy_key_for_initialization',
    });
  }
  return openaiInstance;
}

module.exports = {
  getOpenAIClient,
};
