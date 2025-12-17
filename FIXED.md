# 🔧 修复说明 - Stream Response Handling

## 问题描述

用户报告在使用 `const tags = await orcaTool.getTags("n1ynrlbb3napk", 0, 1);` 时，程序会卡在 `fetch()` 调用上，这是因为 MCP 服务器返回的是 Server-Sent Events (SSE) 格式的流式响应，而原始代码没有正确处理这种响应格式。

## 解决方案

我已经修复了 `src/orca-mcp-tool.js` 中的 `sendRequest` 方法，现在它能够：

### 1. 正确处理 SSE 流式响应
- 使用 `response.body.getReader()` 逐块读取流数据
- 解析 SSE 格式的 `data:` 事件
- 立即返回第一个有效的 JSON 数据

### 2. 多层降级机制
- **第一层**: 解析 SSE data 事件中的 JSON
- **第二层**: 尝试解析累积的响应文本
- **第三层**: 处理非流式响应的回退

### 3. 错误处理改进
- 更好的错误消息和警告
- 在解析失败时不会阻塞程序
- 释放流读取器资源

## 修复后的代码结构

```javascript
async sendRequest(method, params = {}) {
  // ... 请求准备 ...
  
  const response = await fetch(this.baseURL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${this.token}`,
      Accept: "application/json, text/event-stream", // 关键：接受 SSE
    },
    body: JSON.stringify(requestBody),
  });

  if (response.body) {
    // 处理 SSE 流式响应
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let responseText = '';

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: false });
        responseText += chunk;

        // 解析 SSE 事件
        const lines = responseText.split('\n');
        for (let i = 0; i < lines.length - 1; i++) {
          const line = lines[i].trim();
          if (line.startsWith('data:')) {
            const data = line.substring(5).trim();
            if (data && data !== '[DONE]') {
              try {
                return JSON.parse(data); // 立即返回
              } catch (parseError) {
                console.warn('Failed to parse SSE data:', data);
              }
            }
          }
        }
        responseText = lines[lines.length - 1];
      }
    } finally {
      reader.releaseLock();
    }
    
    // 降级处理...
  }
}
```

## 测试修复

现在你可以运行以下命令来测试修复：

```bash
# 运行简单测试
npm run test:simple

# 运行完整示例
npm run examples
```

## 测试用例

修复后的代码应该能够成功处理：

```javascript
import { OrcaMcpTool } from 'orca-mcp-tools';

const orcaTool = new OrcaMcpTool();

// 这些调用现在应该正常工作，不会卡住
const tags = await orcaTool.getTags("n1ynrlbb3napk", 0, 1);
const pages = await orcaTool.getPages("n1ynrlbb3napk", 1, 5);
const journal = await orcaTool.getTodayJournal("n1ynrlbb3napk");
```

## 兼容性

- ✅ Node.js 14+
- ✅ 现代浏览器 (支持 Fetch API 和 Streams)
- ✅ TypeScript
- ✅ ES Modules

## 注意事项

1. **MCP 服务器**: 确保你的 MCP 服务器正在运行并且可访问
2. **认证**: 检查 `token` 是否有效
3. **仓库 ID**: 确保使用正确的 `repoId`
4. **网络**: 检查防火墙和网络设置

如果问题仍然存在，请检查 MCP 服务器的日志以获取更多信息。