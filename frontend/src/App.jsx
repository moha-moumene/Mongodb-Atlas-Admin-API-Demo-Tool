import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Settings from './pages/Settings';
import Projects from './pages/Projects';
import Clusters from './pages/Clusters';
import ActivityFeed from './pages/ActivityFeed';
import Alerts from './pages/Alerts';
import PerformanceAdvisor from './pages/PerformanceAdvisor';
import Billing from './pages/Billing';
import AutoScaling from './pages/AutoScaling';

export default function App() {
  const [activeTab, setActiveTab] = useState('settings');
  const [isConnected, setIsConnected] = useState(false);
  const [credentials, setCredentials] = useState({
    publicKey: '',
    privateKey: '',
    orgId: '',
    projectId: ''
  });
  const [settingsSaved, setSettingsSaved] = useState(false);

  // Load saved settings from config.json on mount
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const res = await fetch('/api/settings/load');
        const data = await res.json();
        if (data.success && data.data) {
          setCredentials(data.data);
          setSettingsSaved(true);
        }
      } catch (e) {
        // Backend not available yet, ignore
      }
    };
    loadSettings();
  }, []);

  const saveSettings = async () => {
    try {
      const res = await fetch('/api/settings/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      const data = await res.json();
      if (data.success) {
        setSettingsSaved(true);
        return true;
      }
    } catch (e) {
      // ignore
    }
    return false;
  };

  const clearSettings = async () => {
    try {
      await fetch('/api/settings/clear', { method: 'DELETE' });
      setSettingsSaved(false);
    } catch (e) {
      // ignore
    }
  };

  const renderPage = () => {
    switch (activeTab) {
      case 'settings':
        return (
          <Settings 
            credentials={credentials} 
            setCredentials={setCredentials} 
            setIsConnected={setIsConnected}
            saveSettings={saveSettings}
            clearSettings={clearSettings}
            settingsSaved={settingsSaved}
          />
        );
      case 'projects':
        return <Projects credentials={credentials} />;
      case 'clusters':
        return <Clusters credentials={credentials} />;
      case 'activity':
        return <ActivityFeed credentials={credentials} />;
      case 'alerts':
        return <Alerts credentials={credentials} />;
      case 'performance':
        return <PerformanceAdvisor credentials={credentials} />;
      case 'billing':
        return <Billing credentials={credentials} />;
      case 'autoscaling':
        return <AutoScaling credentials={credentials} />;
      default:
        return (
          <Settings 
            credentials={credentials} 
            setCredentials={setCredentials} 
            setIsConnected={setIsConnected}
            saveSettings={saveSettings}
            clearSettings={clearSettings}
            settingsSaved={settingsSaved}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-mongodb-lavender">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} isConnected={isConnected} />
      
      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-5xl mx-auto">
          {/* Not connected warning */}
          {!isConnected && activeTab !== 'settings' && (
            <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center gap-3">
              <svg className="w-5 h-5 text-yellow-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <div>
                <p className="text-sm font-medium text-yellow-800">API not configured</p>
                <p className="text-xs text-yellow-600">Please go to Settings to configure your API credentials and test the connection.</p>
              </div>
              <button
                onClick={() => setActiveTab('settings')}
                className="ml-auto text-xs font-medium text-yellow-700 hover:text-yellow-900 underline"
              >
                Go to Settings
              </button>
            </div>
          )}

          {renderPage()}
        </div>
      </main>
    </div>
  );
}
