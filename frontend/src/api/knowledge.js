import client from './client';

export const uploadKnowledgeFileApi = async (file, agentTarget = 'all') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('agent_target', agentTarget);

  const response = await client.post('/knowledge/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const addRawTextKnowledgeApi = async (title, content, agentTarget = 'all') => {
  const response = await client.post('/knowledge/text', {
    title,
    content,
    agent_target: agentTarget,
  });
  return response.data;
};

export const listKnowledgeDocumentsApi = async () => {
  const response = await client.get('/knowledge/documents');
  return response.data;
};

export const deleteKnowledgeDocumentApi = async (sourceName) => {
  const response = await client.delete(`/knowledge/documents/${encodeURIComponent(sourceName)}`);
  return response.data;
};

export const testVectorSearchApi = async (query, agentTarget = 'all', topK = 3) => {
  const response = await client.post('/knowledge/test-search', {
    query,
    agent_target: agentTarget,
    top_k: topK,
  });
  return response.data;
};
