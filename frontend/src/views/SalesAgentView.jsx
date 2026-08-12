import React from 'react';
import AgentChat from '../components/AgentChat';
import { sendOrchestrateApi } from '../api/agents';
import { TrendingUp } from 'lucide-react';

const SalesAgentView = () => {
  const samples = [
    "Pitch our AI Employee Suite to a potential enterprise client.",
    "Draft a sales follow-up email for a lead interested in HR automation.",
    "What are the top key selling points of our platform compared to traditional software?",
  ];

  const handleSendMessage = async (userInput, systemPrompt) => {
    return await sendOrchestrateApi('sales', userInput, systemPrompt);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <AgentChat
        title="AI Sales Agent Studio"
        subtitle="Conversational sales assistant for lead generation, product pitch generation, and customer objection handling."
        icon={TrendingUp}
        badge="Sales Automation"
        sampleQuestions={samples}
        allowSystemPrompt={true}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
};

export default SalesAgentView;
