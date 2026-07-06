import { useEffect, useMemo, useState } from 'react';

const defaultAuth = { token: null, user: null };

const mockUsers = [
  { id: 'admin1', username: 'admin', password: 'admin123', role: 'admin' },
  { id: 'student1', username: 'student', password: 'student123', role: 'student' },
  { id: 'employee1', username: 'employee', password: 'employee123', role: 'employee' }
];

const mockAllUsers = [
  { id: 'admin1', username: 'admin', role: 'admin' },
  { id: 'student1', username: 'student', role: 'student' },
  { id: 'employee1', username: 'employee', role: 'employee' }
];

const navItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'upload', label: 'Upload' },
  { id: 'admin', label: 'Admin Panel' }
];

function App() {
  const [auth, setAuth] = useState(defaultAuth);
  const [loginState, setLoginState] = useState({ username: '', password: '' });
  const [message, setMessage] = useState('');
  const [files, setFiles] = useState({ resume: null, certificate: null });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [adminUsers, setAdminUsers] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('ims_auth');
    if (saved) {
      setAuth(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('ims_auth', JSON.stringify(auth));
  }, [auth]);

  const role = auth.user?.role;
  const tabs = useMemo(() => {
    const allowed = ['dashboard', 'upload'];
    if (role === 'admin') allowed.push('admin');
    if (!allowed.includes(activeTab)) {
      setActiveTab('dashboard');
    }
    return navItems.filter((item) => allowed.includes(item.id));
  }, [role, activeTab]);

  const handleLogin = (event) => {
    event.preventDefault();
    const user = mockUsers.find((u) => u.username === loginState.username && u.password === loginState.password);
    if (!user) {
      setMessage('Invalid credentials. Try admin/admin123, student/student123, or employee/employee123');
      return;
    }
    setAuth({
      token: user.id,
      user: { id: user.id, username: user.username, role: user.role }
    });
    setMessage('Login successful!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleLogout = () => {
    setAuth(defaultAuth);
    setFiles({ resume: null, certificate: null });
    setActiveTab('dashboard');
    setMessage('Logged out successfully.');
    setTimeout(() => setMessage(''), 3000);
  };

  const uploadFile = (field) => {
    if (!files[field]) {
      setMessage(`Select a ${field} before uploading.`);
      return;
    }
    if (role !== 'student' && role !== 'employee') {
      setMessage('Only students and employees can upload files.');
      return;
    }
    const newFile = {
      id: Date.now(),
      name: files[field].name,
      type: field,
      size: files[field].size,
      uploadedBy: auth.user.username,
      uploadedAt: new Date().toLocaleString()
    };
    setUploadedFiles([...uploadedFiles, newFile]);
    setMessage(`${field.charAt(0).toUpperCase() + field.slice(1)} uploaded successfully!`);
    setFiles({ ...files, [field]: null });
    setTimeout(() => setMessage(''), 3000);
  };

  const loadAdminUsers = () => {
    setAdminUsers(mockAllUsers);
  };

  if (!auth.token) {
    return (
      <div className="app-shell">
        <h1>Internship Management System</h1>
        <p>Frontend Only Demo</p>
        <p style={{ fontSize: '0.9rem', color: '#64748b' }}>Demo credentials: admin/admin123, student/student123, employee/employee123</p>
        {message && <div className="alert">{message}</div>}
        <form onSubmit={handleLogin} className="card">
          <label>Username</label>
          <input
            value={loginState.username}
            onChange={(e) => setLoginState({ ...loginState, username: e.target.value })}
            placeholder="Enter username"
            autoComplete="username"
          />
          <label>Password</label>
          <input
            value={loginState.password}
            onChange={(e) => setLoginState({ ...loginState, password: e.target.value })}
            type="password"
            placeholder="Enter password"
            autoComplete="password"
          />
          <button type="submit">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <div>
          <h1>Welcome, {auth.user.username}</h1>
          <p>Role: <strong>{auth.user.role}</strong></p>
        </div>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <nav>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={activeTab === tab.id ? 'active' : ''}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {message && <div className="alert">{message}</div>}

      {activeTab === 'dashboard' && (
        <section className="card">
          <h2>Dashboard</h2>
          <p>Welcome to the Internship Management System ({role} view).</p>
          {role === 'student' && (
            <div>
              <p>As a student, you can:</p>
              <ul>
                <li>Upload your resume and certificates</li>
                <li>Manage your profile documents</li>
                <li>View your submission history</li>
              </ul>
            </div>
          )}
          {role === 'employee' && (
            <div>
              <p>As an employee, you can:</p>
              <ul>
                <li>Upload work certificates and credentials</li>
                <li>Manage your professional documents</li>
                <li>Track your document submissions</li>
              </ul>
            </div>
          )}
          {role === 'admin' && (
            <div>
              <p>As an admin, you can:</p>
              <ul>
                <li>View all system users</li>
                <li>Monitor file uploads</li>
                <li>Manage system access and permissions</li>
              </ul>
            </div>
          )}
        </section>
      )}

      {activeTab === 'upload' && (
        <section className="card upload-block">
          <h2>Upload Files</h2>
          <div>
            <label>Resume*</label>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setFiles({ ...files, resume: e.target.files?.[0] })}
            />
            <small style={{ color: '#64748b' }}>
              {files.resume ? `Selected: ${files.resume.name}` : 'Choose a PDF or DOC file'}
            </small>
            <button onClick={() => uploadFile('resume')} style={{ marginTop: '0.75rem' }}>
              Upload Resume
            </button>
          </div>
          <div style={{ marginTop: '1.5rem' }}>
            <label>Certificate*</label>
            <input
              type="file"
              accept=".pdf,.jpg,.png"
              onChange={(e) => setFiles({ ...files, certificate: e.target.files?.[0] })}
            />
            <small style={{ color: '#64748b' }}>
              {files.certificate ? `Selected: ${files.certificate.name}` : 'Choose a PDF, JPG or PNG file'}
            </small>
            <button onClick={() => uploadFile('certificate')} style={{ marginTop: '0.75rem' }}>
              Upload Certificate
            </button>
          </div>
        </section>
      )}

      {activeTab === 'upload' && uploadedFiles.length > 0 && (
        <section className="card">
          <h2>Uploaded Files</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #cbd5e1' }}>
                <th style={{ padding: '0.5rem', textAlign: 'left' }}>File Name</th>
                <th style={{ padding: '0.5rem', textAlign: 'left' }}>Type</th>
                <th style={{ padding: '0.5rem', textAlign: 'left' }}>Size</th>
                <th style={{ padding: '0.5rem', textAlign: 'left' }}>Uploaded</th>
              </tr>
            </thead>
            <tbody>
              {uploadedFiles.map((file) => (
                <tr key={file.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '0.5rem' }}>{file.name}</td>
                  <td style={{ padding: '0.5rem' }}>{file.type}</td>
                  <td style={{ padding: '0.5rem' }}>{(file.size / 1024).toFixed(2)} KB</td>
                  <td style={{ padding: '0.5rem' }}>{file.uploadedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {activeTab === 'admin' && role === 'admin' && (
        <section className="card">
          <h2>Admin Panel</h2>
          <button onClick={loadAdminUsers} style={{ marginBottom: '1rem' }}>
            Load All Users
          </button>
          {adminUsers.length > 0 ? (
            <>
              <p>Registered users ({adminUsers.length}):</p>
              <ul>
                {adminUsers.map((user) => (
                  <li key={user.id}>
                    {user.username} — <strong>{user.role}</strong>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p>Click the "Load All Users" button to view registered users.</p>
          )}
        </section>
      )}
    </div>
  );
}

export default App;
