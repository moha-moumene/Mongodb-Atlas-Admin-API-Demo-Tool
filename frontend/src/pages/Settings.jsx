import React, { useState } from 'react';
import HelpTooltip from '../components/HelpTooltip';
import ApiCallDisplay from '../components/ApiCallDisplay';
import { atlasRequest, API_DOCS } from '../utils/api';

export default function Settings({ credentials, setCredentials, setIsConnected, saveSettings, clearSettings, settingsSaved }) {
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [showPrivateKey, setShowPrivateKey] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);

    try {
      const result = await atlasRequest({
        ...credentials,
        method: 'GET',
        endpoint: '/groups'
      });

      if (result.status >= 200 && result.status < 300) {
        setIsConnected(true);
        setTestResult({ success: true, data: result });
      } else {
        setIsConnected(false);
        setTestResult({ success: false, data: result });
      }
    } catch (error) {
      setIsConnected(false);
      setTestResult({ success: false, data: { error: error.message } });
    }

    setTesting(false);
  };

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-mongodb-gray-900">Settings</h2>
          <p className="text-mongodb-gray-500 mt-1">Configure your Atlas API authentication</p>
        </div>
        <HelpTooltip
          title="API Authentication"
          content="MongoDB Atlas uses Digest Authentication with API keys. You need a Public Key (username) and Private Key (password) that you can generate from the Atlas UI under Organization Settings > API Keys or Project Settings > API Keys."
          docLink={API_DOCS.authentication}
        />
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">API Credentials</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-mongodb-gray-700 mb-1.5">
              Public API Key
            </label>
            <input
              type="text"
              className="input-field font-mono"
              placeholder="e.g., abcdefgh"
              value={credentials.publicKey}
              onChange={(e) => setCredentials({ ...credentials, publicKey: e.target.value })}
            />
            <p className="text-xs text-mongodb-gray-400 mt-1">Your Atlas API public key (acts as username)</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-mongodb-gray-700 mb-1.5">
              Private API Key
            </label>
            <div className="relative">
              <input
                type={showPrivateKey ? 'text' : 'password'}
                className="input-field font-mono pr-10"
                placeholder="Your private API key"
                value={credentials.privateKey}
                onChange={(e) => setCredentials({ ...credentials, privateKey: e.target.value })}
              />
              <button
                onClick={() => setShowPrivateKey(!showPrivateKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-mongodb-gray-400 hover:text-mongodb-gray-700"
              >
                {showPrivateKey ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
            <p className="text-xs text-mongodb-gray-400 mt-1">Your Atlas API private key (acts as password)</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-mongodb-gray-700 mb-1.5">
              Organization ID
            </label>
            <input
              type="text"
              className="input-field font-mono"
              placeholder="e.g., 5f1234567890abcdef123456"
              value={credentials.orgId}
              onChange={(e) => setCredentials({ ...credentials, orgId: e.target.value })}
            />
            <p className="text-xs text-mongodb-gray-400 mt-1">Found in Organization Settings</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-mongodb-gray-700 mb-1.5">
              Project ID (Group ID)
            </label>
            <input
              type="text"
              className="input-field font-mono"
              placeholder="e.g., 5f1234567890abcdef654321"
              value={credentials.projectId}
              onChange={(e) => setCredentials({ ...credentials, projectId: e.target.value })}
            />
            <p className="text-xs text-mongodb-gray-400 mt-1">Found in Project Settings (also called Group ID in the API)</p>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <button
            onClick={handleTest}
            disabled={!credentials.publicKey || !credentials.privateKey || testing}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {testing ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Testing...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Test Connection
              </>
            )}
          </button>

          {testResult && (
            <div className={`flex items-center gap-2 text-sm ${testResult.success ? 'text-green-600' : 'text-red-600'}`}>
              {testResult.success ? (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Connected successfully!
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Connection failed. Check your credentials.
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Save Settings */}
      <div className="card mt-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-mongodb-gray-900">Remember Settings</h3>
            <p className="text-sm text-mongodb-gray-500 mt-1">
              Save credentials locally in <code className="text-xs bg-mongodb-gray-100 px-1.5 py-0.5 rounded font-mono">config.json</code> (gitignored — won't be shared if you push this repo)
            </p>
          </div>
          {settingsSaved && (
            <span className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-medium flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Saved
            </span>
          )}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <button
            onClick={async () => {
              const success = await saveSettings();
              if (success) {
                setSaveMessage('Settings saved to config.json ✓');
                setTimeout(() => setSaveMessage(''), 3000);
              }
            }}
            disabled={!credentials.publicKey}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
            </svg>
            Save Settings
          </button>
          {settingsSaved && (
            <button
              onClick={async () => {
                await clearSettings();
                setSaveMessage('Settings cleared');
                setTimeout(() => setSaveMessage(''), 3000);
              }}
              className="btn-danger"
            >
              Clear Saved Settings
            </button>
          )}
          {saveMessage && (
            <span className="text-sm text-mongodb-darkGreen font-medium">{saveMessage}</span>
          )}
        </div>
        <p className="text-xs text-mongodb-gray-400 mt-3">
          💡 The file <code className="font-mono">config.json</code> is listed in <code className="font-mono">.gitignore</code>, so your credentials will never be committed to version control.
        </p>
      </div>

      {/* Test Result Display */}
      {testResult && (
        <ApiCallDisplay
          method="GET"
          endpoint="/groups"
          response={testResult.data}
          loading={testing}
        />
      )}

      {/* Info Card */}
      <div className="card mt-6">
        <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-3">How to get API Keys</h3>
        <ol className="space-y-3 text-sm text-mongodb-gray-600">
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-mongodb-green text-mongodb-forest font-bold text-xs flex items-center justify-center">1</span>
            <span>Go to your MongoDB Atlas Organization Settings</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-mongodb-green text-mongodb-forest font-bold text-xs flex items-center justify-center">2</span>
            <span>Navigate to <strong>Access Manager → API Keys</strong></span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-mongodb-green text-mongodb-forest font-bold text-xs flex items-center justify-center">3</span>
            <span>Click <strong>Create API Key</strong> and assign the appropriate role (Organization Read Only for read access, Organization Owner for full access)</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-mongodb-green text-mongodb-forest font-bold text-xs flex items-center justify-center">4</span>
            <span>Copy the <strong>Public Key</strong> and <strong>Private Key</strong> (private key is shown only once!)</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-mongodb-green text-mongodb-forest font-bold text-xs flex items-center justify-center">5</span>
            <span>Add your IP address to the API Access List</span>
          </li>
        </ol>
        <a
          href={API_DOCS.authentication}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-mongodb-darkGreen hover:text-mongodb-green text-sm font-medium transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          Full documentation on API Access
        </a>
      </div>
    </div>
  );
}
