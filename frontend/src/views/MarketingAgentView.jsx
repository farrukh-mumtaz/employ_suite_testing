import React from 'react';
import AgentChat from '../components/AgentChat';
import { sendOrchestrateApi } from '../api/agents';
import { Megaphone } from 'lucide-react';

const MarketingAgentView = () => {
  const samples = [
    "Create a LinkedIn product launch post for the AI Employee Suite MVP.",
    "Write 3 Twitter/X teasers showcasing our AI HR Agent automation.",
    "Draft a monthly newsletter highlighting AI productivity gains for CEOs.",
  ];

  const handleSendMessage = async (userInput, systemPrompt) => {
    return await sendOrchestrateApi('marketing', userInput, systemPrompt);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <AgentChat
        title="AI Marketing Agent Studio"
        subtitle="Autonomous content creator for social media campaigns, product launch copy, and newsletters."
        icon={Megaphone}
        badge="Marketing Copywriter"
        sampleQuestions={samples}
        allowSystemPrompt={true}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
};

export default MarketingAgentView;
