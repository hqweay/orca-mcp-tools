// Simple test for the fixed MCP response handling

import { OrcaMcpTool } from "../index.js";

const orcaTool = new OrcaMcpTool();

async function testSimple() {
  console.log("🧪 Testing simple MCP request...");

  try {
    const insertResult = await orcaTool.insertMarkdown(
      "n1ynrlbb3napk",
      2,
      `测试一下呢？`
    );
    console.log(insertResult);
  } catch (error) {
    console.error("❌ Failed:", error);
  }
}

testSimple();
