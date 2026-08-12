import React from 'react';
import AgentChat from '../components/AgentChat';
import { sendOrchestratorMessageApi } from '../api/agents';
import { Cpu } from 'lucide-react';

const OrchestratorView = () => {
  const samples = [
    "I need to onboard a new Software Engineer named Alex starting on Monday.",
    "My password isn't working and I need to reset my account access.",
    "Can I apply for 4 days of sick leave starting next week?",
    "What is the status of my order #12345?",
  ];

  const handleSendMessage = async (userInput) => {
    return await sendOrchestratorMessageApi(userInput);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <AgentChat
        title="Universal AI Agent Router"
        subtitle="Intelligent central orchestrator that automatically identifies intent and routes requests to specialized HR or Support sub-agents."
        icon={Cpu}
        badge="Cross-Agent Orchestrator"
        sampleQuestions={samples}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
};

export default OrchestratorView;
