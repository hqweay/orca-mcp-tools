/**
 * OrcaMcpTool - Main class for interacting with Orca Notes MCP API
 * @author Orca MCP Tools Team
 * @version 1.0.0
 */

export class OrcaMcpTool {
  /**
   * Create a new OrcaMcpTool instance
   * @param {string} baseURL - MCP server URL (default: "http://localhost:18672/mcp")
   * @param {string} token - Authentication token (default: "testMy")
   */
  constructor(baseURL = "http://localhost:18672/mcp", token = "testMy") {
    this.baseURL = baseURL;
    this.token = token;
    this.requestId = 1;
  }

  /**
   * Send MCP request
   * @param {string} method - MCP method name
   * @param {object} params - Request parameters
   * @returns {Promise<any>} Response data
   */
  async sendRequest(method, params = {}) {
    const requestBody = {
      jsonrpc: "2.0",
      id: this.requestId++,
      method,
      params,
    };

    try {
      const response = await fetch(this.baseURL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.token}`,
          Accept: "application/json, text/event-stream",
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      // Handle Server-Sent Events (SSE) response
      if (response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let responseText = '';

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value, { stream: false });
            responseText += chunk;

            // Parse each SSE event
            const lines = responseText.split('\n');
            for (let i = 0; i < lines.length - 1; i++) {
              const line = lines[i].trim();
              if (line.startsWith('data:')) {
                const data = line.substring(5).trim();
                if (data && data !== '[DONE]') {
                  try {
                    return JSON.parse(data);
                  } catch (parseError) {
                    console.warn('Failed to parse SSE data:', data);
                  }
                }
              }
            }
            // Keep the last line in case it's incomplete
            responseText = lines[lines.length - 1];
          }
        } finally {
          reader.releaseLock();
        }

        // Fallback: try to parse the accumulated text
        if (responseText.trim()) {
          try {
            return JSON.parse(responseText);
          } catch (parseError) {
            console.warn('Failed to parse accumulated response:', responseText);
            return responseText;
          }
        }
      } else {
        // Fallback for non-streaming responses
        const responseText = await response.text();
        try {
          return JSON.parse(responseText);
        } catch (parseError) {
          console.warn('Response is not valid JSON:', responseText);
          return responseText;
        }
      }
    } catch (error) {
      console.error(`MCP 请求失败 (${method}):`, error);
      throw error;
    }
  }

  // ========== Tool Methods ==========

  /**
   * Get tags list
   * @param {string} repoId - Repository ID
   * @param {number} pageNum - Page number (default: 1)
   * @param {number} pageSize - Items per page (default: 100)
   * @returns {Promise<any>} Tags list
   */
  async getTags(repoId, pageNum = 1, pageSize = 100) {
    return this.sendRequest("tools/call", {
      name: "get_tags",
      arguments: {
        repoId,
        pageNum,
        pageSize,
      },
    });
  }

  /**
   * Get pages list
   * @param {string} repoId - Repository ID
   * @param {number} pageNum - Page number (default: 1)
   * @param {number} pageSize - Items per page (default: 100)
   * @returns {Promise<any>} Pages list
   */
  async getPages(repoId, pageNum = 1, pageSize = 100) {
    return this.sendRequest("tools/call", {
      name: "get_pages",
      arguments: {
        repoId,
        pageNum,
        pageSize,
      },
    });
  }

  /**
   * Get page information
   * @param {string} repoId - Repository ID
   * @param {number} blockId - Block ID
   * @returns {Promise<any>} Page information
   */
  async getPage(repoId, blockId) {
    return this.sendRequest("tools/call", {
      name: "get_page",
      arguments: {
        repoId,
        blockId,
      },
    });
  }

  /**
   * Get blocks text content
   * @param {string} repoId - Repository ID
   * @param {number[]} blockIds - Array of block IDs
   * @returns {Promise<any>} Blocks text content
   */
  async getBlocksText(repoId, blockIds) {
    return this.sendRequest("tools/call", {
      name: "get_blocks_text",
      arguments: {
        repoId,
        blockIds,
      },
    });
  }

  /**
   * Get today's journal ID
   * @param {string} repoId - Repository ID
   * @returns {Promise<any>} Today's journal block ID
   */
  async getTodayJournal(repoId) {
    return this.sendRequest("tools/call", {
      name: "get_today_journal",
      arguments: {
        repoId,
      },
    });
  }

  /**
   * Query blocks
   * @param {string} repoId - Repository ID
   * @param {object} query - Query description
   * @returns {Promise<any>} Query results
   */
  async queryBlocks(repoId, query) {
    return this.sendRequest("tools/call", {
      name: "query_blocks",
      arguments: {
        repoId,
        query,
      },
    });
  }

  /**
   * Search aliases
   * @param {string} repoId - Repository ID
   * @param {string[]} names - Array of search names
   * @returns {Promise<any>} Search results
   */
  async searchAliases(repoId, names) {
    return this.sendRequest("tools/call", {
      name: "search_aliases",
      arguments: {
        repoId,
        names,
      },
    });
  }

  /**
   * Insert Markdown text
   * @param {string} repoId - Repository ID
   * @param {number} refBlockId - Reference block ID
   * @param {string} text - Text to insert
   * @returns {Promise<any>} Insert result
   */
  async insertMarkdown(repoId, refBlockId, text) {
    return this.sendRequest("tools/call", {
      name: "insert_markdown",
      arguments: {
        repoId,
        refBlockId,
        text,
      },
    });
  }

  /**
   * Create page
   * @param {string} repoId - Repository ID
   * @param {string} name - Page name
   * @returns {Promise<any>} Create result
   */
  async createPage(repoId, name) {
    return this.sendRequest("tools/call", {
      name: "create_page",
      arguments: {
        repoId,
        name,
      },
    });
  }
}

export default OrcaMcpTool;
