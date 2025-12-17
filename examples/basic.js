// Orca MCP Tools Basic Examples
// Orca MCP 工具基础使用示例

import { OrcaMcpTool, OrcaQueryBuilder, OrcaUtils } from "../index.js";

const orcaTool = new OrcaMcpTool();

/**
 * Basic usage example
 */
async function basicUsageExample() {
  console.log("=== Basic Tool Usage Example ===");
  const repoId = "n1ynrlbb3napk"; // Replace with actual repository ID

  try {
    // Get all tags
    const tags = await orcaTool.getTags(repoId);
    console.log("📋 All tags:", tags);

    // Get first 5 pages
    const pages = await orcaTool.getPages(repoId, 1, 5);
    console.log("📄 First 5 pages:", pages);

    // Get today's journal
    const journal = await orcaTool.getTodayJournal(repoId);
    console.log("📅 Today's journal:", journal);
  } catch (error) {
    console.error("❌ Basic operation failed:", error);
  }
}

/**
 * Complex query example
 */
async function complexQueryExample() {
  console.log("\n=== Complex Query Example ===");
  const repoId = "n1ynrlbb3napk";

  try {
    // Example 2.1: Find blocks with specific tag
    console.log("🔍 Finding blocks with tag 'project'...");
    const projectQuery = new OrcaQueryBuilder().withTag("project").build();

    const projectResults = await orcaTool.queryBlocks(repoId, projectQuery);
    console.log("Project blocks:", projectResults);

    // Example 2.2: Find blocks containing specific text
    console.log("\n🔍 Finding blocks containing 'important meeting'...");
    const textQuery = {
      q: {
        kind: 8,
        text: "important meeting",
      },
    };

    const textResults = await orcaTool.queryBlocks(repoId, textQuery);
    console.log("Text search results:", textResults);

    // Example 2.3: Find incomplete tasks
    console.log("\n🔍 Finding incomplete tasks...");
    const taskQuery = {
      q: {
        kind: 11,
        completed: false,
      },
    };

    const taskResults = await orcaTool.queryBlocks(repoId, taskQuery);
    console.log("Incomplete tasks:", taskResults);
  } catch (error) {
    console.error("❌ Complex query failed:", error);
  }
}

/**
 * Data operation example
 */
async function dataOperationExample() {
  console.log("\n=== Data Operation Example ===");
  const repoId = "n1ynrlbb3napk";

  try {
    // Example 3.1: Create new page
    console.log("📄 Creating new page 'My Project'...");
    const pageResult = await orcaTool.createPage(repoId, "My Project");
    console.log("Page creation result:", pageResult);

    // Example 3.2: Insert Markdown content
    if (pageResult && pageResult.content) {
      console.log("\n📝 Inserting Markdown content...");
      const markdownText = `# New Project Page

## Project Overview
This is a newly created project page.

## Task List
- [ ] Task 1: Project planning
- [ ] Task 2: Requirements analysis
- [ ] Task 3: Design implementation

## Tags
#project #important`;

      const insertResult = await orcaTool.insertMarkdown(
        repoId,
        pageResult.content.id,
        markdownText
      );
      console.log("Markdown insertion result:", insertResult);
    }

    // Example 3.3: Search aliases
    console.log("\n🔍 Searching aliases 'project' and 'task'...");
    const aliasResults = await orcaTool.searchAliases(repoId, [
      "project",
      "task",
    ]);
    console.log("Alias search results:", aliasResults);
  } catch (error) {
    console.error("❌ Data operation failed:", error);
  }
}

/**
 * Batch operation example
 */
async function batchOperationExample() {
  console.log("\n=== Batch Operation Example ===");
  const repoId = "n1ynrlbb3napk";

  try {
    // Example 4.1: Batch get block content
    console.log("📦 Batch getting block content...");
    const blockIds = [12345, 67890, 11111]; // Replace with actual block IDs
    const blocksText = await orcaTool.getBlocksText(repoId, blockIds);
    console.log("Block content:", blocksText);

    // Example 4.2: Paginated data retrieval
    console.log("\n📄 Paginated page data retrieval...");
    const page1 = await orcaTool.getPages(repoId, 1, 10);
    const page2 = await orcaTool.getPages(repoId, 2, 10);
    console.log("Page 1 (10 items):", page1);
    console.log("Page 2 (10 items):", page2);

    // Example 4.3: Multi-condition combined query
    console.log("\n🔍 Multi-condition combined query...");
    const complexQuery = {
      q: {
        kind: 100, // AND group
        conditions: [
          {
            kind: 4, // Tag condition
            name: "project",
          },
          {
            kind: 11, // Task condition
            completed: false,
          },
        ],
      },
      page: 1,
      pageSize: 20,
    };

    const complexResults = await orcaTool.queryBlocks(repoId, complexQuery);
    console.log("Complex query results:", complexResults);
  } catch (error) {
    console.error("❌ Batch operation failed:", error);
  }
}

/**
 * Utility functions example
 */
async function utilityExample() {
  console.log("\n=== Utility Functions Example ===");
  const repoId = "n1ynrlbb3napk";

  try {
    // Example 6.1: Query blocks created in the last 7 days
    console.log("🔍 Querying blocks created in the last 7 days...");
    const recentQuery = {
      q: OrcaUtils.createRelativeDateQuery("created", 7, "d"),
    };

    const recentResults = await orcaTool.queryBlocks(repoId, recentQuery);
    console.log("Blocks from last 7 days:", recentResults);

    // Example 6.2: Query high priority tasks
    console.log("\n🔍 Querying high priority tasks...");
    const priorityTaskQuery = {
      q: OrcaUtils.createTagPropertyQuery("task", "priority", "high"),
    };

    const priorityResults = await orcaTool.queryBlocks(
      repoId,
      priorityTaskQuery
    );
    console.log("High priority tasks:", priorityResults);

    // Example 6.3: Format results as table
    if (recentResults && recentResults.content) {
      console.log("\n📊 Formatting results as table:");
      const table = OrcaUtils.formatResultsAsTable(recentResults.content);
      console.log(table);
    }
  } catch (error) {
    console.error("❌ Utility example failed:", error);
  }
}

/**
 * Run all examples
 */
async function runAllExamples() {
  console.log("🚀 Starting Orca MCP Tools Examples...\n");

  await basicUsageExample();
  await complexQueryExample();
  await dataOperationExample();
  await batchOperationExample();
  await utilityExample();

  console.log("\n✅ All examples completed!");
}

// Export main functions for external use
export default {
  basicUsageExample,
  complexQueryExample,
  dataOperationExample,
  batchOperationExample,
  utilityExample,
  runAllExamples,
};

// If running this file directly, execute all examples
if (require.main === module) {
  runAllExamples().catch(console.error);
}
