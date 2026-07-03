import React, { useState } from 'react';
import HelpTooltip from '../components/HelpTooltip';
import ApiCallDisplay from '../components/ApiCallDisplay';
import { atlasRequest, API_DOCS } from '../utils/api';

export default function ActivityFeed({ credentials }) {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [endpoint, setEndpoint] = useState('');
  const [method, setMethod] = useState('');
  const [eventType, setEventType] = useState('');
  const [minDate, setMinDate] = useState('');
  const [maxDate, setMaxDate] = useState('');

  const getEvents = async (filters = {}) => {
    setLoading(true);
    let ep = `/groups/${credentials.projectId}/events`;
    const params = new URLSearchParams();
    
    if (filters.eventType || eventType) params.append('eventType', filters.eventType || eventType);
    if (filters.minDate || minDate) params.append('minDate', (filters.minDate || minDate) + 'T00:00:00Z');
    if (filters.maxDate || maxDate) params.append('maxDate', (filters.maxDate || maxDate) + 'T23:59:59Z');
    params.append('itemsPerPage', '20');

    const queryString = params.toString();
    if (queryString) ep += `?${queryString}`;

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

  const getOrgEvents = async () => {
    setLoading(true);
    const ep = `/orgs/${credentials.orgId}/events?itemsPerPage=20`;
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

  const eventTypes = [
    'CLUSTER_CREATED', 'CLUSTER_DELETED', 'CLUSTER_SCALED',
    'USER_CREATED', 'USER_DELETED', 'API_KEY_CREATED',
    'ALERT_TRIGGERED', 'ALERT_RESOLVED',
    'BACKUP_SNAPSHOT_CREATED', 'BACKUP_RESTORE_REQUESTED'
  ];

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-mongodb-gray-900">Activity Feed</h2>
          <p className="text-mongodb-gray-500 mt-1">Audit and monitor project & organization events</p>
        </div>
        <HelpTooltip
          title="Events / Activity Feed API"
          content="The Events API returns a log of all activities in your project or organization. Use it to audit who did what, track cluster changes, monitor security events, and review operational activity. Events can be filtered by type and date range."
          docLink={API_DOCS.events}
        />
      </div>

      {/* Filters */}
      <div className="card">
        <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">Filters</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-mongodb-gray-700 mb-1.5">Event Type</label>
            <select
              className="input-field"
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
            >
              <option value="">All Events</option>
              {eventTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-mongodb-gray-700 mb-1.5">From Date</label>
            <input
              type="date"
              className="input-field"
              value={minDate}
              onChange={(e) => setMinDate(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-mongodb-gray-700 mb-1.5">To Date</label>
            <input
              type="date"
              className="input-field"
              value={maxDate}
              onChange={(e) => setMaxDate(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button 
            onClick={() => getEvents()} 
            className="btn-primary" 
            disabled={loading || !credentials.projectId}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Get Project Events
          </button>

          {credentials.orgId && (
            <button 
              onClick={getOrgEvents} 
              className="btn-secondary" 
              disabled={loading}
            >
              Get Organization Events
            </button>
          )}
        </div>

        {!credentials.projectId && (
          <p className="mt-3 text-sm text-yellow-600">⚠️ Please set a Project ID in Settings first</p>
        )}
      </div>

      {/* Events List */}
      {response?.data?.results && (
        <div className="card mt-4">
          <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">
            Events ({response.data.totalCount || response.data.results.length})
          </h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {response.data.results.map((event, idx) => (
              <div 
                key={event.id || idx}
                className="p-3 border border-mongodb-gray-200 rounded-lg"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs bg-mongodb-gray-100 text-mongodb-gray-700 px-2 py-0.5 rounded font-mono">
                        {event.eventTypeName}
                      </span>
                    </div>
                    <p className="text-sm text-mongodb-gray-600">{event.alertId || event.userId || ''}</p>
                  </div>
                  <span className="text-xs text-mongodb-gray-400">
                    {new Date(event.created).toLocaleString()}
                  </span>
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
