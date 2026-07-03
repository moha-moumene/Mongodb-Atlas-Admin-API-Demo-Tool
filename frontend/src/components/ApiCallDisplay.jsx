import React, { useState } from 'react';

export default function ApiCallDisplay({ method, endpoint, requestBody, response, loading }) {
  const [showRequest, setShowRequest] = useState(true);
  const [showResponse, setShowResponse] = useState(true);
  const [showCurl, setShowCurl] = useState(false);
  const [curlCopied, setCurlCopied] = useState(false);

  const getMethodBadge = (method) => {
    const classes = {
      GET: 'badge-method-get',
      POST: 'badge-method-post',
      PATCH: 'badge-method-patch',
      PUT: 'badge-method-patch',
      DELETE: 'badge-method-delete',
    };
    return classes[method?.toUpperCase()] || 'badge-method-get';
  };

  const getStatusColor = (status) => {
    if (!status) return 'text-gray-500';
    if (status >= 200 && status < 300) return 'text-green-600';
    if (status >= 400 && status < 500) return 'text-yellow-600';
    if (status >= 500) return 'text-red-600';
    return 'text-gray-500';
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const generateCurl = () => {
    if (!method || !endpoint) return '';

    const url = `https://cloud.mongodb.com/api/atlas/v2${endpoint}`;
    let curl = `curl --request ${method.toUpperCase()} \\\n`;
    curl += `  --url '${url}' \\\n`;
    curl += `  --header 'Content-Type: application/json' \\\n`;
    curl += `  --header 'Accept: application/vnd.atlas.2023-02-01+json' \\\n`;
    curl += `  --digest --user '<PUBLIC_KEY>:<PRIVATE_KEY>'`;

    if (requestBody && ['POST', 'PATCH', 'PUT'].includes(method.toUpperCase())) {
      curl += ` \\\n  --data '${JSON.stringify(requestBody, null, 2)}'`;
    }

    return curl;
  };

  const copyCurl = () => {
    const curl = generateCurl();
    navigator.clipboard.writeText(curl);
    setCurlCopied(true);
    setTimeout(() => setCurlCopied(false), 2000);
  };

  if (!endpoint && !response) return null;

  return (
    <div className="mt-6 animate-fadeIn">
      {/* API Endpoint */}
      {endpoint && (
        <div className="bg-mongodb-gray-900 rounded-t-lg p-4 flex items-center gap-3">
          <span className={getMethodBadge(method)}>{method}</span>
          <code className="text-mongodb-green text-sm font-mono flex-1">
            https://cloud.mongodb.com/api/atlas/v2{endpoint}
          </code>
          <button
            onClick={() => setShowCurl(!showCurl)}
            className={`text-xs px-2.5 py-1 rounded font-medium transition-colors ${
              showCurl 
                ? 'bg-mongodb-green text-mongodb-forest' 
                : 'bg-mongodb-gray-700 text-mongodb-gray-300 hover:bg-mongodb-gray-600 hover:text-white'
            }`}
            title="View as cURL command"
          >
            cURL
          </button>
          <button
            onClick={() => copyToClipboard(`https://cloud.mongodb.com/api/atlas/v2${endpoint}`)}
            className="text-mongodb-gray-400 hover:text-white transition-colors"
            title="Copy URL"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
      )}

      {/* cURL Command */}
      {showCurl && endpoint && (
        <div className="border-t border-mongodb-gray-700 bg-mongodb-gray-800 px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-mongodb-green">cURL Command</span>
              <span className="text-xs text-mongodb-gray-500">— Copy and use in your terminal</span>
            </div>
            <button
              onClick={copyCurl}
              className={`flex items-center gap-1.5 text-xs px-3 py-1 rounded transition-colors ${
                curlCopied
                  ? 'bg-green-600 text-white'
                  : 'bg-mongodb-gray-700 text-mongodb-gray-300 hover:bg-mongodb-gray-600 hover:text-white'
              }`}
            >
              {curlCopied ? (
                <>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy cURL
                </>
              )}
            </button>
          </div>
          <pre className="json-display text-sm text-amber-300 bg-mongodb-gray-900 rounded-lg p-4 overflow-x-auto whitespace-pre-wrap">
            {generateCurl()}
          </pre>
          <p className="text-xs text-mongodb-gray-500 mt-2 italic">
            💡 Replace <code className="text-mongodb-gray-400">&lt;PUBLIC_KEY&gt;:&lt;PRIVATE_KEY&gt;</code> with your actual API credentials. The <code className="text-mongodb-gray-400">--digest</code> flag enables HTTP Digest Authentication.
          </p>
        </div>
      )}

      {/* Request Body */}
      {requestBody && (
        <div className="border-t border-mongodb-gray-700">
          <button
            onClick={() => setShowRequest(!showRequest)}
            className="w-full bg-mongodb-gray-800 px-4 py-2 flex items-center justify-between text-sm text-mongodb-gray-300 hover:text-white transition-colors"
          >
            <span>Request Body</span>
            <svg className={`w-4 h-4 transition-transform ${showRequest ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {showRequest && (
            <div className="bg-mongodb-gray-800 px-4 pb-4 relative">
              <button
                onClick={() => copyToClipboard(JSON.stringify(requestBody, null, 2))}
                className="absolute top-2 right-6 text-mongodb-gray-400 hover:text-white transition-colors"
                title="Copy request body"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
              <pre className="json-display text-mongodb-gray-200 overflow-x-auto max-h-64 overflow-y-auto">
                {JSON.stringify(requestBody, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="bg-mongodb-gray-800 border-t border-mongodb-gray-700 px-4 py-8 flex items-center justify-center rounded-b-lg">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-mongodb-green animate-spin-slow" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-mongodb-gray-300 text-sm">Calling Atlas API...</span>
          </div>
        </div>
      )}

      {/* Response */}
      {response && !loading && (
        <div className="border-t border-mongodb-gray-700">
          <button
            onClick={() => setShowResponse(!showResponse)}
            className="w-full bg-mongodb-gray-800 px-4 py-2 flex items-center justify-between text-sm text-mongodb-gray-300 hover:text-white transition-colors"
          >
            <div className="flex items-center gap-3">
              <span>Response</span>
              {response.status && (
                <span className={`text-xs font-mono ${getStatusColor(response.status)}`}>
                  {response.status} {response.statusText}
                </span>
              )}
            </div>
            <svg className={`w-4 h-4 transition-transform ${showResponse ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {showResponse && (
            <div className="bg-mongodb-gray-800 px-4 pb-4 rounded-b-lg relative">
              <button
                onClick={() => copyToClipboard(JSON.stringify(response.data || response, null, 2))}
                className="absolute top-2 right-6 text-mongodb-gray-400 hover:text-white transition-colors"
                title="Copy response"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
              <pre className="json-display text-mongodb-gray-200 overflow-x-auto max-h-96 overflow-y-auto">
                {JSON.stringify(response.data || response, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
