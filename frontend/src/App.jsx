import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppStoreProvider } from './context/AppStoreContext';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import AuthView from './views/AuthView';

// CEO Views
import CEODashboardView from './views/ceo/CEODashboardView';
import AIEmployeesView from './views/ceo/AIEmployeesView';
import SalesAgentView from './views/ceo/SalesAgentView';
import MarketingAgentView from './views/ceo/MarketingAgentView';
import SupportAgentView from './views/ceo/SupportAgentView';
import ApprovalsView from './views/ceo/ApprovalsView';
import TasksView from './views/ceo/TasksView';
import AutomationsView from './views/ceo/AutomationsView';
import KnowledgeView from './views/ceo/KnowledgeView';
import ActivityView from './views/ceo/ActivityView';
import AnalyticsView from './views/ceo/AnalyticsView';
import SettingsView from './views/ceo/SettingsView';
import HRManagementView from './views/HRManagementView';

// Employee Views
import EmployeeHomeView from './views/employee/EmployeeHomeView';
import EmployeeSupportView from './views/employee/EmployeeSupportView';
import RequestLeaveView from './views/employee/RequestLeaveView';
import MyRequestsView from './views/employee/MyRequestsView';
import MyDocumentsView from './views/employee/MyDocumentsView';
import MyProfileView from './views/employee/MyProfileView';
import AgentChat from './components/AgentChat';
import { sendHRMessageApi } from './api/agents';
import { Users } from 'lucide-react';

const MainAppContent = () => {
  const { isLoggedIn, role } = useAuth();
  const isCEO = role === 'ceo' || role === 'admin';

  const [activeTab, setActiveTab] = useState(isCEO ? 'dashboard' : 'employee_home');

  if (!isLoggedIn) {
    return <AuthView />;
  }

  const renderView = () => {
    if (isCEO) {
      switch (activeTab) {
        case 'dashboard':
          return <CEODashboardView setActiveTab={setActiveTab} />;
        case 'ai_employees':
          return <AIEmployeesView setActiveTab={setActiveTab} />;
        case 'hr_agent':
          return <HRManagementView />;
        case 'sales_agent':
          return <SalesAgentView />;
        case 'marketing_agent':
          return <MarketingAgentView />;
        case 'support_agent':
          return <SupportAgentView />;
        case 'tasks':
          return <TasksView />;
        case 'approvals':
          return <ApprovalsView />;
        case 'automations':
          return <AutomationsView />;
        case 'knowledge':
          return <KnowledgeView />;
        case 'activity':
          return <ActivityView />;
        case 'analytics':
          return <AnalyticsView />;
        case 'settings':
          return <SettingsView />;
        default:
          return <CEODashboardView setActiveTab={setActiveTab} />;
      }
    } else {
      switch (activeTab) {
        case 'employee_home':
          return <EmployeeHomeView setActiveTab={setActiveTab} />;
        case 'hr_chat':
          return (
            <div style={{ height: 'calc(100vh - 140px)' }}>
              <AgentChat
                title="HR AI Assistant"
                subtitle="Ask questions about company policies, annual leave, benefits, and HR procedures"
                icon={Users}
                badge="Employee Support"
                sampleQuestions={[
                  'What is our annual leave policy?',
                  'How do I request remote work?',
                  'Where can I find the employee handbook?'
                ]}
                onSendMessage={(msg) => sendHRMessageApi(msg)}
              />
            </div>
          );
        case 'employee_support':
          return <EmployeeSupportView />;
        case 'employee_leave':
          return <RequestLeaveView setActiveTab={setActiveTab} />;
        case 'employee_requests':
          return <MyRequestsView />;
        case 'employee_documents':
          return <MyDocumentsView />;
        case 'employee_profile':
          return <MyProfileView />;
        default:
          return <EmployeeHomeView setActiveTab={setActiveTab} />;
      }
    }
  };

  return (
    <div className="app-layout">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="content-container">
        <Navbar activeTab={activeTab} />
        <main className="page-wrapper">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppStoreProvider>
          <MainAppContent />
        </AppStoreProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
