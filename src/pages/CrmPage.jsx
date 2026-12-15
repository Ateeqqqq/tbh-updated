import { useEffect, useMemo, useState } from 'react';
import './CrmPage.css';

const STORAGE_KEY = 'tbm_agency_crm_v1';
const CRM_AUTH_KEY = 'tbm_crm_unlocked';
const ADMIN_ID = 'admin';
const ADMIN_PASS = 'buzz2026';
const LEADS_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vRnbO5n_cCBffB1H3u10jNK-6_2-znZV8_GkbKpLoHUwLqVALMAq9IHtTSsiCX9e_ImBPWJ-1w6P75g/pub?output=csv';

function parseCsvRows(csvText) {
  const lines = csvText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];

  const splitCsvLine = (line) => {
    const cells = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i += 1;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        cells.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    cells.push(current.trim());
    return cells;
  };

  const headers = splitCsvLine(lines[0]).map((h) => h.toLowerCase());
  const nameIdx = headers.findIndex((h) => h.includes('name'));
  const contactIdx = headers.findIndex(
    (h) => h.includes('contact') || h.includes('phone') || h.includes('email')
  );
  const messageIdx = headers.findIndex(
    (h) => h.includes('message') || h.includes('note') || h.includes('brief')
  );

  return lines.slice(1).map((line, idx) => {
    const cols = splitCsvLine(line);
    return {
      id: `sheet-${idx}`,
      name: cols[nameIdx >= 0 ? nameIdx : 0] || '',
      contact: cols[contactIdx >= 0 ? contactIdx : 1] || '',
      message: cols[messageIdx >= 0 ? messageIdx : 2] || '',
      source: 'Google Sheet',
    };
  });
}

const INITIAL_CRM_DATA = {
  clients: [
    {
      id: 'c1',
      name: 'Sorta',
      scope: 'Platform & Community Web App',
      status: 'Active',
      budget: 185000,
      followUp: '2026-12-18',
      notes: 'Primary showcase build at sorta.club; onboarding & retention sprint.',
    },
    {
      id: 'c2',
      name: 'Flippy',
      scope: 'Consumer Brand Website & Performance Ads',
      status: 'Active',
      budget: 120000,
      followUp: '2026-12-20',
      notes: 'Holiday campaign creative refresh and landing page speed audit.',
    },
    {
      id: 'c3',
      name: 'Interior Solutions',
      scope: 'Website, Local SEO & Lead Funnel',
      status: 'Active',
      budget: 95000,
      followUp: '2026-12-16',
      notes: 'Hyderabad interiors lead generation + WhatsApp Business API routing.',
    },
    {
      id: 'c4',
      name: 'Nexus Document Parser',
      scope: 'SaaS Web App & SEO / AEO / GEO',
      status: 'Proposal',
      budget: 240000,
      followUp: '2026-12-22',
      notes: 'Technical SEO architecture and enterprise demo funnel.',
    },
  ],
  tasks: [
    {
      id: 't1',
      title: 'Review Sorta onboarding funnel metrics',
      dueDate: '2026-12-15',
      priority: 'High',
      assignee: 'Ateeq',
      client: 'Sorta',
      completed: false,
    },
    {
      id: 't2',
      title: 'Publish Flippy Meta Ads creative batch',
      dueDate: '2026-12-16',
      priority: 'Medium',
      assignee: 'Riya',
      client: 'Flippy',
      completed: false,
    },
    {
      id: 't3',
      title: 'Update Google Business Profile citations for Interior Solutions',
      dueDate: '2026-12-15',
      priority: 'High',
      assignee: 'Zaid',
      client: 'Interior Solutions',
      completed: true,
    },
  ],
  ledger: [
    {
      id: 'l1',
      date: '2026-12-05',
      type: 'Incoming',
      category: 'Retainer',
      description: 'Sorta — Monthly Platform & Growth Retainer',
      amount: 85000,
    },
    {
      id: 'l2',
      date: '2026-12-08',
      type: 'Incoming',
      category: 'Web Build',
      description: 'Interior Solutions — Milestone 2 Payment',
      amount: 55000,
    },
    {
      id: 'l3',
      date: '2026-12-10',
      type: 'Outgoing',
      category: 'Infrastructure',
      description: 'Cloud hosting, domains & API subscriptions',
      amount: 14500,
    },
    {
      id: 'l4',
      date: '2026-12-12',
      type: 'Outgoing',
      category: 'Team Payout',
      description: 'Design & video production contractor payout',
      amount: 32000,
    },
  ],
  team: [
    {
      id: 'm1',
      name: 'Ateeq',
      role: 'Founder & Strategy Lead',
      contact: '+91 97030 12914',
      assignments: 'Sorta, Nexus Document Parser, Studio Operations',
      payoutNote: 'Founder draw — monthly',
    },
    {
      id: 'm2',
      name: 'Riya',
      role: 'Performance Marketing & Paid Ads',
      contact: 'hello.thebuzzmedia@gmail.com',
      assignments: 'Flippy, Interior Solutions',
      payoutNote: '₹35,000 / month retainer',
    },
    {
      id: 'm3',
      name: 'Zaid',
      role: 'Full-Stack Web & SEO Engineer',
      contact: 'hello.thebuzzmedia@gmail.com',
      assignments: 'Sorta, Interior Solutions, SEO/AEO/GEO',
      payoutNote: '₹40,000 / month retainer',
    },
  ],
  notes: [
    {
      id: 'n1',
      title: 'Hyderabad Studio Onboarding Checklist',
      body: '1. Confirm WhatsApp Business API number. 2. Verify Google Search Console & GTM container. 3. Set weekly founder review call.',
      updatedAt: '2026-12-14',
    },
    {
      id: 'n2',
      title: 'SEO / AEO / GEO Delivery Standard',
      body: 'Every launch includes clean canonical URLs, XML sitemap, robots.txt, structured JSON-LD schema, and fast mobile Core Web Vitals.',
      updatedAt: '2026-12-12',
    },
  ],
};

