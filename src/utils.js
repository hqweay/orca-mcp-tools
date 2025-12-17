/**
 * OrcaUtils - Utility functions for Orca MCP operations
 * @author Orca MCP Tools Team
 * @version 1.0.0
 */

export const OrcaUtils = {
  /**
   * Create date query condition
   * @param {string} type - Date type: 'created' | 'modified' | 'journal'
   * @param {Date} startDate - Start date
   * @param {Date} endDate - End date
   * @returns {object} Date query condition
   */
  createDateQuery(type, startDate, endDate) {
    return {
      kind: 3,
      start: { t: 2, v: startDate.getTime() },
      end: { t: 2, v: endDate.getTime() },
    };
  },

  /**
   * Create relative date query condition
   * @param {string} type - Date type: 'created' | 'modified' | 'journal'
   * @param {number} value - Relative value
   * @param {string} unit - Time unit: 's' | 'm' | 'h' | 'd' | 'w' | 'M' | 'y'
   * @returns {object} Relative date query condition
   */
  createRelativeDateQuery(type, value, unit) {
    const now = new Date();
    const date = new Date(now);

    switch (unit) {
      case "s":
        date.setSeconds(now.getSeconds() - value);
        break;
      case "m":
        date.setMinutes(now.getMinutes() - value);
        break;
      case "h":
        date.setHours(now.getHours() - value);
        break;
      case "d":
        date.setDate(now.getDate() - value);
        break;
      case "w":
        date.setDate(now.getDate() - value * 7);
        break;
      case "M":
        date.setMonth(now.getMonth() - value);
        break;
      case "y":
        date.setFullYear(now.getFullYear() - value);
        break;
    }

    return {
      kind: 3,
      start: { t: 2, v: date.getTime() },
      end: { t: 2, v: now.getTime() },
    };
  },

  /**
   * Create tag property query condition
   * @param {string} tagName - Tag name
   * @param {string} propertyName - Property name
   * @param {any} propertyValue - Property value
   * @returns {object} Tag property query condition
   */
  createTagPropertyQuery(tagName, propertyName, propertyValue) {
    return {
      kind: 4,
      name: tagName,
      properties: [
        {
          name: propertyName,
          op: 1, // Equal operator
          value: propertyValue,
        },
      ],
    };
  },

  /**
   * Format query results as table
   * @param {Array} results - Query results
   * @returns {string} Formatted table string
   */
  formatResultsAsTable(results) {
    if (!results || !Array.isArray(results)) {
      return "Invalid query results";
    }

    let table = "ID\tTitle\tType\tCreated\n";
    table += "-\t-\t-\t-\n";

    results.forEach((item) => {
      table += `${item.id || "N/A"}\t${item.title || item.name || "N/A"}\t${
        item.type || "N/A"
      }\t${item.created || "N/A"}\n`;
    });

    return table;
  },

  /**
   * Create pagination query
   * @param {object} query - Base query object
   * @param {number} page - Page number
   * @param {number} pageSize - Items per page
   * @returns {object} Query with pagination
   */
  createPaginatedQuery(query, page = 1, pageSize = 50) {
    return {
      ...query,
      page,
      pageSize,
    };
  },

  /**
   * Create AND query from multiple conditions
   * @param {Array} conditions - Array of query conditions
   * @returns {object} AND query object
   */
  createAndQuery(conditions) {
    return {
      q: {
        kind: 100, // AND group
        conditions,
      },
    };
  },

  /**
   * Create OR query from multiple conditions
   * @param {Array} conditions - Array of query conditions
   * @returns {object} OR query object
   */
  createOrQuery(conditions) {
    return {
      q: {
        kind: 101, // OR group
        conditions,
      },
    };
  },

  /**
   * Validate repository ID
   * @param {string} repoId - Repository ID to validate
   * @returns {boolean} True if valid
   */
  validateRepoId(repoId) {
    return repoId && typeof repoId === 'string' && repoId.trim().length > 0;
  },

  /**
   * Validate block ID
   * @param {number} blockId - Block ID to validate
   * @returns {boolean} True if valid
   */
  validateBlockId(blockId) {
    return blockId && Number.isInteger(blockId) && blockId > 0;
  },

  /**
   * Sleep/delay function for rate limiting
   * @param {number} ms - Milliseconds to sleep
   * @returns {Promise} Promise that resolves after delay
   */
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  /**
   * Retry function with exponential backoff
   * @param {Function} fn - Function to retry
   * @param {number} maxRetries - Maximum number of retries
   * @param {number} baseDelay - Base delay in milliseconds
   * @returns {Promise} Promise that resolves with function result
   */
  async retryWithBackoff(fn, maxRetries = 3, baseDelay = 1000) {
    for (let i = 0; i <= maxRetries; i++) {
      try {
        return await fn();
      } catch (error) {
        if (i === maxRetries) {
          throw error;
        }
        const delay = baseDelay * Math.pow(2, i);
        await this.sleep(delay);
      }
    }
  }
};

export default OrcaUtils;
