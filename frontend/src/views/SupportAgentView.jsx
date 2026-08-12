import React from 'react';
import AgentChat from '../components/AgentChat';
import { sendSupportMessageApi } from '../api/agents';
import { Headphones } from 'lucide-react';

const SupportAgentView = () => {
  const samples = [
    "I forgot my password for user@example.com, please send me a reset link.",
    "Where is my order #ORD-98765? Is it shipped yet?",
    "I want a refund for order #54321 because the product arrived damaged.",
    "My app crashes whenever I open the dashboard view.",
  ];

  const handleSendMessage = async (userInput) => {
    return await sendSupportMessageApi(userInput);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <AgentChat
        title="AI Support Agent Studio"
        subtitle="Automated support intake, ticket classification, password reset, order tracking, and refund policy RAG retrieval."
        icon={Headphones}
        badge="Customer Support RAG"
        sampleQuestions={samples}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
};

export default SupportAgentView;
