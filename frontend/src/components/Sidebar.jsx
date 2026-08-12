import React from 'react';
import { 
  LayoutDashboard, 
  Bot, 
  Users, 
  TrendingUp, 
  Megaphone, 
  Headphones, 
  CheckSquare, 
  ShieldCheck, 
  Workflow, 
  BookOpen, 
  Activity, 
  BarChart2, 
  Settings,
  Home,
  MessageSquare,
  Calendar,
  FileText,
  User,
  LogOut,
  HelpCircle,
  Shield,
  Layers,
  Bell,
  CreditCard,
  FileBarChart
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useAppStore } from '../context/AppStoreContext';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const { role, logout } = useAuth();
  const { approvals } = useAppStore();

  const pendingApprovalsCount = approvals.filter((a) => a.status === 'pending').length;
  const isCEO = role === 'ceo' || role === 'admin';

  const ceoNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'ai_employees', label: 'All Campaigns', icon: Megaphone },
    { id: 'sales_agent', label: 'Ads & Sales', icon: TrendingUp },
    { id: 'approvals', label: 'Security & Approvals', icon: ShieldCheck, badge: pendingApprovalsCount > 0 ? `${pendingApprovalsCount}` : null },
    { id: 'automations', label: 'Platforms', icon: Layers },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'hr_agent', label: 'HR Chat', icon: MessageSquare },
    { id: 'support_agent', label: 'Support Cards', icon: CreditCard },
    { id: 'analytics', label: 'Reports & Analytics', icon: FileBarChart },
  ];

  const lowerNavItems = [
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const employeeNavItems = [
    { id: 'employee_home', label: 'Home', icon: Home },
    { id: 'hr_chat', label: 'Ask HR', icon: MessageSquare },
    { id: 'employee_support', label: 'IT & Support Desk', icon: Headphones },
    { id: 'employee_leave', label: 'Request Leave', icon: Calendar },
    { id: 'employee_requests', label: 'My Requests', icon: CheckSquare },
    { id: 'employee_documents', label: 'My Documents', icon: FileText },
    { id: 'employee_profile', label: 'My Profile', icon: User },
  ];

  const mainNavs = isCEO ? ceoNavItems : employeeNavItems;

  return (
    <aside className="sidebar-container">
      <div>
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '2rem', padding: '0 0.5rem' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'var(--brand-cyan)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: '0.9rem',
            flexShrink: 0,
          }}>
            AI
          </div>
          <span style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}>
            AI Employee Suite
          </span>
        </div>

        {/* Main Navigation Links matching reference capsule style */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxHeight: 'calc(100vh - 260px)', overflowY: 'auto' }}>
          {mainNavs.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  padding: '0.65rem 0.75rem',
                  borderRadius: '12px',
                  border: 'none',
                  background: isActive ? 'var(--active-nav-bg)' : 'transparent',
                  color: isActive ? '#FFFFFF' : '#A0C0B8',
                  fontSize: '0.84rem',
                  fontWeight: isActive ? 600 : 500,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', minWidth: 0, flex: 1 }}>
                  <Icon size={18} style={{ flexShrink: 0 }} color={isActive ? '#00A896' : '#A0C0B8'} />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', textAlign: 'left' }}>
                    {item.label}
                  </span>
                </div>

                {item.badge && (
                  <span className="ref-pill badge-red" style={{ padding: '0.15rem 0.45rem', fontSize: '0.68rem', borderRadius: '10px', flexShrink: 0, marginLeft: '0.35rem' }}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Lower Section (Settings, Help Center, Logout) matching Reference Image */}
      <div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1rem', marginBottom: '0.5rem' }}>
          {isCEO && lowerNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  width: '100%',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '12px',
                  border: 'none',
                  background: isActive ? 'var(--active-nav-bg)' : 'transparent',
                  color: isActive ? '#FFFFFF' : '#A0C0B8',
                  fontSize: '0.86rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                <Icon size={18} style={{ flexShrink: 0 }} color={isActive ? '#00A896' : '#A0C0B8'} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.label}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={logout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            width: '100%',
            background: 'transparent',
            border: 'none',
            color: '#A0C0B8',
            fontSize: '0.86rem',
            fontWeight: 500,
            cursor: 'pointer',
            padding: '0.65rem 0.85rem',
            borderRadius: '12px',
            whiteSpace: 'nowrap',
          }}
        >
          <LogOut size={18} style={{ flexShrink: 0 }} color="#A0C0B8" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
