import { AnalysisResult } from './types';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const XLSX = require('xlsx');

/**
 * 导出投标决策评估表（空白模板）
 */
export function exportDecisionTemplate(): Buffer {
  const wb = XLSX.utils.book_new();
  
  // 基本信息表
  const basicInfoData = [
    ['投标决策评估表'],
    [''],
    ['项目名称', ''],
    ['项目编号', ''],
    ['招标人', ''],
    ['预算金额', ''],
    ['投标截止日期', ''],
    ['评估日期', new Date().toLocaleDateString('zh-CN')],
  ];
  const basicInfoSheet = XLSX.utils.aoa_to_sheet(basicInfoData);
  XLSX.utils.book_append_sheet(wb, basicInfoSheet, '基本信息');

  // 风险评估表
  const riskData = [
    ['风险评估表'],
    [''],
    ['序号', '风险类别', '风险描述', '风险等级', '应对措施'],
    [1, '', '', '', ''],
    [2, '', '', '', ''],
    [3, '', '', '', ''],
  ];
  const riskSheet = XLSX.utils.aoa_to_sheet(riskData);
  XLSX.utils.book_append_sheet(wb, riskSheet, '风险评估');

  // 投标决策表
  const decisionData = [
    ['投标决策表'],
    [''],
    ['评估维度', '得分', '权重', '加权得分', '备注'],
    ['项目匹配度', '', '', '', ''],
    ['技术可行性', '', '', '', ''],
    ['商务竞争力', '', '', '', ''],
    ['风险可控性', '', '', '', ''],
    ['综合评分', '', '', '', ''],
    [''],
    ['决策建议', ''],
  ];
  const decisionSheet = XLSX.utils.aoa_to_sheet(decisionData);
  XLSX.utils.book_append_sheet(wb, decisionSheet, '投标决策');

  // 生成Buffer
  const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
  return buf;
}

/**
 * 导出分析结果到Excel
 */
export function exportAnalysisResult(result: AnalysisResult): Buffer {
  const wb = XLSX.utils.book_new();
  
  // 基本信息表
  const basicInfoData = [
    ['投标决策评估表'],
    [''],
    ['项目名称', result.basicInfo.projectName],
    ['项目编号', result.basicInfo.projectCode],
    ['招标人', result.basicInfo.owner],
    ['预算金额', result.basicInfo.budget],
    ['投标截止日期', result.basicInfo.bidDeadline],
    ['评估日期', new Date().toLocaleDateString('zh-CN')],
    [''],
    ['项目概述', result.summary],
    ['投标建议', result.recommendation === 'bid' ? '建议投标' : 
                 result.recommendation === 'caution' ? '谨慎投标' : '不建议投标'],
  ];
  const basicInfoSheet = XLSX.utils.aoa_to_sheet(basicInfoData);
  XLSX.utils.book_append_sheet(wb, basicInfoSheet, '基本信息');

  // 风险评估表
  const riskHeaders = ['序号', '风险类别', '风险描述', '风险等级', '应对措施'];
  const riskRows = result.risks.map((risk, index) => [
    index + 1,
    risk.category,
    risk.description,
    risk.level,
    risk.suggestion,
  ]);
  const riskData = [['风险评估表'], [''], riskHeaders, ...riskRows];
  const riskSheet = XLSX.utils.aoa_to_sheet(riskData);
  XLSX.utils.book_append_sheet(wb, riskSheet, '风险评估');

  // 生成Buffer
  const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
  return buf;
}

/**
 * 导出偏离表模板
 */
export function exportDeviationTemplate(): Buffer {
  const wb = XLSX.utils.book_new();
  
  const deviationData = [
    ['技术/商务偏离表'],
    [''],
    ['序号', '招标要求', '投标响应', '偏离情况', '说明'],
    [1, '', '', '', ''],
    [2, '', '', '', ''],
    [3, '', '', '', ''],
  ];
  const sheet = XLSX.utils.aoa_to_sheet(deviationData);
  XLSX.utils.book_append_sheet(wb, sheet, '偏离表');

  const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
  return buf;
}
