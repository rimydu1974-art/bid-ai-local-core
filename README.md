# Bid AI Local Core - 招投标AI本地分析工具

开源基础版，支持本地部署，永久免费使用。

## 功能特性

- PDF/Word/Excel 文件解析
- 招标文件基础信息提取
- 废标风险识别
- 本地导出投标决策评估表
- 支持用户自备 DeepSeek API Key

## 安装

```bash
npm install @bidai/local-core
```

## 快速开始

### 1. 解析招标文件

```typescript
import { parseLocalFile } from '@bidai/local-core';

const result = await parseLocalFile('./招标文件.pdf');
console.log(result.content); // 文件文本内容
console.log(result.tables);  // 表格数据
```

### 2. AI分析（需要DeepSeek API Key）

```typescript
import { parseLocalFile, analyzeWithUserApiKey } from '@bidai/local-core';

const doc = await parseLocalFile('./招标文件.pdf');
const analysis = await analyzeWithUserApiKey(doc.content, {
  apiKey: 'sk-your-deepseek-api-key'
});

console.log(analysis.basicInfo);  // 项目基本信息
console.log(analysis.risks);      // 风险评估
console.log(analysis.recommendation); // 投标建议
```

### 3. 导出Excel报告

```typescript
import { exportDecisionTemplate, exportAnalysisResult } from '@bidai/local-core';
import * as fs from 'fs';

// 导出空白模板
const template = exportDecisionTemplate();
fs.writeFileSync('投标决策评估表模板.xlsx', template);

// 导出分析结果
const result = await analyzeWithUserApiKey(content, { apiKey });
const report = exportAnalysisResult(result);
fs.writeFileSync('投标决策评估表.xlsx', report);
```

### 4. 验证API Key

```typescript
import { validateApiKey } from '@bidai/local-core';

const isValid = await validateApiKey('sk-your-deepseek-api-key');
console.log('API Key有效:', isValid);
```

## 获取DeepSeek API Key

1. 访问 [DeepSeek平台](https://platform.deepseek.com)
2. 注册账号并登录
3. 在"API密钥"页面创建新的API Key
4. 将API Key填入代码中使用

## 功能说明

### 开源版包含

| 功能 | 说明 |
|------|------|
| 文件解析 | 支持PDF、Word、Excel格式 |
| 基础提取 | 项目名称、预算、截止日期等 |
| 废标识别 | 资质要求、格式要求等硬性条款 |
| 空白模板 | 投标决策评估表、偏离表 |
| AI分析 | 使用用户自己的DeepSeek API |

### 开源版不包含

| 功能 | 说明 |
|------|------|
| 完整标书生成 | 需要使用云端专业版 |
| 企业知识库 | 需要使用云端专业版 |
| 团队协作 | 需要使用云端企业版 |
| 云端同步 | 需要使用云端版本 |

## 开源协议

MIT License

## 相关链接

- [云端专业版](https://your-saas-domain.com) - 完整标书生成功能
- [DeepSeek平台](https://platform.deepseek.com) - 获取API Key

## 问题反馈

如有问题，请在 Gitee 提交 Issue。
