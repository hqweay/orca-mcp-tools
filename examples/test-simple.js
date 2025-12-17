// Simple test for the fixed MCP response handling

import { OrcaMcpTool } from '../index.js';

const orcaTool = new OrcaMcpTool();

async function testSimple() {
  console.log("🧪 Testing simple MCP request...");
  
  try {
    const tags = await orcaTool.getTags("n1ynrlbb3napk", 0, 1);
    console.log("✅ Success! Tags:", tags);
  } catch (error) {
    console.error("❌ Failed:", error);
  }
}

testSimple();