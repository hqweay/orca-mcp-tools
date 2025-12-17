/**
 * OrcaQueryBuilder - Advanced query builder for Orca MCP API
 * @author Orca MCP Tools Team
 * @version 1.0.0
 */

export class OrcaQueryBuilder {
  constructor() {
    this.query = {
      q: { kind: 100, conditions: [] }, // Default to AND group
    };
  }

  /**
   * Add tag query condition
   * @param {string} tagName - Tag name
   * @returns {OrcaQueryBuilder}
   */
  withTag(tagName) {
    this.query.q.conditions.push({
      kind: 4,
      name: tagName,
    });
    return this;
  }

  /**
   * Add text search condition
   * @param {string} text - Search text
   * @returns {OrcaQueryBuilder}
   */
  withText(text) {
    this.query.q.conditions.push({
      kind: 8,
      text: text,
    });
    return this;
  }

  /**
   * Add block properties query condition
   * @param {object} properties - Block properties
   * @returns {OrcaQueryBuilder}
   */
  withBlockProperties(properties) {
    this.query.q.conditions.push({
      kind: 9,
      properties: properties,
    });
    return this;
  }

  /**
   * Add task query condition
   * @param {boolean} completed - Task completion status
   * @returns {OrcaQueryBuilder}
   */
  withTaskStatus(completed) {
    this.query.q.conditions.push({
      kind: 11,
      completed: completed,
    });
    return this;
  }

  /**
   * Add date range query
   * @param {object} start - Start date
   * @param {object} end - End date
   * @returns {OrcaQueryBuilder}
   */
  withDateRange(start, end) {
    this.query.q.conditions.push({
      kind: 3,
      start: start,
      end: end,
    });
    return this;
  }

  /**
   * Set OR query group
   * @returns {OrcaQueryBuilder}
   */
  or() {
    this.query.q.kind = 101; // OR group
    return this;
  }

  /**
   * Build query object
   * @returns {object} Complete query object
   */
  build() {
    return this.query;
  }
}

export default OrcaQueryBuilder;