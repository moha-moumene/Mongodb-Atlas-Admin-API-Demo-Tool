import React from 'react';
import { 
  HiOutlineCog, 
  HiOutlineFolder, 
  HiOutlineServer, 
  HiOutlineClipboardList, 
  HiOutlineBell, 
  HiOutlineChartBar, 
  HiOutlineCreditCard,
  HiOutlineLightningBolt 
} from 'react-icons/hi';

const navItems = [
  { id: 'settings', label: 'Settings', icon: HiOutlineCog },
  { id: 'projects', label: 'Projects', icon: HiOutlineFolder },
  { id: 'clusters', label: 'Clusters', icon: HiOutlineServer },
  { id: 'activity', label: 'Activity Feed', icon: HiOutlineClipboardList },
  { id: 'alerts', label: 'Alerts', icon: HiOutlineBell },
  { id: 'performance', label: 'Performance Advisor', icon: HiOutlineChartBar },
  { id: 'billing', label: 'Billing', icon: HiOutlineCreditCard },
  { id: 'autoscaling', label: 'Auto-Scaling', icon: HiOutlineLightningBolt },
];

export default function Sidebar({ activeTab, setActiveTab, isConnected }) {
  return (
    <aside className="w-64 bg-mongodb-gray-900 min-h-screen flex flex-col fixed left-0 top-0 bottom-0 z-10">
      {/* Logo */}
      <div className="p-6 border-b border-mongodb-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-mongodb-green rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5" viewBox="0 0 64 64" fill="none">
              <path d="M33.68 3.27c-.57-.88-1.03-1.77-1.14-2.15-.11-.38-.23-.88-.23-.88s-.11 1.65-.8 3.19c-1.14 2.57-5.83 8.62-9.83 14.89-6.17 9.71-5.37 18.33-5.37 18.33.34 4.91 2.17 8.85 4.57 11.99 2.74 3.58 6.4 5.94 7.43 6.52.46.26.8.57 1.03 1.03v.11c0 .11.11.23.11.34l.11 2.57.11 3.42.11.88s.23-.57.57-1.03c.23-.34.57-.69.57-.69l.11-3.07.11-2.8c0-.23.11-.46.11-.69.11-.34.34-.69.69-.92 1.03-.69 4.91-3.19 7.77-6.86 2.51-3.19 4.23-7.2 4.57-12.22 0 0 .57-8.85-5.94-18.79-3.65-5.6-5.26-8.28-5.6-9.14-.23-.57-.34-1.26-.57-1.83-.11-.46-.23-.92-.46-1.37-.11-.34-.34-.92-.57-1.37l-.46-.69v.11z" fill="#023430"/>
            </svg>
          </div>
          <div>
            <h1 className="text-white font-bold text-sm">Atlas API</h1>
            <p className="text-mongodb-gray-400 text-xs">Showcase</p>
          </div>
        </div>
      </div>

      {/* Connection Status */}
      <div className="px-6 py-3 border-b border-mongodb-gray-700">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-mongodb-green' : 'bg-mongodb-gray-400'}`}></div>
          <span className="text-xs text-mongodb-gray-400">
            {isConnected ? 'Connected' : 'Not configured'}
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <div
              key={item.id}
              className={isActive ? 'sidebar-link-active' : 'sidebar-link'}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-mongodb-gray-700">
        <a 
          href="https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-mongodb-gray-400 hover:text-mongodb-green text-xs transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          Atlas API v2 Docs
        </a>
      </div>
    </aside>
  );
}
