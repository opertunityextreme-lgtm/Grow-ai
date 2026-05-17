export interface PresenceNode {
  id: string;
  lat: number;
  lng: number;
  coherence: number;
  label: string;
}

export interface AncestorNode {
  id: string;
  name: string;
  role: string;
  year: string;
  children?: AncestorNode[];
}

export interface ComplianceLog {
  id: string;
  timestamp: string;
  event: string;
  status: 'clean' | 'violation' | 'pending';
  nodeId: string;
}

export interface BillingTier {
  id: string;
  name: string;
  price: number;
  features: string[];
}
