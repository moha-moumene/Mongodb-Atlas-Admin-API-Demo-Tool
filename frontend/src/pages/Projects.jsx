import React, { useState } from 'react';
import HelpTooltip from '../components/HelpTooltip';
import ApiCallDisplay from '../components/ApiCallDisplay';
import { atlasRequest, API_DOCS } from '../utils/api';

export default function Projects({ credentials }) {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [endpoint, setEndpoint] = useState('');
  const [method, setMethod] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const listProjects = async () => {
    setLoading(true);
    setMethod('GET');
    setEndpoint('/groups');
    setResponse(null);

    const result = await atlasRequest({
      ...credentials,
      method: 'GET',
      endpoint: '/groups'
    });

    setResponse(result);
    setLoading(false);
  };

  const getProject = async (projectId) => {
    setLoading(true);
    const ep = `/groups/${projectId}`;
    setMethod('GET');
    setEndpoint(ep);
    setResponse(null);

    const result = await atlasRequest({
      ...credentials,
      method: 'GET',
      endpoint: ep
    });

    setResponse(result);
    setSelectedProject(result.data);
    setLoading(false);
  };

  const getProjectByName = async () => {
    const name = prompt('Enter project name:');
    if (!name) return;
    
    setLoading(true);
    const ep = `/groups/byName/${encodeURIComponent(name)}`;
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
          <h2 className="text-2xl font-bold text-mongodb-gray-900">Projects</h2>
          <p className="text-mongodb-gray-500 mt-1">List and view your Atlas projects (groups)</p>
        </div>
        <HelpTooltip
          title="Projects API"
          content="Projects (also called Groups in the API) are containers for your clusters, users, and other resources. Each project belongs to an organization and can have its own API keys and access controls."
          docLink={API_DOCS.projects}
        />
      </div>

      {/* Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">Available Operations</h3>
        <div className="flex flex-wrap gap-3">
          <button onClick={listProjects} className="btn-primary" disabled={loading}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            List All Projects
          </button>

          {credentials.projectId && (
            <button 
              onClick={() => getProject(credentials.projectId)} 
              className="btn-secondary" 
              disabled={loading}
            >
              Get Current Project
            </button>
          )}

          <button onClick={getProjectByName} className="btn-secondary" disabled={loading}>
            Search by Name
          </button>
        </div>

        <div className="mt-4 p-3 bg-mongodb-gray-100 rounded-lg">
          <p className="text-xs text-mongodb-gray-500 font-mono">
            <span className="badge-method-get mr-2">GET</span>
            /api/atlas/v2/groups — List all projects
          </p>
          <p className="text-xs text-mongodb-gray-500 font-mono mt-1">
            <span className="badge-method-get mr-2">GET</span>
            /api/atlas/v2/groups/{'{groupId}'} — Get one project
          </p>
          <p className="text-xs text-mongodb-gray-500 font-mono mt-1">
            <span className="badge-method-get mr-2">GET</span>
            /api/atlas/v2/groups/byName/{'{name}'} — Get project by name
          </p>
        </div>
      </div>

      {/* Projects List */}
      {response?.data?.results && (
        <div className="card mt-4">
          <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">
            Projects ({response.data.results.length})
          </h3>
          <div className="space-y-3">
            {response.data.results.map(project => (
              <div 
                key={project.id}
                className="p-4 border border-mongodb-gray-200 rounded-lg hover:border-mongodb-green transition-colors cursor-pointer"
                onClick={() => getProject(project.id)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-mongodb-gray-900">{project.name}</h4>
                    <p className="text-sm text-mongodb-gray-500 font-mono">{project.id}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs bg-mongodb-gray-100 text-mongodb-gray-600 px-2 py-1 rounded">
                      {project.clusterCount || 0} clusters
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
        response={response}
        loading={loading}
      />
    </div>
  );
}