function formatINR(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value || 0);
}

export function CrmPage() {
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem(CRM_AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [adminId, setAdminId] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [authError, setAuthError] = useState('');

  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_CRM_DATA;
    } catch {
      return INITIAL_CRM_DATA;
    }
  });

  const [activeTab, setActiveTab] = useState('overview');
  const [taskFilter, setTaskFilter] = useState('all');
  const [ledgerFilter, setLedgerFilter] = useState('all');
  const [ledgerSearch, setLedgerSearch] = useState('');
  const [noteSearch, setNoteSearch] = useState('');
  const [editingNoteId, setEditingNoteId] = useState(null);

  const [newTask, setNewTask] = useState({
    title: '',
    dueDate: '2026-12-20',
    priority: 'Medium',
    assignee: 'Ateeq',
    client: 'Sorta',
  });

  const [newClient, setNewClient] = useState({
    name: '',
    scope: '',
    status: 'Active',
    budget: '',
    followUp: '2026-12-24',
    notes: '',
  });

  const [newLedger, setNewLedger] = useState({
    date: '2026-12-14',
    type: 'Incoming',
    category: 'Retainer',
    description: '',
    amount: '',
  });

  const [newMember, setNewMember] = useState({
    name: '',
    role: '',
    contact: '',
    assignments: '',
    payoutNote: '',
  });

  const [newNote, setNewNote] = useState({ title: '', body: '' });
  const [sheetLeads, setSheetLeads] = useState([]);
  const [leadsLoading, setLeadsLoading] = useState(false);
  const [newLead, setNewLead] = useState({ name: '', contact: '', message: '' });

  const fetchSheetLeads = () => {
    setLeadsLoading(true);
    fetch(LEADS_CSV_URL)
      .then((res) => res.text())
      .then((text) => {
        setSheetLeads(parseCsvRows(text));
      })
      .catch(() => {
        setSheetLeads([]);
      })
      .finally(() => {
        setLeadsLoading(false);
      });
  };

  useEffect(() => {
    fetchSheetLeads();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
  }, [data]);

  const metrics = useMemo(() => {
    const activeClients = data.clients.filter((c) => c.status === 'Active').length;
    const pendingTasks = data.tasks.filter((t) => !t.completed).length;
    const incoming = data.ledger
      .filter((l) => l.type === 'Incoming')
      .reduce((sum, l) => sum + Number(l.amount || 0), 0);
    const outgoing = data.ledger
      .filter((l) => l.type === 'Outgoing')
      .reduce((sum, l) => sum + Number(l.amount || 0), 0);
    return {
      activeClients,
      pendingTasks,
      netCashFlow: incoming - outgoing,
      teamCount: data.team.length,
    };
  }, [data]);

  const filteredTasks = data.tasks.filter((t) => {
    if (taskFilter === 'pending') return !t.completed;
    if (taskFilter === 'completed') return t.completed;
    return true;
  });

  const filteredLedger = data.ledger.filter((item) => {
    const matchesType =
      ledgerFilter === 'all' || item.type.toLowerCase() === ledgerFilter;
    const matchesSearch =
      !ledgerSearch.trim() ||
      item.description.toLowerCase().includes(ledgerSearch.toLowerCase()) ||
      item.category.toLowerCase().includes(ledgerSearch.toLowerCase());
    return matchesType && matchesSearch;
  });

  const filteredNotes = data.notes.filter((note) => {
    if (!noteSearch.trim()) return true;
    const q = noteSearch.toLowerCase();
    return (
      note.title.toLowerCase().includes(q) ||
      note.body.toLowerCase().includes(q)
    );
  });

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'the-buzz-media-crm-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && parsed.clients && parsed.tasks && parsed.ledger) {
          setData(parsed);
        }
      } catch {
        // Ignore invalid JSON
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    setData(INITIAL_CRM_DATA);
  };

  const handleSignIn = () => {
    if (adminId.trim() === ADMIN_ID && adminPass === ADMIN_PASS) {
      setUnlocked(true);
      setAuthError('');
      try {
        sessionStorage.setItem(CRM_AUTH_KEY, 'true');
      } catch {
        // Ignore sessionStorage errors
      }
    } else {
      setAuthError('Invalid Admin ID or Password');
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    setAdminPass('');
    try {
      sessionStorage.removeItem(CRM_AUTH_KEY);
    } catch {
      // Ignore sessionStorage errors
    }
  };

  if (!unlocked) {
    return (
      <section className="crm-page" aria-label="CRM Sign In">
        <div className="container">
          <div className="crm-panel" style={{ maxWidth: '420px', margin: '4rem auto' }}>
            <h1 className="crm-panel__title">The Buzz Media CRM</h1>
            <p className="crm-topbar__sub" style={{ marginBottom: '1.25rem' }}>
              Sign in with your Admin ID and Password
            </p>
            <div className="crm-notes-editor" style={{ marginBottom: '1rem' }}>
              <input
                type="text"
                className="crm-input"
                placeholder="Admin ID"
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
              />
              <input
                type="password"
                className="crm-input"
                placeholder="Password"
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSignIn();
                }}
              />
            </div>
            {authError && (
              <p className="crm-amount-out" style={{ marginBottom: '0.85rem' }}>
                {authError}
              </p>
            )}
            <button
              type="button"
              className="crm-btn crm-btn--primary"
              onClick={handleSignIn}
            >
              Sign In
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="crm-page" aria-label="The Buzz Media Agency CRM">
      <div className="container">
        <div className="crm-topbar">
          <div>
            <h1 className="crm-topbar__title">The Buzz Media Agency CRM</h1>
            <p className="crm-topbar__sub">
              Hyderabad Studio Operations, Pipeline, Cash Ledger &amp; Knowledge Base
            </p>
          </div>
          <div className="crm-topbar__actions">
            <button type="button" className="crm-btn" onClick={handleExportJson}>
              Export JSON
            </button>
            <label className="crm-btn crm-btn--file">
              <span>Import JSON</span>
              <input
                type="file"
                accept="application/json"
                onChange={handleImportJson}
                hidden
              />
            </label>
            <button
              type="button"
              className="crm-btn crm-btn--danger"
              onClick={handleReset}
            >
              Reset Data
            </button>
            <button type="button" className="crm-btn" onClick={handleLock}>
              Lock
            </button>
          </div>
        </div>

        <nav className="crm-nav" aria-label="CRM Modules">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'leads', label: 'Leads' },
            { id: 'tasks', label: 'Daily Tasks' },
            { id: 'clients', label: 'Client Pipeline' },
            { id: 'ledger', label: 'Cash Ledger (INR)' },
            { id: 'team', label: 'Team Directory' },
            { id: 'notes', label: 'Studio Notes' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`crm-nav__btn ${
                activeTab === tab.id ? 'crm-nav__btn--active' : ''
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {activeTab === 'overview' && (
          <div className="crm-overview">
            <div className="crm-kpis">
              <div className="crm-kpi">
                <span className="crm-kpi__label">Active Clients</span>
                <strong className="crm-kpi__val">{metrics.activeClients}</strong>
              </div>
              <div className="crm-kpi">
                <span className="crm-kpi__label">Pending Daily Tasks</span>
                <strong className="crm-kpi__val">{metrics.pendingTasks}</strong>
              </div>
              <div className="crm-kpi">
                <span className="crm-kpi__label">Net Cash Flow (INR)</span>
                <strong className="crm-kpi__val crm-kpi__val--orange">
                  {formatINR(metrics.netCashFlow)}
                </strong>
              </div>
              <div className="crm-kpi">
                <span className="crm-kpi__label">Active Team Members</span>
                <strong className="crm-kpi__val">{metrics.teamCount}</strong>
              </div>
            </div>

            <div className="crm-overview__grid">
              <div className="crm-panel">
                <h2 className="crm-panel__title">Priority Tasks</h2>
                <div className="crm-list">
                  {data.tasks.slice(0, 4).map((t) => (
                    <div key={t.id} className="crm-list__row">
                      <span>{t.title}</span>
                      <span className="crm-mono">{t.dueDate}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="crm-panel">
                <h2 className="crm-panel__title">Active Pipeline</h2>
                <div className="crm-list">
                  {data.clients.slice(0, 4).map((c) => (
                    <div key={c.id} className="crm-list__row">
                      <span>{c.name}</span>
                      <span className="crm-mono">{formatINR(c.budget)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'leads' && (
          <div className="crm-panel">
            <div className="crm-panel__head">
              <h2 className="crm-panel__title">Website &amp; Manual Leads</h2>
              <button
                type="button"
                className="crm-btn"
                onClick={fetchSheetLeads}
                disabled={leadsLoading}
              >
                {leadsLoading ? 'Refreshing...' : 'Refresh Sheet'}
              </button>
            </div>

            <div className="crm-form-row">
              <input
                type="text"
                className="crm-input"
                placeholder="Name"
                value={newLead.name}
                onChange={(e) =>
                  setNewLead((p) => ({ ...p, name: e.target.value }))
                }
              />
              <input
                type="text"
                className="crm-input"
                placeholder="Contact"
                value={newLead.contact}
                onChange={(e) =>
                  setNewLead((p) => ({ ...p, contact: e.target.value }))
                }
              />
              <input
                type="text"
                className="crm-input"
                placeholder="Message"
                value={newLead.message}
                onChange={(e) =>
                  setNewLead((p) => ({ ...p, message: e.target.value }))
                }
              />
              <button
                type="button"
                className="crm-btn crm-btn--primary"
                onClick={() => {
                  if (!newLead.name.trim() && !newLead.contact.trim()) return;
                  setData((prev) => ({
                    ...prev,
                    leads: [
                      {
                        id: `manual-${Date.now()}`,
                        ...newLead,
                        source: 'Manual',
                      },
                      ...(prev.leads || []),
                    ],
                  }));
                  setNewLead({ name: '', contact: '', message: '' });
                }}
              >
                Add Lead
              </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  textAlign: 'left',
                  fontSize: '0.9rem',
                }}
              >
                <thead>
                  <tr style={{ color: 'rgba(255,255,255,0.65)' }}>
                    <th style={{ padding: '0.65rem 0.75rem' }}>Name</th>
                    <th style={{ padding: '0.65rem 0.75rem' }}>Contact</th>
                    <th style={{ padding: '0.65rem 0.75rem' }}>Message</th>
                    <th style={{ padding: '0.65rem 0.75rem' }}>Source</th>
                  </tr>
                </thead>
                <tbody>
                  {[...(data.leads || []), ...sheetLeads].map((lead) => (
                    <tr
                      key={lead.id}
                      style={{ backgroundColor: '#0b0b0b' }}
                    >
                      <td style={{ padding: '0.75rem' }}>
                        <strong>{lead.name || '—'}</strong>
                      </td>
                      <td style={{ padding: '0.75rem' }} className="crm-mono">
                        {lead.contact || '—'}
                      </td>
                      <td style={{ padding: '0.75rem' }}>
                        {lead.message || '—'}
                      </td>
                      <td style={{ padding: '0.75rem' }} className="crm-mono">
                        {lead.source || 'Google Sheet'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="crm-panel">
            <div className="crm-panel__head">
              <h2 className="crm-panel__title">Daily Tasks &amp; To-Do Manager</h2>
              <div className="crm-filters">
                {['all', 'pending', 'completed'].map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`crm-filter-btn ${
                      taskFilter === f ? 'crm-filter-btn--active' : ''
                    }`}
                    onClick={() => setTaskFilter(f)}
                  >
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="crm-form-row">
              <input
                type="text"
                className="crm-input"
                placeholder="Task title"
                value={newTask.title}
                onChange={(e) =>
                  setNewTask((p) => ({ ...p, title: e.target.value }))
                }
              />
              <input
                type="date"
                className="crm-input"
                value={newTask.dueDate}
                onChange={(e) =>
                  setNewTask((p) => ({ ...p, dueDate: e.target.value }))
                }
              />
              <select
                className="crm-input"
                value={newTask.priority}
                onChange={(e) =>
                  setNewTask((p) => ({ ...p, priority: e.target.value }))
                }
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
              <input
                type="text"
                className="crm-input"
                placeholder="Assignee"
                value={newTask.assignee}
                onChange={(e) =>
                  setNewTask((p) => ({ ...p, assignee: e.target.value }))
                }
              />
              <input
                type="text"
                className="crm-input"
                placeholder="Client / Project"
                value={newTask.client}
                onChange={(e) =>
                  setNewTask((p) => ({ ...p, client: e.target.value }))
                }
              />
              <button
                type="button"
                className="crm-btn crm-btn--primary"
                onClick={() => {
                  if (!newTask.title.trim()) return;
                  setData((prev) => ({
                    ...prev,
                    tasks: [
                      {
                        id: `t-${Date.now()}`,
                        ...newTask,
                        completed: false,
                      },
                      ...prev.tasks,
                    ],
                  }));
                  setNewTask((p) => ({ ...p, title: '' }));
                }}
              >
                Add Task
              </button>
            </div>

            <div className="crm-list">
              {filteredTasks.map((task) => (
                <div key={task.id} className="crm-item">
                  <label className="crm-item__check">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() =>
                        setData((prev) => ({
                          ...prev,
                          tasks: prev.tasks.map((t) =>
                            t.id === task.id
                              ? { ...t, completed: !t.completed }
                              : t
                          ),
                        }))
                      }
                    />
                    <span className={task.completed ? 'crm-done' : ''}>
                      {task.title}
                    </span>
                  </label>
                  <div className="crm-item__meta">
                    <span>{task.client}</span>
                    <span>{task.assignee}</span>
                    <span>{task.priority}</span>
                    <span className="crm-mono">{task.dueDate}</span>
                    <button
                      type="button"
                      className="crm-delete-btn"
                      onClick={() =>
                        setData((prev) => ({
                          ...prev,
                          tasks: prev.tasks.filter((t) => t.id !== task.id),
                        }))
                      }
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'clients' && (
          <div className="crm-panel">
            <h2 className="crm-panel__title">Client &amp; Project Pipeline</h2>
            <div className="crm-form-row">
              <input
                type="text"
                className="crm-input"
                placeholder="Client / Brand Name"
                value={newClient.name}
                onChange={(e) =>
                  setNewClient((p) => ({ ...p, name: e.target.value }))
                }
              />
              <input
                type="text"
                className="crm-input"
                placeholder="Scope (e.g. Web App, SEO)"
                value={newClient.scope}
                onChange={(e) =>
                  setNewClient((p) => ({ ...p, scope: e.target.value }))
                }
              />
              <select
                className="crm-input"
                value={newClient.status}
                onChange={(e) =>
                  setNewClient((p) => ({ ...p, status: e.target.value }))
                }
              >
                <option value="Active">Active</option>
                <option value="Proposal">Proposal</option>
                <option value="Completed">Completed</option>
              </select>
              <input
                type="number"
                className="crm-input"
                placeholder="Budget (INR)"
                value={newClient.budget}
                onChange={(e) =>
                  setNewClient((p) => ({ ...p, budget: e.target.value }))
                }
              />
              <input
                type="date"
                className="crm-input"
                value={newClient.followUp}
                onChange={(e) =>
                  setNewClient((p) => ({ ...p, followUp: e.target.value }))
                }
              />
              <button
                type="button"
                className="crm-btn crm-btn--primary"
                onClick={() => {
                  if (!newClient.name.trim()) return;
                  setData((prev) => ({
                    ...prev,
                    clients: [
                      {
                        id: `c-${Date.now()}`,
                        ...newClient,
                        budget: Number(newClient.budget || 0),
                      },
                      ...prev.clients,
                    ],
                  }));
                  setNewClient({
                    name: '',
                    scope: '',
                    status: 'Active',
                    budget: '',
                    followUp: '2026-12-24',
                    notes: '',
                  });
                }}
              >
                Add Client
              </button>
            </div>

            <div className="crm-cards-grid">
              {data.clients.map((client) => (
                <article key={client.id} className="crm-card">
                  <div className="crm-card__top">
                    <h3 className="crm-card__title">{client.name}</h3>
                    <span className="crm-mono">{client.status}</span>
                  </div>
                  <p className="crm-card__scope">{client.scope}</p>
                  <p className="crm-card__notes">{client.notes}</p>
                  <div className="crm-card__foot">
                    <strong className="crm-mono">{formatINR(client.budget)}</strong>
                    <span className="crm-mono">Follow-up: {client.followUp}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'ledger' && (
          <div className="crm-panel">
            <div className="crm-panel__head">
              <h2 className="crm-panel__title">
                Money &amp; Cash Ledger (Net: {formatINR(metrics.netCashFlow)})
              </h2>
              <div className="crm-filters">
                {['all', 'incoming', 'outgoing'].map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`crm-filter-btn ${
                      ledgerFilter === f ? 'crm-filter-btn--active' : ''
                    }`}
                    onClick={() => setLedgerFilter(f)}
                  >
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
                <input
                  type="search"
                  className="crm-input crm-input--sm"
                  placeholder="Search ledger..."
                  value={ledgerSearch}
                  onChange={(e) => setLedgerSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="crm-form-row">
              <input
                type="date"
                className="crm-input"
                value={newLedger.date}
                onChange={(e) =>
                  setNewLedger((p) => ({ ...p, date: e.target.value }))
                }
              />
              <select
                className="crm-input"
                value={newLedger.type}
                onChange={(e) =>
                  setNewLedger((p) => ({ ...p, type: e.target.value }))
                }
              >
                <option value="Incoming">Incoming</option>
                <option value="Outgoing">Outgoing</option>
              </select>
              <input
                type="text"
                className="crm-input"
                placeholder="Category"
                value={newLedger.category}
                onChange={(e) =>
                  setNewLedger((p) => ({ ...p, category: e.target.value }))
                }
              />
              <input
                type="text"
                className="crm-input"
                placeholder="Description"
                value={newLedger.description}
                onChange={(e) =>
                  setNewLedger((p) => ({ ...p, description: e.target.value }))
                }
              />
              <input
                type="number"
                className="crm-input"
                placeholder="Amount (INR)"
                value={newLedger.amount}
                onChange={(e) =>
                  setNewLedger((p) => ({ ...p, amount: e.target.value }))
                }
              />
              <button
                type="button"
                className="crm-btn crm-btn--primary"
                onClick={() => {
                  if (!newLedger.description.trim()) return;
                  setData((prev) => ({
                    ...prev,
                    ledger: [
                      {
                        id: `l-${Date.now()}`,
                        ...newLedger,
                        amount: Number(newLedger.amount || 0),
                      },
                      ...prev.ledger,
                    ],
                  }));
                  setNewLedger((p) => ({ ...p, description: '', amount: '' }));
                }}
              >
                Add Entry
              </button>
            </div>

            <div className="crm-list">
              {filteredLedger.map((entry) => (
                <div key={entry.id} className="crm-item">
                  <div>
                    <strong>{entry.description}</strong>
                    <div className="crm-mono">{entry.category} · {entry.date}</div>
                  </div>
                  <div className="crm-item__meta">
                    <span
                      className={
                        entry.type === 'Incoming'
                          ? 'crm-amount-in'
                          : 'crm-amount-out'
                      }
                    >
                      {entry.type === 'Incoming' ? '+' : '-'}
                      {formatINR(entry.amount)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'team' && (
          <div className="crm-panel">
            <h2 className="crm-panel__title">Team &amp; Members Directory</h2>
            <div className="crm-form-row">
              <input
                type="text"
                className="crm-input"
                placeholder="Member Name"
                value={newMember.name}
                onChange={(e) =>
                  setNewMember((p) => ({ ...p, name: e.target.value }))
                }
              />
              <input
                type="text"
                className="crm-input"
                placeholder="Role"
                value={newMember.role}
                onChange={(e) =>
                  setNewMember((p) => ({ ...p, role: e.target.value }))
                }
              />
              <input
                type="text"
                className="crm-input"
                placeholder="Contact"
                value={newMember.contact}
                onChange={(e) =>
                  setNewMember((p) => ({ ...p, contact: e.target.value }))
                }
              />
              <input
                type="text"
                className="crm-input"
                placeholder="Active Assignments"
                value={newMember.assignments}
                onChange={(e) =>
                  setNewMember((p) => ({ ...p, assignments: e.target.value }))
                }
              />
              <input
                type="text"
                className="crm-input"
                placeholder="Payout Note"
                value={newMember.payoutNote}
                onChange={(e) =>
                  setNewMember((p) => ({ ...p, payoutNote: e.target.value }))
                }
              />
              <button
                type="button"
                className="crm-btn crm-btn--primary"
                onClick={() => {
                  if (!newMember.name.trim()) return;
                  setData((prev) => ({
                    ...prev,
                    team: [{ id: `m-${Date.now()}`, ...newMember }, ...prev.team],
                  }));
                  setNewMember({
                    name: '',
                    role: '',
                    contact: '',
                    assignments: '',
                    payoutNote: '',
                  });
                }}
              >
                Add Member
              </button>
            </div>

            <div className="crm-cards-grid">
              {data.team.map((member) => (
                <article key={member.id} className="crm-card">
                  <h3 className="crm-card__title">{member.name}</h3>
                  <p className="crm-card__scope">{member.role}</p>
                  <p className="crm-card__notes">Assignments: {member.assignments}</p>
                  <div className="crm-card__foot">
                    <span className="crm-mono">{member.contact}</span>
                    <span className="crm-mono">{member.payoutNote}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="crm-panel">
            <div className="crm-panel__head">
              <h2 className="crm-panel__title">Studio Notes &amp; Knowledge Base</h2>
              <input
                type="search"
                className="crm-input crm-input--sm"
                placeholder="Search notes..."
                value={noteSearch}
                onChange={(e) => setNoteSearch(e.target.value)}
              />
            </div>

            <div className="crm-notes-editor">
              <input
                type="text"
                className="crm-input"
                placeholder="Note title"
                value={newNote.title}
                onChange={(e) =>
                  setNewNote((p) => ({ ...p, title: e.target.value }))
                }
              />
              <textarea
                className="crm-input crm-textarea"
                placeholder="Write studio SOP, client note, or checklist..."
                rows={3}
                value={newNote.body}
                onChange={(e) =>
                  setNewNote((p) => ({ ...p, body: e.target.value }))
                }
              />
              <button
                type="button"
                className="crm-btn crm-btn--primary"
                onClick={() => {
                  if (!newNote.title.trim()) return;
                  if (editingNoteId) {
                    setData((prev) => ({
                      ...prev,
                      notes: prev.notes.map((n) =>
                        n.id === editingNoteId
                          ? {
                              ...n,
                              title: newNote.title,
                              body: newNote.body,
                              updatedAt: new Date().toISOString().slice(0, 10),
                            }
                          : n
                      ),
                    }));
                    setEditingNoteId(null);
                  } else {
                    setData((prev) => ({
                      ...prev,
                      notes: [
                        {
                          id: `n-${Date.now()}`,
                          title: newNote.title,
                          body: newNote.body,
                          updatedAt: new Date().toISOString().slice(0, 10),
                        },
                        ...prev.notes,
                      ],
                    }));
                  }
                  setNewNote({ title: '', body: '' });
                }}
              >
                {editingNoteId ? 'Save Note' : 'Add Note'}
              </button>
            </div>

            <div className="crm-cards-grid">
              {filteredNotes.map((note) => (
                <article key={note.id} className="crm-card">
                  <div className="crm-card__top">
                    <h3 className="crm-card__title">{note.title}</h3>
                    <span className="crm-mono">{note.updatedAt}</span>
                  </div>
                  <p className="crm-card__notes">{note.body}</p>
                  <div className="crm-card__foot">
                    <button
                      type="button"
                      className="crm-filter-btn"
                      onClick={() => {
                        setEditingNoteId(note.id);
                        setNewNote({ title: note.title, body: note.body });
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="crm-delete-btn"
                      onClick={() =>
                        setData((prev) => ({
                          ...prev,
                          notes: prev.notes.filter((n) => n.id !== note.id),
                        }))
                      }
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
