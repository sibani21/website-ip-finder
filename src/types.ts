export interface DnsRecords {
  A: string[];
  AAAA: string[];
  CNAME: string[];
  MX: { priority: number; exchange: string }[];
  NS: string[];
  TXT: string[];
}

export interface GeolocationData {
  ip: string;
  country: string;
  countryCode: string;
  region: string;
  city: string;
  zip: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface IspDetails {
  name: string;
  organization: string;
  asn: string;
  asName: string;
  isHosting: boolean;
}

export interface HostingProviderInfo {
  name: string;
  category: string;
  badgeColor: string;
}

export interface WhoisInfo {
  domainName: string;
  registrar: string;
  registrationDate: string;
  expirationDate: string;
  updatedDate: string;
  status: string[];
  nameServers: string[];
  registrarUrl?: string;
  rawSource?: string;
}

export interface PingInfo {
  alive: boolean;
  latencyMs: number;
  statusCode?: number | null;
}

export interface LookupResult {
  domain: string;
  primaryIp: string;
  ipv4: string[];
  ipv6: string[];
  reverseDns?: string;
  ping: PingInfo;
  dnsRecords: DnsRecords;
  geolocation: GeolocationData;
  isp: IspDetails;
  hostingProvider: HostingProviderInfo;
  whois: WhoisInfo;
  searchedAt: string;
}

export interface HistoryItem {
  id: string;
  domain: string;
  ip: string;
  country: string;
  countryCode: string;
  hostingProvider: string;
  timestamp: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message?: string;
}
