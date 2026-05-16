import axios from 'axios';

// FastAPI backend URL
const API_BASE_URL = 'http://localhost:8000';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 90000, // 90 second timeout — LLM calls can be slow
});

/**
 * Convert frontend format to backend format
 * Frontend uses camelCase (nonTechnical), backend uses snake_case (non_technical)
 */
const convertClientType = (clientType) => {
  if (clientType === 'nonTechnical') {
    return 'non_technical';
  }
  return clientType; // 'technical' stays the same
};

/**
 * Start a new simulation and get the project brief
 * @param {string} mode - 'freelancer' or 'job'
 * @param {string} client_type - 'technical' or 'nonTechnical'
 * @param {string} difficulty - 'easy', 'medium', or 'nightmare'
 * @returns {Promise<Object>} Project brief object
 */
export const startSimulation = async (mode, client_type, difficulty, domain = 'data_analytics', dataset_source = 'link', custom_dataset = '') => {
  try {
    const response = await api.post('/start', {
      mode,
      client_type: convertClientType(client_type),
      difficulty,
      domain,
      dataset_source,
      custom_dataset
    });
    
    return {
      success: true,
      data: response.data.project_brief
    };
  } catch (error) {
    console.error('Error starting simulation:', error);
    
    // Friendly error message
    const errorMessage = error.response?.data?.detail 
      || error.message 
      || 'Unable to connect to the backend server';
    
    throw new Error(`Backend Error: ${errorMessage}. Please make sure the FastAPI server is running at ${API_BASE_URL}`);
  }
};

/**
 * Send a message in the chat and get client response
 * @param {string} mode - 'freelancer' or 'job'
 * @param {string} client_type - 'technical' or 'nonTechnical'
 * @param {string} difficulty - 'easy', 'medium', or 'nightmare'
 * @param {Array} history - Array of message objects with {sender: 'client'|'user', text: '...'}
 * @param {string} user_message - The user's message
 * @returns {Promise<Object>} Client response object
 */
export const sendMessage = async (mode, client_type, difficulty, history, user_message, domain = 'data_analytics', attachment = null, turn_count = 0) => {
  try {
    const response = await api.post('/chat', {
      mode,
      client_type: convertClientType(client_type),
      difficulty,
      domain,
      history,
      user_message,
      attachment_name: attachment?.name || '',
      attachment_content: attachment?.content || '',
      turn_count,
    });
    
    return {
      success: true,
      data: {
        aiReaction: response.data.client_response,
        should_end: response.data.should_end,
        end_reason: response.data.end_reason,
        timestamp: new Date().toISOString()
      }
    };
  } catch (error) {
    console.error('Error sending message:', error);
    
    const errorMessage = error.response?.data?.detail 
      || error.message 
      || 'Unable to connect to the backend server';
    
    throw new Error(`Backend Error: ${errorMessage}. Please make sure the FastAPI server is running at ${API_BASE_URL}`);
  }
};

/**
 * Get the final score for the conversation
 * @param {string} mode - 'freelancer' or 'job'
 * @param {string} client_type - 'technical' or 'nonTechnical'
 * @param {string} difficulty - 'easy', 'medium', or 'nightmare'
 * @param {Array} conversation - Array of message objects with {sender: 'client'|'user', text: '...'}
 * @param {Object} project_brief - The project brief object
 * @returns {Promise<Object>} Scores object with breakdown
 */
export const getScore = async (mode, client_type, difficulty, conversation, project_brief, domain = 'data_analytics') => {
  try {
    const response = await api.post('/score', {
      mode,
      client_type: convertClientType(client_type),
      difficulty,
      domain,
      conversation,
      project_brief
    });
    
    const scores = response.data;
    
    return {
      success: true,
      data: {
        score: Math.round((
          scores.technical_understanding.score +
          scores.communication_skills.score +
          scores.completeness.score +
          scores.timeliness.score
        ) / 4),
        feedback: scores.overall_feedback,
        breakdown: {
          technical: scores.technical_understanding.score,
          communication: scores.communication_skills.score,
          completeness: scores.completeness.score,
          timeliness: scores.timeliness.score
        }
      }
    };
  } catch (error) {
    console.error('Error getting score:', error);
    
    const errorMessage = error.response?.data?.detail 
      || error.message 
      || 'Unable to connect to the backend server';
    
    throw new Error(`Backend Error: ${errorMessage}. Please make sure the FastAPI server is running at ${API_BASE_URL}`);
  }
};

// Legacy function names for backward compatibility
export const generateProjectBrief = startSimulation;

export const submitResponse = async (userResponse, projectContext) => {
  // Convert to new format
  const history = [
    { sender: 'client', text: 'Project brief provided' },
    { sender: 'user', text: userResponse }
  ];
  
  try {
    const chatResponse = await sendMessage(
      projectContext.mode,
      projectContext.clientType,
      projectContext.difficulty,
      history,
      userResponse
    );
    
    return chatResponse;
  } catch (error) {
    throw error;
  }
};

export const getScoreBreakdown = (score) => {
  // This function is now handled by the getScore API call
  // Keeping for backward compatibility but it won't be used
  const breakdown = {
    technical: 0,
    communication: 0,
    completeness: 0,
    timeliness: 0
  };
  
  const base = Math.floor(score / 4);
  const remainder = score % 4;
  
  breakdown.technical = base + (Math.random() > 0.5 ? Math.floor(remainder / 2) : 0);
  breakdown.communication = base + (Math.random() > 0.5 ? Math.ceil(remainder / 2) : 0);
  breakdown.completeness = base + (Math.random() > 0.3 ? 5 : -5);
  breakdown.timeliness = base + (Math.random() > 0.5 ? 3 : -3);
  
  Object.keys(breakdown).forEach(key => {
    breakdown[key] = Math.max(0, Math.min(100, breakdown[key]));
  });
  
  return breakdown;
};

// Made with Bob
