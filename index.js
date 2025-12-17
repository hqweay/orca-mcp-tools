/**
 * Orca MCP Tools - Main Entry Point
 * 
 * A comprehensive Node.js wrapper for Orca Notes MCP (Model Context Protocol) API
 * 
 * @author Orca MCP Tools Team
 * @version 1.0.0
 */

// Import main components
import OrcaMcpTool from './src/orca-mcp-tool.js';
import OrcaQueryBuilder from './src/query-builder.js';
import OrcaUtils from './src/utils.js';

// Create and export default instance
const defaultInstance = new OrcaMcpTool();

// Export all components
export {
  OrcaMcpTool,
  OrcaQueryBuilder,
  OrcaUtils,
  defaultInstance as orca,
};

// Default export for convenience
export default {
  OrcaMcpTool,
  OrcaQueryBuilder,
  OrcaUtils,
  orca: defaultInstance,
};