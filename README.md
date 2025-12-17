# Orca MCP Tools

A comprehensive Node.js wrapper for [Orca Notes](https://orca.so/) MCP (Model Context Protocol) API.

[![npm version](https://badge.fury.io/js/orca-mcp-tools.svg)](https://badge.fury.io/js/orca-mcp-tools)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)](https://nodejs.org/)

## 🚀 Features

- **Complete Orca Notes API coverage** - All MCP tools supported
- **TypeScript-ready** - ES modules with full type support
- **Query Builder** - Fluent API for complex queries
- **Utility Functions** - Helper methods for common operations
- **Error Handling** - Robust error handling and retry mechanisms
- **Batch Operations** - Support for pagination and bulk operations
- **Extensible** - Clean architecture for easy customization

## 📦 Installation

```bash
npm install orca-mcp-tools
```

## 🔧 Quick Start

### Basic Usage

```javascript
import { OrcaMcpTool } from 'orca-mcp-tools';

const orcaTool = new OrcaMcpTool(
  "http://localhost:18672/mcp",  // MCP server URL
  "your-auth-token"               // Authentication token
);

const repoId = "your-repo-id";

// Get all tags
const tags = await orcaTool.getTags(repoId);
console.log("Tags:", tags);

// Get pages list
const pages = await orcaTool.getPages(repoId, 1, 10);
console.log("Pages:", pages);

// Get today's journal
const journal = await orcaTool.getTodayJournal(repoId);
console.log("Today's journal:", journal);
```

### Using the Default Instance

```javascript
import { orca } from 'orca-mcp-tools';

// Use the pre-configured default instance
const pages = await orca.getPages(repoId);
```

## 🛠️ API Reference

### OrcaMcpTool

The main class for interacting with Orca Notes MCP API.

#### Constructor

```javascript
new OrcaMcpTool(baseURL?, token?)
```

- `baseURL` (string, optional): MCP server URL. Default: `"http://localhost:18672/mcp"`
- `token` (string, optional): Authentication token. Default: `"testMy"`

#### Methods

##### Tag and Page Management

- `getTags(repoId, pageNum?, pageSize?)` - Get all tags with pagination
- `getPages(repoId, pageNum?, pageSize?)` - Get all pages with pagination  
- `createPage(repoId, name)` - Create a new page
- `searchAliases(repoId, names)` - Search for aliases (tags or pages)

##### Content Retrieval

- `getPage(repoId, blockId)` - Get page information for a block
- `getBlocksText(repoId, blockIds)` - Get text content of multiple blocks
- `getTodayJournal(repoId)` - Get today's journal block ID
- `queryBlocks(repoId, query)` - Execute complex queries

##### Content Operations

- `insertMarkdown(repoId, refBlockId, text)` - Insert Markdown content

### OrcaQueryBuilder

Fluent API for building complex queries.

```javascript
import { OrcaQueryBuilder } from 'orca-mcp-tools';

const query = new OrcaQueryBuilder()
  .withTag("project")
  .withText("important")
  .build();

const results = await orcaTool.queryBlocks(repoId, query);
```

#### Methods

- `withTag(tagName)` - Add tag condition
- `withText(text)` - Add text search condition
- `withBlockProperties(properties)` - Add block properties condition
- `withTaskStatus(completed)` - Add task completion condition
- `withDateRange(start, end)` - Add date range condition
- `or()` - Switch to OR query group
- `build()` - Build the final query object

### OrcaUtils

Utility functions for common operations.

```javascript
import { OrcaUtils } from 'orca-mcp-tools';

// Create relative date query (last 7 days)
const recentQuery = {
  q: OrcaUtils.createRelativeDateQuery("created", 7, "d")
};

// Create tag property query
const propertyQuery = {
  q: OrcaUtils.createTagPropertyQuery("task", "priority", "high")
};

// Format results as table
const table = OrcaUtils.formatResultsAsTable(results);
```

## 🔍 Query System

### Query Types (kind values)

- **100**: SELF_AND - All conditions must match
- **101**: SELF_OR - At least one condition must match
- **106**: CHAIN_AND - All conditions in ancestors or descendants

### Condition Types

- **3**: Journal query - Match journal blocks in date ranges
- **4**: Tag query - Match blocks with specific tags
- **6**: Reference query - Match blocks referencing other blocks
- **8**: Text query - Match blocks containing specific text
- **9**: Block query - Match blocks by properties
- **11**: Task query - Match task blocks by completion status
- **12**: Block match query - Match specific blocks by ID

### Query Examples

```javascript
// Simple tag query
{ "q": { "kind": 4, "name": "project" } }

// Text search
{ "q": { "kind": 8, "text": "important meeting" } }

// AND query (multiple conditions)
{
  "q": {
    "kind": 100,
    "conditions": [
      { "kind": 4, "name": "project" },
      { "kind": 8, "text": "deadline" }
    ]
  }
}

// OR query
{
  "q": {
    "kind": 101,
    "conditions": [
      { "kind": 4, "name": "urgent" },
      { "kind": 4, "name": "important" }
    ]
  }
}

// Date range query
{
  "q": {
    "kind": 3,
    "start": { "t": 2, "v": 1640995200000 },
    "end": { "t": 2, "v": 1641081600000 }
  }
}

// Incomplete tasks
{ "q": { "kind": 11, "completed": false } }

// Tag with properties
{
  "q": {
    "kind": 4,
    "name": "task",
    "properties": [
      { "name": "priority", "op": 1, "value": "high" }
    ]
  }
}
```

## 📚 Examples

See the [examples](./examples/) directory for complete usage examples:

- `examples/basic.js` - Basic tool usage
- `examples/test.js` - Debug and testing functions

Run examples:

```bash
npm run examples
npm test
```

## 🔧 Configuration

### Environment Variables

You can configure the library using environment variables:

```bash
export ORCA_MCP_URL="http://localhost:18672/mcp"
export ORCA_MCP_TOKEN="your-auth-token"
```

### Custom Configuration

```javascript
import { OrcaMcpTool, OrcaUtils } from 'orca-mcp-tools';

// Create with custom settings
const orcaTool = new OrcaMcpTool(
  process.env.ORCA_MCP_URL,
  process.env.ORCA_MCP_TOKEN
);

// Use utility functions for configuration
const config = {
  baseURL: "http://localhost:18672/mcp",
  token: "testMy",
  timeout: 30000,
  retries: 3
};
```

## 🛡️ Error Handling

```javascript
try {
  const result = await orcaTool.getTags(repoId);
  console.log("Success:", result);
} catch (error) {
  console.error("Operation failed:", error.message);
  
  // Handle specific error types
  if (error.message.includes("HTTP 401")) {
    console.error("Authentication failed, check token");
  } else if (error.message.includes("HTTP 404")) {
    console.error("Repository not found");
  }
}
```

## 🔄 Retry Logic

The library includes built-in retry logic with exponential backoff:

```javascript
import { OrcaUtils } from 'orca-mcp-tools';

// Manual retry with custom settings
const result = await OrcaUtils.retryWithBackoff(
  () => orcaTool.getTags(repoId),
  3, // max retries
  1000 // base delay in ms
);
```

## 📖 Advanced Usage

### Pagination

```javascript
// Get paginated results
const page1 = await orcaTool.getPages(repoId, 1, 50);
const page2 = await orcaTool.getPages(repoId, 2, 50);

// Or use utility function
const paginatedQuery = OrcaUtils.createPaginatedQuery(baseQuery, 1, 20);
const results = await orcaTool.queryBlocks(repoId, paginatedQuery);
```

### Batch Operations

```javascript
// Batch get block content
const blockIds = [123, 456, 789];
const blocksText = await orcaTool.getBlocksText(repoId, blockIds);

// Complex batch query
const batchQuery = OrcaUtils.createAndQuery([
  OrcaUtils.createTagPropertyQuery("project", "status", "active"),
  OrcaUtils.createRelativeDateQuery("modified", 30, "d")
]);

const results = await orcaTool.queryBlocks(repoId, batchQuery);
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Orca Notes](https://orca.so/) for the excellent note-taking application
- [MCP Protocol](https://modelcontextprotocol.io/) for the standardized protocol
- All contributors who help improve this library

## 📞 Support

- [GitHub Issues](https://github.com/yourusername/orca-mcp-tools/issues)
- [Documentation](https://github.com/yourusername/orca-mcp-tools/wiki)
- Email: support@example.com

---

**Made with ❤️ for the Orca Notes community**