// 招投标AI本地分析工具 - 开源基础版
// @bidai/local-core

export { parseLocalFile, parseBuffer } from './parser';
export { analyzeWithUserApiKey, validateApiKey } from './ai';
export { 
  exportDecisionTemplate, 
  exportAnalysisResult, 
  exportDeviationTemplate 
} from './export';

export type { 
  ParsedDocument, 
  TableData, 
  DocumentMetadata,
  BasicInfo,
  RiskItem,
  AnalysisResult,
  AIConfig
} from './types';
