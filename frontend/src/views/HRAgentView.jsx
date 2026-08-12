import React from 'react';
import AgentChat from '../components/AgentChat';
import { sendHRMessageApi } from '../api/agents';
import { Users } from 'lucide-react';

const HRAgentView = () => {
  const samples = [
    "Onboard new hire John Doe as Senior Product Manager starting Aug 15th.",
    "I'd like to take 3 days of sick leave starting 2026-08-12 because of flu.",
    "Can you explain the annual vacation and remote work policy?",
    "Request annual leave from Aug 20 to Aug 25 for family vacation.",
  ];

  const handleSendMessage = async (userInput) => {
    return await sendHRMessageApi(userInput);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <AgentChat
        title="AI HR Agent Studio"
        subtitle="Specialized HR graph handling onboarding checklist generation and automated leave request policy evaluation."
        icon={Users}
        badge="HR LangGraph Agent"
        sampleQuestions={samples}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
};

export default HRAgentView;
