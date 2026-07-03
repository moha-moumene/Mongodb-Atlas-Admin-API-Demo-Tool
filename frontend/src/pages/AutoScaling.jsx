import React, { useState } from 'react';
import HelpTooltip from '../components/HelpTooltip';
import ApiCallDisplay from '../components/ApiCallDisplay';
import { atlasRequest, API_DOCS } from '../utils/api';

export default function AutoScaling({ credentials }) {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [endpoint, setEndpoint] = useState('');
  const [method, setMethod] = useState('');
  const [requestBody, setRequestBody] = useState(null);
  const [clusterName, setClusterName] = useState('');
  const [clusters, setClusters] = useState([]);
  const [autoScaleConfig, setAutoScaleConfig] = useState({
    computeEnabled: true,
    computeScaleDownEnabled: true,
    computeMinInstanceSize: 'M10',
    computeMaxInstanceSize: 'M40',
    diskGBEnabled: true
  });

  const listClusters = async () => {
    setLoading(true);
    const ep = `/groups/${credentials.projectId}/clusters`;
    setMethod('GET');
    setEndpoint(ep);
    setRequestBody(null);
    setResponse(null);

    const result = await atlasRequest({
      ...credentials,
      method: 'GET',
      endpoint: ep
    });

    if (result.data?.results) {
      setClusters(result.data.results);
    }
    setResponse(result);
    setLoading(false);
  };

  const getClusterConfig = async (name) => {
    setClusterName(name);
    setLoading(true);
    const ep = `/groups/${credentials.projectId}/clusters/${name}`;
    setMethod('GET');
    setEndpoint(ep);
    setRequestBody(null);
    setResponse(null);

    const result = await atlasRequest({
      ...credentials,
      method: 'GET',
      endpoint: ep
    });

    // Extract auto-scaling config from response
    if (result.data) {
      const replicationSpec = result.data.replicationSpecs?.[0];
      const regionConfig = replicationSpec?.regionConfigs?.[0];
      if (regionConfig?.autoScaling) {
        setAutoScaleConfig({
          computeEnabled: regionConfig.autoScaling.compute?.enabled || false,
          computeScaleDownEnabled: regionConfig.autoScaling.compute?.scaleDownEnabled || false,
          computeMinInstanceSize: regionConfig.autoScaling.compute?.minInstanceSize || 'M10',
          computeMaxInstanceSize: regionConfig.autoScaling.compute?.maxInstanceSize || 'M40',
          diskGBEnabled: regionConfig.autoScaling.diskGB?.enabled || false
        });
      }
    }

    setResponse(result);
    setLoading(false);
  };

  const updateAutoScaling = async () => {
    if (!clusterName) {
      alert('Please select a cluster first');
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to update auto-scaling settings for cluster "${clusterName}"?`
    );
    if (!confirmed) return;

    setLoading(true);
    const ep = `/groups/${credentials.projectId}/clusters/${clusterName}`;
    setMethod('PATCH');
    setEndpoint(ep);

    const body = {
      replicationSpecs: [{
        regionConfigs: [{
          autoScaling: {
            compute: {
              enabled: autoScaleConfig.computeEnabled,
              scaleDownEnabled: autoScaleConfig.computeScaleDownEnabled,
              minInstanceSize: autoScaleConfig.computeMinInstanceSize,
              maxInstanceSize: autoScaleConfig.computeMaxInstanceSize
            },
            diskGB: {
              enabled: autoScaleConfig.diskGBEnabled
            }
          }
        }]
      }]
    };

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

  const instanceSizes = ['M10', 'M20', 'M30', 'M40', 'M50', 'M60', 'M80', 'M140', 'M200', 'M300'];

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-mongodb-gray-900">Auto-Scaling</h2>
          <p className="text-mongodb-gray-500 mt-1">Configure compute and storage auto-scaling for clusters</p>
        </div>
        <HelpTooltip
          title="Auto-Scaling Configuration"
          content="Atlas auto-scaling automatically adjusts your cluster tier (compute) and storage based on workload demands. Compute auto-scaling can scale both up and down between a min and max instance size. Disk auto-scaling increases storage when disk usage exceeds a threshold. This is configured via the PATCH /clusters endpoint."
          docLink={API_DOCS.autoScaling}
        />
      </div>

      {/* Cluster Selection */}
      <div className="card">
        <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">Select Cluster</h3>
        
        <div className="flex gap-3 mb-4">
          <input
            type="text"
            className="input-field flex-1"
            placeholder="Enter cluster name or use the button to list clusters"
            value={clusterName}
            onChange={(e) => setClusterName(e.target.value)}
          />
          <button onClick={listClusters} className="btn-secondary whitespace-nowrap" disabled={loading || !credentials.projectId}>
            List Clusters
          </button>
          {clusterName && (
            <button onClick={() => getClusterConfig(clusterName)} className="btn-primary whitespace-nowrap" disabled={loading}>
              Get Config
            </button>
          )}
        </div>

        {/* Cluster Quick Select */}
        {clusters.length > 0 && (
          <div className="mb-4">
            <label className="block text-sm font-medium text-mongodb-gray-700 mb-2">Available Clusters</label>
            <div className="flex flex-wrap gap-2">
              {clusters.map(cluster => (
                <button
                  key={cluster.name}
                  onClick={() => getClusterConfig(cluster.name)}
                  className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${
                    clusterName === cluster.name 
                      ? 'bg-mongodb-green text-mongodb-forest font-medium'
                      : 'bg-mongodb-gray-100 text-mongodb-gray-700 hover:bg-mongodb-gray-200'
                  }`}
                >
                  {cluster.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {!credentials.projectId && (
          <p className="mt-3 text-sm text-yellow-600">⚠️ Please set a Project ID in Settings first</p>
        )}
      </div>

      {/* Auto-Scaling Configuration */}
      <div className="card mt-4">
        <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">Auto-Scaling Settings</h3>
        
        {/* Compute Auto-Scaling */}
        <div className="border border-mongodb-gray-200 rounded-lg p-4 mb-4">
          <h4 className="font-medium text-mongodb-gray-900 mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-mongodb-darkGreen" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Compute Auto-Scaling
          </h4>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-mongodb-gray-700">Enable Compute Auto-Scaling</p>
                <p className="text-xs text-mongodb-gray-500">Automatically scale up when resources are constrained</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoScaleConfig.computeEnabled}
                  onChange={(e) => setAutoScaleConfig({ ...autoScaleConfig, computeEnabled: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-mongodb-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-mongodb-green"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-mongodb-gray-700">Enable Scale Down</p>
                <p className="text-xs text-mongodb-gray-500">Also scale down when resources are underutilized</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoScaleConfig.computeScaleDownEnabled}
                  onChange={(e) => setAutoScaleConfig({ ...autoScaleConfig, computeScaleDownEnabled: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-mongodb-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-mongodb-green"></div>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-mongodb-gray-700 mb-1.5">Min Instance Size</label>
                <select
                  className="input-field"
                  value={autoScaleConfig.computeMinInstanceSize}
                  onChange={(e) => setAutoScaleConfig({ ...autoScaleConfig, computeMinInstanceSize: e.target.value })}
                >
                  {instanceSizes.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-mongodb-gray-700 mb-1.5">Max Instance Size</label>
                <select
                  className="input-field"
                  value={autoScaleConfig.computeMaxInstanceSize}
                  onChange={(e) => setAutoScaleConfig({ ...autoScaleConfig, computeMaxInstanceSize: e.target.value })}
                >
                  {instanceSizes.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
                {['M40', 'M50', 'M60', 'M80', 'M140', 'M200', 'M300'].includes(autoScaleConfig.computeMaxInstanceSize) && (
                  <p className="text-xs text-yellow-600 mt-1">⚠️ High-cost tier selected as max</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Disk Auto-Scaling */}
        <div className="border border-mongodb-gray-200 rounded-lg p-4 mb-4">
          <h4 className="font-medium text-mongodb-gray-900 mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-mongodb-darkGreen" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
            </svg>
            Disk Auto-Scaling
          </h4>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-mongodb-gray-700">Enable Disk Auto-Scaling</p>
              <p className="text-xs text-mongodb-gray-500">Automatically increase storage when disk usage exceeds 90%</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={autoScaleConfig.diskGBEnabled}
                onChange={(e) => setAutoScaleConfig({ ...autoScaleConfig, diskGBEnabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-mongodb-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-mongodb-green"></div>
            </label>
          </div>
        </div>

        {/* Apply Button */}
        <div className="flex gap-3">
          <button
            onClick={updateAutoScaling}
            disabled={!clusterName || loading}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Apply Auto-Scaling Configuration
          </button>
        </div>

        <div className="mt-4 p-3 bg-mongodb-gray-100 rounded-lg">
          <p className="text-xs text-mongodb-gray-500 font-mono">
            <span className="badge-method-patch mr-2">PATCH</span>
            /groups/{'{groupId}'}/clusters/{'{clusterName}'} — Update cluster with auto-scaling settings
          </p>
        </div>
      </div>

      {/* Info Box */}
      <div className="card mt-4 border-l-4 border-l-mongodb-green">
        <h4 className="font-medium text-mongodb-gray-900 mb-2">How Auto-Scaling Works</h4>
        <ul className="space-y-2 text-sm text-mongodb-gray-600">
          <li className="flex items-start gap-2">
            <span className="text-mongodb-green font-bold">↑</span>
            <span><strong>Scale Up:</strong> Atlas monitors CPU, memory, and IOPS. When utilization exceeds thresholds consistently, it scales up to the next tier.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-mongodb-green font-bold">↓</span>
            <span><strong>Scale Down:</strong> When enabled, Atlas scales down after detecting sustained low utilization (72-hour cool-down period).</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-mongodb-green font-bold">💾</span>
            <span><strong>Disk Auto-Scaling:</strong> Storage increases automatically when disk usage reaches 90%. Note: disk never scales down.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-mongodb-green font-bold">⚡</span>
            <span><strong>No downtime:</strong> Scaling operations use rolling restarts, so there is no downtime for your application.</span>
          </li>
        </ul>
      </div>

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
