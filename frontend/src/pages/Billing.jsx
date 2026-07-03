import React, { useState } from 'react';
import HelpTooltip from '../components/HelpTooltip';
import ApiCallDisplay from '../components/ApiCallDisplay';
import { atlasRequest, API_DOCS } from '../utils/api';

export default function Billing({ credentials }) {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [endpoint, setEndpoint] = useState('');
  const [method, setMethod] = useState('');

  const getInvoices = async () => {
    setLoading(true);
    const ep = `/orgs/${credentials.orgId}/invoices`;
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

  const getPendingInvoice = async () => {
    setLoading(true);
    const ep = `/orgs/${credentials.orgId}/invoices/pending`;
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

  const getInvoiceById = async (invoiceId) => {
    setLoading(true);
    const ep = `/orgs/${credentials.orgId}/invoices/${invoiceId}`;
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

  const formatCurrency = (cents) => {
    if (!cents && cents !== 0) return 'N/A';
    return `$${(cents / 100).toFixed(2)}`;
  };

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-mongodb-gray-900">Billing</h2>
          <p className="text-mongodb-gray-500 mt-1">View invoices and billing information</p>
        </div>
        <HelpTooltip
          title="Billing / Invoices API"
          content="The Billing API provides access to your organization's invoices, including pending charges and historical invoices. Use it to track costs, automate billing reports, and monitor spending across your projects."
          docLink={API_DOCS.billing}
        />
      </div>

      {/* Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">Operations</h3>
        <div className="flex flex-wrap gap-3">
          <button onClick={getInvoices} className="btn-primary" disabled={loading || !credentials.orgId}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            List All Invoices
          </button>

          <button onClick={getPendingInvoice} className="btn-secondary" disabled={loading || !credentials.orgId}>
            Get Pending Invoice
          </button>
        </div>

        {!credentials.orgId && (
          <p className="mt-3 text-sm text-yellow-600">⚠️ Please set an Organization ID in Settings first</p>
        )}

        <div className="mt-4 p-3 bg-mongodb-gray-100 rounded-lg">
          <p className="text-xs text-mongodb-gray-500 font-mono">
            <span className="badge-method-get mr-2">GET</span>
            /orgs/{'{orgId}'}/invoices — List all invoices
          </p>
          <p className="text-xs text-mongodb-gray-500 font-mono mt-1">
            <span className="badge-method-get mr-2">GET</span>
            /orgs/{'{orgId}'}/invoices/pending — Get current pending invoice
          </p>
          <p className="text-xs text-mongodb-gray-500 font-mono mt-1">
            <span className="badge-method-get mr-2">GET</span>
            /orgs/{'{orgId}'}/invoices/{'{invoiceId}'} — Get specific invoice
          </p>
        </div>
      </div>

      {/* Invoices List */}
      {response?.data?.results && (
        <div className="card mt-4">
          <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">
            Invoices ({response.data.results.length})
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-mongodb-gray-200">
                  <th className="text-left py-3 px-4 text-mongodb-gray-600 font-medium">Invoice ID</th>
                  <th className="text-left py-3 px-4 text-mongodb-gray-600 font-medium">Period</th>
                  <th className="text-left py-3 px-4 text-mongodb-gray-600 font-medium">Status</th>
                  <th className="text-right py-3 px-4 text-mongodb-gray-600 font-medium">Amount</th>
                  <th className="text-right py-3 px-4 text-mongodb-gray-600 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {response.data.results.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-mongodb-gray-100 hover:bg-mongodb-gray-100">
                    <td className="py-3 px-4 font-mono text-xs">{invoice.id}</td>
                    <td className="py-3 px-4">
                      {invoice.startDate && new Date(invoice.startDate).toLocaleDateString()} — {invoice.endDate && new Date(invoice.endDate).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                        invoice.statusName === 'PAID' ? 'bg-green-100 text-green-700' :
                        invoice.statusName === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-mongodb-gray-100 text-mongodb-gray-700'
                      }`}>
                        {invoice.statusName}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-medium">
                      {formatCurrency(invoice.amountBilledCents)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => getInvoiceById(invoice.id)}
                        className="text-xs text-mongodb-darkGreen hover:text-mongodb-green font-medium"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pending Invoice Detail */}
      {response?.data && !response.data.results && response.data.amountBilledCents !== undefined && (
        <div className="card mt-4">
          <h3 className="text-lg font-semibold text-mongodb-gray-900 mb-4">Invoice Details</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="p-4 bg-mongodb-gray-100 rounded-lg">
              <p className="text-xs text-mongodb-gray-500">Status</p>
              <p className="text-lg font-semibold text-mongodb-gray-900">{response.data.statusName}</p>
            </div>
            <div className="p-4 bg-mongodb-gray-100 rounded-lg">
              <p className="text-xs text-mongodb-gray-500">Amount Billed</p>
              <p className="text-lg font-semibold text-mongodb-gray-900">{formatCurrency(response.data.amountBilledCents)}</p>
            </div>
            <div className="p-4 bg-mongodb-gray-100 rounded-lg">
              <p className="text-xs text-mongodb-gray-500">Amount Paid</p>
              <p className="text-lg font-semibold text-mongodb-gray-900">{formatCurrency(response.data.amountPaidCents)}</p>
            </div>
            <div className="p-4 bg-mongodb-gray-100 rounded-lg">
              <p className="text-xs text-mongodb-gray-500">Subtotal</p>
              <p className="text-lg font-semibold text-mongodb-gray-900">{formatCurrency(response.data.subtotalCents)}</p>
            </div>
          </div>

          {response.data.lineItems && response.data.lineItems.length > 0 && (
            <div>
              <h4 className="font-medium text-mongodb-gray-900 mb-2">Line Items</h4>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {response.data.lineItems.slice(0, 20).map((item, idx) => (
                  <div key={idx} className="p-3 border border-mongodb-gray-200 rounded-lg text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-mongodb-gray-700">{item.groupName || item.clusterName || 'Item'}</span>
                      <span className="font-mono font-medium">{formatCurrency(item.totalPriceCents)}</span>
                    </div>
                    <p className="text-xs text-mongodb-gray-400">{item.sku}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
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
