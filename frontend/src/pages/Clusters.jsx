import React, { useState } from 'react';
import HelpTooltip from '../components/HelpTooltip';
import ApiCallDisplay from '../components/ApiCallDisplay';
import { atlasRequest, API_DOCS, CLUSTER_TEMPLATES } from '../utils/api';

export default function Clusters({ credentials }) {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [endpoint, setEndpoint] = useState('');
  const [method, setMethod] = useState('');
  const [requestBody, setRequestBody] = useState(null);
  const [showDeployForm, setShowDeployForm] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [clusterName, setClusterName] = useState('');
  const [customConfig, setCustomConfig] = useState(null);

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

    setResponse(result);
    setLoading(false);
  };

  const getCluster = async (clusterName) => {
    setLoading(true);
    const ep = `/groups/${credentials.projectId}/clusters/${clusterName}`;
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

  const selectTemplate = (template) => {
    setSelectedTemplate(template);
    setCustomConfig(JSON.stringify(template.config, null, 2));
  };

  const deployCluster = async () => {
    if (!clusterName || !customConfig) return;

    const confirmed = window.confirm(
      `Are you sure you want to deploy cluster "${clusterName}"? This will create real resources and incur costs.`
    );
    if (!confirmed) return;

    setLoading(true);
    const ep = `/groups/${credentials.projectId}/clusters`;
    setMethod('POST');
    setEndpoint(ep);
    
    let body;
    try {
      body = JSON.parse(customConfig);
      body.name = clusterName;
    } catch (e) {
      alert('Invalid JSON configuration');
      setLoading(false);
      return;
    }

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
    setShowDeployForm(false);
  };

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-mongodb-gray-900">Clusters</h2>
          <p className="text-mongodb-gray-500 mt-1">Manage and deploy Atlas clusters</p>
        </div>
        <HelpTooltip
          title="Clusters API"
          content="Use the Clusters API to list, create, modify, and delete clusters in your project. Each cluster is a MongoDB deployment (replica set or sharded cluster) running on Atlas infrastructure."
          docLink={API_DOCS.clusters}
        />
      </div>

      {/* Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">Operations</h3>
        <div className="flex flex-wrap gap-3">
          <button onClick={listClusters} className="btn-primary" disabled={loading || !credentials.projectId}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
            </svg>
            List Clusters
          </button>

          <button 
            onClick={() => setShowDeployForm(!showDeployForm)} 
            className="btn-secondary"
            disabled={!credentials.projectId}
          >
            <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Deploy New Cluster
          </button>
        </div>

        {!credentials.projectId && (
          <p className="mt-3 text-sm text-yellow-600">⚠️ Please set a Project ID in Settings first</p>
        )}
      </div>

      {/* Deploy Form */}
      {showDeployForm && (
        <div className="card mt-4 animate-fadeIn">
          <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">Deploy New Cluster</h3>
          
          {/* Cluster Name */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-mongodb-gray-700 mb-1.5">
              Cluster Name
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="my-cluster"
              value={clusterName}
              onChange={(e) => setClusterName(e.target.value)}
            />
          </div>

          {/* Templates */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-mongodb-gray-700 mb-3">
              Select a Template
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {CLUSTER_TEMPLATES.map((template) => (
                <div
                  key={template.tier}
                  onClick={() => selectTemplate(template)}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedTemplate?.tier === template.tier
                      ? 'border-mongodb-green bg-green-50'
                      : 'border-mongodb-gray-200 hover:border-mongodb-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-sm text-mongodb-gray-900">{template.name}</span>
                    {template.warning && (
                      <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded font-medium">
                        ⚠️ High Cost
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-mongodb-gray-500 mb-2">{template.description}</p>
                  <p className="text-sm font-mono text-mongodb-darkGreen">{template.cost}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Custom Config Editor */}
          {customConfig && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-mongodb-gray-700 mb-1.5">
                Configuration (editable JSON)
              </label>
              <textarea
                className="input-field font-mono text-sm h-64"
                value={customConfig}
                onChange={(e) => setCustomConfig(e.target.value)}
              />
              {selectedTemplate?.warning && (
                <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-700 font-medium">
                    ⚠️ Warning: This tier ({selectedTemplate.tier}) is expensive ({selectedTemplate.cost}). Make sure this is intentional.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Deploy Button */}
          <div className="flex gap-3">
            <button
              onClick={deployCluster}
              disabled={!clusterName || !customConfig || loading}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Deploy Cluster
            </button>
            <button onClick={() => setShowDeployForm(false)} className="btn-secondary">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Clusters List */}
      {response?.data?.results && (
        <div className="card mt-4">
          <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">
            Clusters ({response.data.results.length})
          </h3>
          <div className="space-y-3">
            {response.data.results.map(cluster => (
              <div 
                key={cluster.id || cluster.name}
                className="p-4 border border-mongodb-gray-200 rounded-lg hover:border-mongodb-green transition-colors cursor-pointer"
                onClick={() => getCluster(cluster.name)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-mongodb-gray-900">{cluster.name}</h4>
                    <p className="text-sm text-mongodb-gray-500">
                      {cluster.clusterType} • {cluster.mongoDBVersion}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-2 py-1 rounded font-medium ${
                      cluster.stateName === 'IDLE' ? 'bg-green-100 text-green-700' :
                      cluster.stateName === 'CREATING' ? 'bg-blue-100 text-blue-700' :
                      cluster.stateName === 'DELETING' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {cluster.stateName}
                    </span>
                  </div>
                </div>
              </div>
            ))}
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
