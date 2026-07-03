import React, { useState } from 'react';
import HelpTooltip from '../components/HelpTooltip';
import ApiCallDisplay from '../components/ApiCallDisplay';
import { atlasRequest, API_DOCS } from '../utils/api';

export default function Alerts({ credentials }) {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [endpoint, setEndpoint] = useState('');
  const [method, setMethod] = useState('');
  const [requestBody, setRequestBody] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [alertConfig, setAlertConfig] = useState(JSON.stringify({
    eventTypeName: 'OUTSIDE_METRIC_THRESHOLD',
    enabled: true,
    metricThreshold: {
      metricName: 'NORMALIZED_SYSTEM_CPU_USER',
      operator: 'GREATER_THAN',
      threshold: 80,
      units: 'RAW',
      mode: 'AVERAGE'
    },
    notifications: [{
      typeName: 'GROUP',
      intervalMin: 5,
      delayMin: 0,
      smsEnabled: false,
      emailEnabled: true
    }]
  }, null, 2));

  const getAlerts = async () => {
    setLoading(true);
    const ep = `/groups/${credentials.projectId}/alerts`;
    setMethod('GET');
    setEndpoint(ep);
    setRequestBody(null);
    setResponse(null);

    const result = await atlasRequest({
      ...credentials,
      method: 'GET',
      endpoint: ep
    });

    setResponse(result);
    setLoading(false);
  };

  const getAlertConfigs = async () => {
    setLoading(true);
    const ep = `/groups/${credentials.projectId}/alertConfigs`;
    setMethod('GET');
    setEndpoint(ep);
    setRequestBody(null);
    setResponse(null);

    const result = await atlasRequest({
      ...credentials,
      method: 'GET',
      endpoint: ep
    });

    setResponse(result);
    setLoading(false);
  };

  const createAlertConfig = async () => {
    let body;
    try {
      body = JSON.parse(alertConfig);
    } catch (e) {
      alert('Invalid JSON configuration');
      return;
    }

    const confirmed = window.confirm('Are you sure you want to create this alert configuration?');
    if (!confirmed) return;

    setLoading(true);
    const ep = `/groups/${credentials.projectId}/alertConfigs`;
    setMethod('POST');
    setEndpoint(ep);
    setRequestBody(body);
    setResponse(null);

    const result = await atlasRequest({
      ...credentials,
      method: 'POST',
      endpoint: ep,
      body
    });

    setResponse(result);
    setLoading(false);
    setShowCreateForm(false);
  };

  const acknowledgeAlert = async (alertId) => {
    setLoading(true);
    const ep = `/groups/${credentials.projectId}/alerts/${alertId}`;
    const body = {
      acknowledgedUntil: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      acknowledgementComment: 'Acknowledged via Atlas API Showcase'
    };
    setMethod('PATCH');
    setEndpoint(ep);
    setRequestBody(body);
    setResponse(null);

    const result = await atlasRequest({
      ...credentials,
      method: 'PATCH',
      endpoint: ep,
      body
    });

    setResponse(result);
    setLoading(false);
  };

  const alertTemplates = [
    {
      name: 'High CPU Usage',
      config: {
        eventTypeName: 'OUTSIDE_METRIC_THRESHOLD',
        enabled: true,
        metricThreshold: { metricName: 'NORMALIZED_SYSTEM_CPU_USER', operator: 'GREATER_THAN', threshold: 80, units: 'RAW', mode: 'AVERAGE' },
        notifications: [{ typeName: 'GROUP', intervalMin: 5, delayMin: 0, emailEnabled: true }]
      }
    },
    {
      name: 'High Disk Usage',
      config: {
        eventTypeName: 'OUTSIDE_METRIC_THRESHOLD',
        enabled: true,
        metricThreshold: { metricName: 'DISK_PARTITION_SPACE_USED_DATA', operator: 'GREATER_THAN', threshold: 80, units: 'RAW', mode: 'AVERAGE' },
        notifications: [{ typeName: 'GROUP', intervalMin: 5, delayMin: 0, emailEnabled: true }]
      }
    },
    {
      name: 'High Connection Count',
      config: {
        eventTypeName: 'OUTSIDE_METRIC_THRESHOLD',
        enabled: true,
        metricThreshold: { metricName: 'CONNECTIONS', operator: 'GREATER_THAN', threshold: 500, units: 'RAW', mode: 'AVERAGE' },
        notifications: [{ typeName: 'GROUP', intervalMin: 5, delayMin: 0, emailEnabled: true }]
      }
    },
    {
      name: 'Replication Lag',
      config: {
        eventTypeName: 'OUTSIDE_METRIC_THRESHOLD',
        enabled: true,
        metricThreshold: { metricName: 'OPLOG_SLAVE_LAG_MASTER_TIME', operator: 'GREATER_THAN', threshold: 60, units: 'SECONDS', mode: 'AVERAGE' },
        notifications: [{ typeName: 'GROUP', intervalMin: 5, delayMin: 0, emailEnabled: true }]
      }
    }
  ];

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-mongodb-gray-900">Alerts</h2>
          <p className="text-mongodb-gray-500 mt-1">View, manage, and configure alert rules</p>
        </div>
        <HelpTooltip
          title="Alerts API"
          content="The Alerts API allows you to view active alerts, acknowledge them, and manage alert configurations. Alert configurations define the conditions that trigger notifications (e.g., high CPU, disk usage, replication lag)."
          docLink={API_DOCS.alerts}
        />
      </div>

      {/* Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">Operations</h3>
        <div className="flex flex-wrap gap-3">
          <button onClick={getAlerts} className="btn-primary" disabled={loading || !credentials.projectId}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            View Active Alerts
          </button>

          <button onClick={getAlertConfigs} className="btn-secondary" disabled={loading || !credentials.projectId}>
            View Alert Configurations
          </button>

          <button 
            onClick={() => setShowCreateForm(!showCreateForm)} 
            className="btn-secondary"
            disabled={!credentials.projectId}
          >
            Create Alert Config
          </button>
        </div>

        {!credentials.projectId && (
          <p className="mt-3 text-sm text-yellow-600">⚠️ Please set a Project ID in Settings first</p>
        )}
      </div>

      {/* Create Alert Form */}
      {showCreateForm && (
        <div className="card mt-4 animate-fadeIn">
          <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">Create Alert Configuration</h3>
          
          {/* Quick Templates */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-mongodb-gray-700 mb-2">Quick Templates</label>
            <div className="flex flex-wrap gap-2">
              {alertTemplates.map((template) => (
                <button
                  key={template.name}
                  onClick={() => setAlertConfig(JSON.stringify(template.config, null, 2))}
                  className="text-xs px-3 py-1.5 bg-mongodb-gray-100 text-mongodb-gray-700 rounded-lg hover:bg-mongodb-green hover:text-mongodb-forest transition-colors"
                >
                  {template.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-mongodb-gray-700 mb-1.5">
              Alert Configuration (JSON)
            </label>
            <textarea
              className="input-field font-mono text-sm h-48"
              value={alertConfig}
              onChange={(e) => setAlertConfig(e.target.value)}
            />
          </div>

          <div className="flex gap-3">
            <button onClick={createAlertConfig} className="btn-primary" disabled={loading}>
              Create Alert Config
            </button>
            <button onClick={() => setShowCreateForm(false)} className="btn-secondary">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Active Alerts List */}
      {response?.data?.results && method === 'GET' && endpoint.includes('/alerts') && !endpoint.includes('alertConfigs') && (
        <div className="card mt-4">
          <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">
            Active Alerts ({response.data.results.length})
          </h3>
          <div className="space-y-2">
            {response.data.results.length === 0 ? (
              <p className="text-mongodb-gray-500 text-sm">No active alerts 🎉</p>
            ) : (
              response.data.results.map((alert, idx) => (
                <div key={alert.id || idx} className="p-4 border border-mongodb-gray-200 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                          alert.status === 'OPEN' ? 'bg-red-100 text-red-700' :
                          alert.status === 'TRACKING' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {alert.status}
                        </span>
                        <span className="text-sm font-medium text-mongodb-gray-900">
                          {alert.eventTypeName}
                        </span>
                      </div>
                      <p className="text-xs text-mongodb-gray-500">
                        {alert.clusterName && `Cluster: ${alert.clusterName} • `}
                        Created: {new Date(alert.created).toLocaleString()}
                      </p>
                    </div>
                    {alert.status === 'OPEN' && (
                      <button
                        onClick={() => acknowledgeAlert(alert.id)}
                        className="text-xs btn-secondary"
                        disabled={loading}
                      >
                        Acknowledge
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* API Call Display */}
      <ApiCallDisplay
        method={method}
        endpoint={endpoint}
        requestBody={requestBody}
        response={response}
        loading={loading}
      />
    </div>
  );
}
