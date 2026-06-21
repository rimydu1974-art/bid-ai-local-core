import { AnalysisResult, BasicInfo, RiskItem } from './types';

const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';

export interface AIConfig {
  apiKey: string;
  model?: string;
  maxTokens?: number;
}

/**
 * 使用用户自己的DeepSeek API分析招标文件
 */
export async function analyzeWithUserApiKey(
  content: string,
  config: AIConfig
): Promise<AnalysisResult> {
  const { apiKey, model = 'deepseek-chat', maxTokens = 4000 } = config;

  const prompt = `你是一位资深的投标顾问。请分析以下招标文件，提取关键信息并评估投标风险。

## 招标文件内容
${content.substring(0, 8000)}

## 要求
请以JSON格式返回分析结果，包含以下字段：
{
  "basicInfo": {
    "projectName": "项目名称",
    "projectCode": "项目编号",
    "budget": 预算金额(数字),
    "bidDeadline": "投标截止日期",
    "owner": "招标人",
    "contact": "联系方式"
  },
  "risks": [
    {
      "level": "low/medium/high/critical",
      "category": "风险类别",
      "description": "风险描述",
      "suggestion": "应对建议"
    }
  ],
  "summary": "项目概述",
  "recommendation": "bid/caution/no-bid"
}

请返回JSON：`;

  const response = await fetch(DEEPSEEK_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: maxTokens,
      temperature: 0.1,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`AI API调用失败: ${error}`);
  }

  const data = await response.json();
  const content_text = data.choices[0]?.message?.content || '';

  // 尝试解析JSON
  try {
    const jsonMatch = content_text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]) as AnalysisResult;
    }
  } catch (e) {
    console.error('JSON解析失败:', e);
  }

  // 返回默认结果
  return {
    basicInfo: {
      projectName: '未能识别',
      projectCode: '',
      budget: 0,
      bidDeadline: '',
      owner: '',
      contact: '',
    },
    risks: [],
    summary: content_text,
    recommendation: 'caution',
  };
}

/**
 * 验证API Key是否有效
 */
export async function validateApiKey(apiKey: string): Promise<boolean> {
  try {
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: 'hi' }],
        max_tokens: 5,
      }),
    });

    // 429表示密钥有效但额度不足
    return response.ok || response.status === 429;
  } catch {
    return false;
  }
}
