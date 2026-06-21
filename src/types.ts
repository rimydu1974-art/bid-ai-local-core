export interface ParsedDocument {
  content: string;
  tables: TableData[];
  metadata: DocumentMetadata;
}

export interface TableData {
  name: string;
  headers: string[];
  rows: string[][];
}

export interface DocumentMetadata {
  fileName: string;
  fileSize: number;
  fileType: string;
  pageCount?: number;
}

export interface BasicInfo {
  projectName: string;
  projectCode: string;
  budget: number;
  bidDeadline: string;
  owner: string;
  contact: string;
}

export interface RiskItem {
  level: 'low' | 'medium' | 'high' | 'critical';
  category: string;
  description: string;
  suggestion: string;
}

export interface AnalysisResult {
  basicInfo: BasicInfo;
  risks: RiskItem[];
  summary: string;
  recommendation: 'bid' | 'caution' | 'no-bid';
}
