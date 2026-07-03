const API_BASE = '/api/atlas-proxy';

export async function atlasRequest({ publicKey, privateKey, method, endpoint, body }) {
  const response = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      publicKey,
      privateKey,
      method,
      endpoint,
      body
    })
  });

  const data = await response.json();
  return data;
}

export const API_DOCS = {
  projects: 'https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Projects',
  clusters: 'https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Clusters',
  events: 'https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Events',
  alerts: 'https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Alerts',
  alertConfigs: 'https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Alert-Configurations',
  performanceAdvisor: 'https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Performance-Advisor',
  billing: 'https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Invoices',
  autoScaling: 'https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Clusters/operation/updateCluster',
  authentication: 'https://www.mongodb.com/docs/atlas/configure-api-access/',
};

export const CLUSTER_TEMPLATES = [
  {
    name: 'Development (M10)',
    tier: 'M10',
    description: 'Ideal for development and testing',
    cost: '~$57/month',
    warning: false,
    config: {
      clusterType: 'REPLICASET',
      replicationSpecs: [{
        numShards: 1,
        regionConfigs: [{
          providerName: 'AWS',
          regionName: 'EU_WEST_1',
          priority: 7,
          electableSpecs: { instanceSize: 'M10', nodeCount: 3 },
          readOnlySpecs: { instanceSize: 'M10', nodeCount: 0 },
          analyticsSpecs: { instanceSize: 'M10', nodeCount: 0 }
        }]
      }]
    }
  },
  {
    name: 'Staging (M20)',
    tier: 'M20',
    description: 'Good for staging environments',
    cost: '~$140/month',
    warning: false,
    config: {
      clusterType: 'REPLICASET',
      replicationSpecs: [{
        numShards: 1,
        regionConfigs: [{
          providerName: 'AWS',
          regionName: 'EU_WEST_1',
          priority: 7,
          electableSpecs: { instanceSize: 'M20', nodeCount: 3 },
          readOnlySpecs: { instanceSize: 'M20', nodeCount: 0 },
          analyticsSpecs: { instanceSize: 'M20', nodeCount: 0 }
        }]
      }]
    }
  },
  {
    name: 'Production (M30)',
    tier: 'M30',
    description: 'Recommended for production workloads',
    cost: '~$280/month',
    warning: false,
    config: {
      clusterType: 'REPLICASET',
      replicationSpecs: [{
        numShards: 1,
        regionConfigs: [{
          providerName: 'AWS',
          regionName: 'EU_WEST_1',
          priority: 7,
          electableSpecs: { instanceSize: 'M30', nodeCount: 3 },
          readOnlySpecs: { instanceSize: 'M30', nodeCount: 0 },
          analyticsSpecs: { instanceSize: 'M30', nodeCount: 0 }
        }]
      }]
    }
  },
  {
    name: 'High Performance (M40)',
    tier: 'M40',
    description: 'For demanding production workloads',
    cost: '~$560/month',
    warning: true,
    config: {
      clusterType: 'REPLICASET',
      replicationSpecs: [{
        numShards: 1,
        regionConfigs: [{
          providerName: 'AWS',
          regionName: 'EU_WEST_1',
          priority: 7,
          electableSpecs: { instanceSize: 'M40', nodeCount: 3 },
          readOnlySpecs: { instanceSize: 'M40', nodeCount: 0 },
          analyticsSpecs: { instanceSize: 'M40', nodeCount: 0 }
        }]
      }]
    }
  },
  {
    name: 'Enterprise (M50)',
    tier: 'M50',
    description: 'Enterprise-grade performance',
    cost: '~$1,120/month',
    warning: true,
    config: {
      clusterType: 'REPLICASET',
      replicationSpecs: [{
        numShards: 1,
        regionConfigs: [{
          providerName: 'AWS',
          regionName: 'EU_WEST_1',
          priority: 7,
          electableSpecs: { instanceSize: 'M50', nodeCount: 3 },
          readOnlySpecs: { instanceSize: 'M50', nodeCount: 0 },
          analyticsSpecs: { instanceSize: 'M50', nodeCount: 0 }
        }]
      }]
    }
  },
  {
    name: 'Maximum (M60)',
    tier: 'M60',
    description: 'Maximum performance tier',
    cost: '~$2,240/month',
    warning: true,
    config: {
      clusterType: 'REPLICASET',
      replicationSpecs: [{
        numShards: 1,
        regionConfigs: [{
          providerName: 'AWS',
          regionName: 'EU_WEST_1',
          priority: 7,
          electableSpecs: { instanceSize: 'M60', nodeCount: 3 },
          readOnlySpecs: { instanceSize: 'M60', nodeCount: 0 },
          analyticsSpecs: { instanceSize: 'M60', nodeCount: 0 }
        }]
      }]
    }
  }
];
