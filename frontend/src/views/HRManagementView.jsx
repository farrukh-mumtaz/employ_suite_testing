import React, { useEffect, useState } from 'react';
import { listEmployeesApi, listLeaveRequestsApi, updateLeaveStatusApi } from '../api/hr';
import AddEmployeeModal from '../components/AddEmployeeModal';
import LeaveModal from '../components/LeaveModal';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  Calendar, 
  UserPlus, 
  Check, 
  X, 
  Search, 
  RefreshCw, 
  ShieldAlert 
} from 'lucide-react';

const HRManagementView = () => {
  const { role } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  
  const [isAddEmpOpen, setIsAddEmpOpen] = useState(false);
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [empRes, leaveRes] = await Promise.all([
        listEmployeesApi(),
        listLeaveRequestsApi(),
      ]);
      setEmployees(empRes || []);
      setLeaves(leaveRes || []);
    } catch (err) {
      console.error('HR data fetch error:', err);
      setError(err.response?.data?.detail || 'Failed to load HR management records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdateLeaveStatus = async (leaveId, newStatus) => {
    setActionLoading(leaveId);
    try {
      await updateLeaveStatusApi(leaveId, newStatus);
      await fetchData();
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to update leave request status');
    } finally {
      setActionLoading(null);
    }
  };

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          emp.position.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = deptFilter === 'All' || emp.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  const filteredLeaves = leaves.filter((leave) => {
    return statusFilter === 'All' || leave.status === statusFilter;
  });

  const getEmpName = (empId) => {
    const emp = employees.find((e) => e.id === empId);
    return emp ? emp.name : `Employee #${empId}`;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Controls */}
      <div className="ref-card" style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>
            HR & Workforce Operations Portal
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
            Manage workforce employee records and executive leave approvals
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={() => setIsAddEmpOpen(true)} className="ref-btn" style={{ fontSize: '0.85rem' }}>
            <UserPlus size={16} /> Add Employee
          </button>
          <button onClick={() => setIsLeaveModalOpen(true)} className="ref-btn ref-btn-secondary" style={{ fontSize: '0.85rem' }}>
            <Calendar size={16} /> Submit Leave Request
          </button>
          <button onClick={fetchData} className="ref-btn ref-btn-secondary" style={{ padding: '0.5rem 0.75rem' }}>
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      {error && (
        <div className="ref-card" style={{ padding: '1rem', borderColor: 'var(--rose-accent)', color: 'var(--rose-accent)' }}>
          {error}
        </div>
      )}

      {/* Grid: Employee Directory (Left) & Leave Requests (Right) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        
        {/* Employee Directory */}
        <div className="ref-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Users size={18} color="var(--primary-accent)" />
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)' }}>
                Employee Directory ({filteredEmployees.length})
              </h3>
            </div>

            <select
              className="ref-input"
              style={{ fontSize: '0.78rem', padding: '0.35rem 0.65rem' }}
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
            >
              <option value="All">All Departments</option>
              <option value="Engineering">Engineering</option>
              <option value="Product">Product</option>
              <option value="Sales">Sales</option>
              <option value="Marketing">Marketing</option>
            </select>
          </div>

          <div style={{ position: 'relative' }}>
            <Search size={16} color="var(--text-dim)" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              className="ref-input"
              style={{ width: '100%', paddingLeft: '2.35rem', fontSize: '0.85rem' }}
              placeholder="Search by name or position..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ overflowY: 'auto', maxHeight: '420px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.83rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left', color: 'var(--text-dim)' }}>
                  <th style={{ padding: '0.6rem' }}>Profile</th>
                  <th style={{ padding: '0.6rem' }}>Department</th>
                  <th style={{ padding: '0.6rem' }}>Position</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.length > 0 ? (
                  filteredEmployees.map((emp) => (
                    <tr key={emp.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                      <td style={{ padding: '0.65rem 0.6rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: 'var(--text-main)' }}>
                        <div style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#FFFFFF',
                          fontSize: '0.7rem',
                          fontWeight: 700
                        }}>
                          {emp.name.charAt(0)}
                        </div>
                        {emp.name}
                      </td>
                      <td style={{ padding: '0.65rem 0.6rem' }}>
                        <span className="ref-pill badge-blue" style={{ fontSize: '0.68rem', padding: '0.15rem 0.5rem' }}>{emp.department}</span>
                      </td>
                      <td style={{ padding: '0.65rem 0.6rem', color: 'var(--text-muted)' }}>{emp.position}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                      No employees registered yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Leave Requests Desk */}
        <div className="ref-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={18} color="var(--amber-accent)" />
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)' }}>
                Leave Requests Desk ({filteredLeaves.length})
              </h3>
            </div>

            <select
              className="ref-input"
              style={{ fontSize: '0.78rem', padding: '0.35rem 0.65rem' }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="pending">Pending Only</option>
              <option value="approved">Approved Only</option>
              <option value="rejected">Rejected Only</option>
            </select>
          </div>

          <div style={{ overflowY: 'auto', maxHeight: '470px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.83rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left', color: 'var(--text-dim)' }}>
                  <th style={{ padding: '0.6rem' }}>Employee</th>
                  <th style={{ padding: '0.6rem' }}>Reason</th>
                  <th style={{ padding: '0.6rem' }}>Status</th>
                  <th style={{ padding: '0.6rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeaves.length > 0 ? (
                  filteredLeaves.map((leave) => {
                    const isPending = leave.status === 'pending';
                    const isApproved = leave.status === 'approved';

                    return (
                      <tr key={leave.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                        <td style={{ padding: '0.65rem 0.6rem', fontWeight: 600, color: 'var(--text-main)' }}>
                          {getEmpName(leave.employee_id)}
                        </td>
                        <td style={{ padding: '0.65rem 0.6rem', color: 'var(--text-muted)', maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {leave.reason}
                        </td>
                        <td style={{ padding: '0.65rem 0.6rem' }}>
                          <span className={`ref-pill ${isApproved ? 'badge-green' : isPending ? 'badge-yellow' : 'badge-red'}`} style={{ padding: '0.15rem 0.5rem', fontSize: '0.7rem' }}>
                            {leave.status}
                          </span>
                        </td>
                        <td style={{ padding: '0.65rem 0.6rem', textAlign: 'right' }}>
                          {isPending && role === 'admin' && (
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.35rem' }}>
                              <button
                                onClick={() => handleUpdateLeaveStatus(leave.id, 'approved')}
                                disabled={actionLoading === leave.id}
                                className="ref-btn"
                                style={{ padding: '0.25rem 0.55rem', fontSize: '0.72rem', background: 'var(--emerald-accent)' }}
                              >
                                <Check size={14} /> Approve
                              </button>
                              <button
                                onClick={() => handleUpdateLeaveStatus(leave.id, 'rejected')}
                                disabled={actionLoading === leave.id}
                                className="ref-btn"
                                style={{ padding: '0.25rem 0.55rem', fontSize: '0.72rem', background: 'var(--rose-accent)' }}
                              >
                                <X size={14} /> Reject
                              </button>
                            </div>
                          )}
                          {isPending && role !== 'admin' && (
                            <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                              <ShieldAlert size={12} /> Admin Only
                            </span>
                          )}
                          {!isPending && (
                            <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                              Reviewed
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={4} style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                      No leave requests logged yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      <AddEmployeeModal
        isOpen={isAddEmpOpen}
        onClose={() => setIsAddEmpOpen(false)}
        onEmployeeAdded={fetchData}
      />

      <LeaveModal
        isOpen={isLeaveModalOpen}
        onClose={() => setIsLeaveModalOpen(false)}
        employees={employees}
        onLeaveSubmitted={fetchData}
      />
    </div>
  );
};

export default HRManagementView;
