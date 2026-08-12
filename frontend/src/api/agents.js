import client from './client';

export const sendOrchestratorMessageApi = async (userInput) => {
  const response = await client.post('/agent/message', { user_input: userInput });
  return response.data;
};

export const sendHRMessageApi = async (userInput) => {
  const response = await client.post('/hr/message', { user_input: userInput });
  return response.data;
};

export const sendSupportMessageApi = async (userInput) => {
  const response = await client.post('/support/message', { user_input: userInput });
  return response.data;
};

export const sendOrchestrateApi = async (agentName, userInput, systemPrompt = null) => {
  const response = await client.post('/orchestrate/', {
    agent_name: agentName,
    user_input: userInput,
    system_prompt: systemPrompt,
  });
  return response.data;
};
