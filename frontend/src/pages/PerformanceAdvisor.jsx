import React, { useState } from 'react';
import HelpTooltip from '../components/HelpTooltip';
import ApiCallDisplay from '../components/ApiCallDisplay';
import { atlasRequest, API_DOCS } from '../utils/api';

export default function PerformanceAdvisor({ credentials }) {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [endpoint, setEndpoint] = useState('');
  const [method, setMethod] = useState('');
  const [processId, setProcessId] = useState('');
  const [clusters, setClusters] = useState([]);
  const [selectedCluster, setSelectedCluster] = useState('');

  const loadClusters = async () => {
    const result = await atlasRequest({
      ...credentials,
      method: 'GET',
      endpoint: `/groups/${credentials.projectId}/clusters`
    });

    if (result.data?.results) {
      setClusters(result.data.results);
    }
  };

  const getProcesses = async () => {
    setLoading(true);
    const ep = `/groups/${credentials.projectId}/processes`;
    setMethod('GET');
    setEndpoint(ep);
    setResponse(null);

    const result = await atlasRequest({
      ...credentials,
      method: 'GET',
      endpoint: ep
    });

    setResponse(result);
    setLoading(false);
  };

  const getSuggestedIndexes = async () => {
    if (!processId) {
      alert('Please enter a Process ID (hostname:port) first. Use "Get Processes" to find one.');
      return;
    }

    setLoading(true);
    const ep = `/groups/${credentials.projectId}/processes/${processId}/performanceAdvisor/suggestedIndexes`;
    setMethod('GET');
    setEndpoint(ep);
    setResponse(null);

    const result = await atlasRequest({
      ...credentials,
      method: 'GET',
      endpoint: ep
    });

    setResponse(result);
    setLoading(false);
  };

  const getSlowQueries = async () => {
    if (!processId) {
      alert('Please enter a Process ID (hostname:port) first. Use "Get Processes" to find one.');
      return;
    }

    setLoading(true);
    const ep = `/groups/${credentials.projectId}/processes/${processId}/performanceAdvisor/slowQueryLogs`;
    setMethod('GET');
    setEndpoint(ep);
    setResponse(null);

    const result = await atlasRequest({
      ...credentials,
      method: 'GET',
      endpoint: ep
    });

    setResponse(result);
    setLoading(false);
  };

  const getNamespaces = async () => {
    if (!processId) {
      alert('Please enter a Process ID (hostname:port) first. Use "Get Processes" to find one.');
      return;
    }

    setLoading(true);
    const ep = `/groups/${credentials.projectId}/processes/${processId}/performanceAdvisor/namespaces`;
    setMethod('GET');
    setEndpoint(ep);
    setResponse(null);

    const result = await atlasRequest({
      ...credentials,
      method: 'GET',
      endpoint: ep
    });

    setResponse(result);
    setLoading(false);
  };

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-mongodb-gray-900">Performance Advisor</h2>
          <p className="text-mongodb-gray-500 mt-1">Get index suggestions, slow queries, and namespace insights</p>
        </div>
        <HelpTooltip
          title="Performance Advisor API"
          content="The Performance Advisor analyzes your cluster's query patterns and suggests indexes to improve performance. It also provides access to slow query logs and namespace-level statistics. You need a process ID (hostname:port) to use these endpoints."
          docLink={API_DOCS.performanceAdvisor}
        />
      </div>

      {/* Process ID Input */}
      <div className="card">
        <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">Configuration</h3>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-mongodb-gray-700 mb-1.5">
            Process ID (hostname:port)
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              className="input-field font-mono flex-1"
              placeholder="e.g., cluster0-shard-00-00.abc123.mongodb.net:27017"
              value={processId}
              onChange={(e) => setProcessId(e.target.value)}
            />
            <button onClick={getProcesses} className="btn-secondary whitespace-nowrap" disabled={loading || !credentials.projectId}>
              Get Processes
            </button>
          </div>
          <p className="text-xs text-mongodb-gray-400 mt-1">
            Use "Get Processes" to list available processes, then use a hostname:port as the Process ID
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button onClick={getSuggestedIndexes} className="btn-primary" disabled={loading || !processId}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Suggested Indexes
          </button>

          <button onClick={getSlowQueries} className="btn-secondary" disabled={loading || !processId}>
            Slow Queries
          </button>

          <button onClick={getNamespaces} className="btn-secondary" disabled={loading || !processId}>
            Namespaces
          </button>
        </div>

        {!credentials.projectId && (
          <p className="mt-3 text-sm text-yellow-600">⚠️ Please set a Project ID in Settings first</p>
        )}

        <div className="mt-4 p-3 bg-mongodb-gray-100 rounded-lg">
          <p className="text-xs text-mongodb-gray-500 font-mono">
            <span className="badge-method-get mr-2">GET</span>
            /groups/{'{groupId}'}/processes — List processes
          </p>
          <p className="text-xs text-mongodb-gray-500 font-mono mt-1">
            <span className="badge-method-get mr-2">GET</span>
            /groups/{'{groupId}'}/processes/{'{processId}'}/performanceAdvisor/suggestedIndexes
          </p>
          <p className="text-xs text-mongodb-gray-500 font-mono mt-1">
            <span className="badge-method-get mr-2">GET</span>
            /groups/{'{groupId}'}/processes/{'{processId}'}/performanceAdvisor/slowQueryLogs
          </p>
          <p className="text-xs text-mongodb-gray-500 font-mono mt-1">
            <span className="badge-method-get mr-2">GET</span>
            /groups/{'{groupId}'}/processes/{'{processId}'}/performanceAdvisor/namespaces
          </p>
        </div>
      </div>

      {/* Process List */}
      {response?.data?.results && endpoint.includes('/processes') && !endpoint.includes('performanceAdvisor') && (
        <div className="card mt-4">
          <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">
            Processes ({response.data.results.length})
          </h3>
          <div className="space-y-2">
            {response.data.results.map((process, idx) => (
              <div 
                key={idx}
                className="p-3 border border-mongodb-gray-200 rounded-lg hover:border-mongodb-green transition-colors cursor-pointer"
                onClick={() => setProcessId(`${process.hostname}:${process.port}`)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-mono text-mongodb-gray-900">
                      {process.hostname}:{process.port}
                    </p>
                    <p className="text-xs text-mongodb-gray-500">
                      {process.typeName} • {process.version}
                    </p>
                  </div>
                  <button className="text-xs text-mongodb-darkGreen font-medium">
                    Use this →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Suggested Indexes */}
      {response?.data?.suggestedIndexes && (
        <div className="card mt-4">
          <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">
            Suggested Indexes ({response.data.suggestedIndexes.length})
          </h3>
          <div className="space-y-3">
            {response.data.suggestedIndexes.length === 0 ? (
              <p className="text-mongodb-gray-500 text-sm">No index suggestions at this time.</p>
            ) : (
              response.data.suggestedIndexes.map((idx, i) => (
                <div key={i} className="p-4 border border-mongodb-gray-200 rounded-lg bg-green-50">
                  <p className="text-sm font-medium text-mongodb-gray-900 mb-1">{idx.namespace}</p>
                  <pre className="text-xs font-mono text-mongodb-gray-700 bg-white p-2 rounded">
                    {JSON.stringify(idx.index, null, 2)}
                  </pre>
                  {idx.impact && (
                    <p className="text-xs text-mongodb-gray-500 mt-2">
                      Impact: {idx.impact.length} operations improved
                    </p>
                  )}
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
        response={response}
        loading={loading}
      />
    </div>
  );
}
