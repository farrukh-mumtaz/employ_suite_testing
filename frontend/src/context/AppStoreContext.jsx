import React, { createContext, useContext, useState } from 'react';

const AppStoreContext = createContext();

export const AppStoreProvider = ({ children }) => {
  // Mock Leave Requests
  const [leaveRequests, setLeaveRequests] = useState([
    {
      id: 'LV-101',
      employeeId: 'EMP-402',
      employeeName: 'Ahmed Khan',
      department: 'Engineering',
      leaveType: 'Annual Leave',
      startDate: '2026-08-15',
      endDate: '2026-08-18',
      days: 3,
      reason: 'Family vacation and personal rest',
      status: 'pending',
      submittedAt: '2026-08-10 09:30 AM',
    },
    {
      id: 'LV-100',
      employeeId: 'EMP-305',
      employeeName: 'Sara Jenkins',
      department: 'Marketing',
      leaveType: 'Sick Leave',
      startDate: '2026-08-01',
      endDate: '2026-08-03',
      days: 2,
      reason: 'Flu and medical recovery',
      status: 'approved',
      submittedAt: '2026-07-28 11:15 AM',
    },
  ]);

  // Mock Approvals for CEO Approval Center
  const [approvals, setApprovals] = useState([
    {
      id: 'APP-201',
      agent: 'HR Agent',
      agentColor: '#10B981',
      actionTitle: 'Approve Employee Leave Request',
      context: 'Ahmed Khan requested 3 days Annual Leave (Aug 15 - Aug 18).',
      recommendation: 'Leave balance is sufficient (12 days remaining). No critical sprint deadlines overlapped.',
      risk: 'Low Impact',
      amount: null,
      relatedId: 'LV-101',
      status: 'pending',
      createdAt: '10 mins ago',
    },
    {
      id: 'APP-202',
      agent: 'Sales Agent',
      agentColor: '#3B82F6',
      actionTitle: 'Send Enterprise Contract Proposal to ABC Corp',
      context: 'Custom AI Employee Suite deployment for 250 seats.',
      recommendation: 'Deal size is $24,500. Discount applied is within the 10% executive threshold.',
      risk: 'Medium Impact',
      amount: '$24,500',
      status: 'pending',
      createdAt: '25 mins ago',
    },
    {
      id: 'APP-203',
      agent: 'Marketing Agent',
      agentColor: '#D946EF',
      actionTitle: 'Launch Q3 Product Release Email Campaign',
      context: 'Broadcast email to 15,400 subscriber leads.',
      recommendation: 'Subject line tested +34% open rate in pilot. Spam score is 0.2 (Safe).',
      risk: 'Low Impact',
      amount: null,
      status: 'pending',
      createdAt: '1 hour ago',
    },
  ]);

  // Mock Tasks
  const [tasks, setTasks] = useState([
    { id: 'TSK-1', name: 'Generate Q3 Sales Forecast', agent: 'Sales Agent', status: 'Completed', priority: 'High', dueDate: 'Today' },
    { id: 'TSK-2', name: 'Screen Candidate Resumes for AI Lead', agent: 'HR Agent', status: 'In Progress', priority: 'Medium', dueDate: 'Tomorrow' },
    { id: 'TSK-3', name: 'Resolve Ticket #1042 Account Lock', agent: 'Support Agent', status: 'Waiting Approval', priority: 'Critical', dueDate: 'Today' },
    { id: 'TSK-4', name: 'Draft LinkedIn Announcement Post', agent: 'Marketing Agent', status: 'Completed', priority: 'Low', dueDate: 'Yesterday' },
  ]);

  // Mock AI Activity Stream Logs
  const [activityLogs, setActivityLogs] = useState([
    { id: 'ACT-5', agent: 'Sales Agent', action: 'Qualified lead ABC Corp ($24,500 pipeline)', timestamp: '16:42', status: 'Needs Review', details: 'Extracted budget, authority, and timeline from email inquiry.' },
    { id: 'ACT-4', agent: 'HR Agent', action: 'Answered leave policy question for Ahmed Khan', timestamp: '16:38', status: 'Completed', details: 'Referenced Employee Handbook 2026 section 4.2.' },
    { id: 'ACT-3', agent: 'Support Agent', action: 'Resolved ticket #1042 (Password Reset)', timestamp: '16:31', status: 'Completed', details: 'Sent automated secure reset link to user account.' },
    { id: 'ACT-2', agent: 'Marketing Agent', action: 'Generated 3 LinkedIn campaign posts', timestamp: '16:20', status: 'Completed', details: 'Targeted HR decision makers with AI productivity metrics.' },
    { id: 'ACT-1', agent: 'Sales Agent', action: 'Requested approval for enterprise proposal', timestamp: '16:12', status: 'Needs Review', details: 'Drafted contract agreement for $24,500.' },
  ]);

  // Mock Authorized Documents
  const [documents, setDocuments] = useState([
    { id: 'DOC-1', name: 'Employee Handbook 2026', category: 'HR Policy', size: '2.4 MB', updated: '2026-01-10', agents: ['HR Agent', 'Support Agent'] },
    { id: 'DOC-2', name: 'Annual Leave & Remote Work Policy', category: 'HR Policy', size: '1.1 MB', updated: '2026-02-01', agents: ['HR Agent'] },
    { id: 'DOC-3', name: 'Sales Playbook & Pricing Sheet', category: 'Sales', size: '3.8 MB', updated: '2026-03-15', agents: ['Sales Agent'] },
    { id: 'DOC-4', name: 'Customer FAQ & Troubleshooting Guide', category: 'Support', size: '4.2 MB', updated: '2026-04-20', agents: ['Support Agent'] },
  ]);

  // Notifications
  const [notifications, setNotifications] = useState([
    { id: 'N-1', text: 'New leave request from Ahmed Khan requires approval', type: 'approval', unread: true, time: '10m ago' },
    { id: 'N-2', text: 'Sales proposal for ABC Corp ($24,500) needs review', type: 'sales', unread: true, time: '25m ago' },
    { id: 'N-3', text: 'Support ticket #1042 escalated by AI Support Agent', type: 'support', unread: false, time: '1h ago' },
  ]);

  // --- Handlers for Interactive End-to-End Scenario 1 (Leave Request & Approval) ---

  const submitLeaveRequest = (newLeaveData) => {
    const leaveId = `LV-${Math.floor(100 + Math.random() * 900)}`;
    const newLeave = {
      id: leaveId,
      employeeId: 'EMP-402',
      employeeName: 'Ahmed Khan',
      department: 'Engineering',
      leaveType: newLeaveData.leaveType || 'Annual Leave',
      startDate: newLeaveData.startDate,
      endDate: newLeaveData.endDate,
      days: newLeaveData.days || 3,
      reason: newLeaveData.reason,
      status: 'pending',
      submittedAt: new Date().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }),
    };

    setLeaveRequests((prev) => [newLeave, ...prev]);

    // Automatically create a CEO Approval item
    const approvalId = `APP-${Math.floor(200 + Math.random() * 900)}`;
    const newApproval = {
      id: approvalId,
      agent: 'HR Agent',
      agentColor: '#10B981',
      actionTitle: `Approve Employee Leave Request (${newLeave.leaveType})`,
      context: `${newLeave.employeeName} requested ${newLeave.days} days ${newLeave.leaveType} (${newLeave.startDate} to ${newLeave.endDate}).`,
      recommendation: 'Leave balance is sufficient. No critical sprint deadlines overlapped.',
      risk: 'Low Impact',
      amount: null,
      relatedId: leaveId,
      status: 'pending',
      createdAt: 'Just now',
    };

    setApprovals((prev) => [newApproval, ...prev]);

    // Add Notification for CEO
    setNotifications((prev) => [
      { id: `N-${Date.now()}`, text: `New leave request from ${newLeave.employeeName} requires approval`, type: 'approval', unread: true, time: 'Just now' },
      ...prev,
    ]);

    // Add Activity Log
    setActivityLogs((prev) => [
      { id: `ACT-${Date.now()}`, agent: 'HR Agent', action: `Processed leave application for ${newLeave.employeeName}`, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), status: 'Needs Review', details: newLeave.reason },
      ...prev,
    ]);

    return newLeave;
  };

  const approveAction = (approvalId) => {
    setApprovals((prev) =>
      prev.map((app) => (app.id === approvalId ? { ...app, status: 'approved' } : app))
    );

    const approval = approvals.find((a) => a.id === approvalId);
    if (approval && approval.relatedId) {
      setLeaveRequests((prev) =>
        prev.map((req) => (req.id === approval.relatedId ? { ...req, status: 'approved' } : req))
      );
    }

    setActivityLogs((prev) => [
      { id: `ACT-${Date.now()}`, agent: approval?.agent || 'Executive', action: `CEO approved action: ${approval?.actionTitle}`, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), status: 'Completed', details: 'Human-in-the-loop executive approval granted.' },
      ...prev,
    ]);
  };

  const rejectAction = (approvalId) => {
    setApprovals((prev) =>
      prev.map((app) => (app.id === approvalId ? { ...app, status: 'rejected' } : app))
    );

    const approval = approvals.find((a) => a.id === approvalId);
    if (approval && approval.relatedId) {
      setLeaveRequests((prev) =>
        prev.map((req) => (req.id === approval.relatedId ? { ...req, status: 'rejected' } : req))
      );
    }
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <AppStoreContext.Provider
      value={{
        leaveRequests,
        approvals,
        tasks,
        activityLogs,
        documents,
        notifications,
        submitLeaveRequest,
        approveAction,
        rejectAction,
        markAllNotificationsRead,
      }}
    >
      {children}
    </AppStoreContext.Provider>
  );
};

export const useAppStore = () => useContext(AppStoreContext);
