/**
 * TypeScript definitions for Orca MCP Tools
 * @author Orca MCP Tools Team
 * @version 1.0.0
 */

export interface OrcaMcpToolOptions {
  baseURL?: string;
  token?: string;
  timeout?: number;
  retries?: number;
}

export interface QueryCondition {
  kind: number;
  [key: string]: any;
}

export interface QueryGroup {
  kind: number;
  conditions?: QueryCondition[];
  [key: string]: any;
}

export interface QueryDescription {
  q: QueryGroup | QueryCondition;
  excludeId?: string;
  sort?: Array<[string, 'ASC' | 'DESC']>;
  page?: number;
  pageSize?: number;
  tagName?: string;
  groupBy?: string;
  group?: string;
  stats?: string[];
  asTable?: boolean;
  asCalendar?: {
    field: 'created' | 'modified' | 'journal';
    start: string;
    end: string;
  };
}

export interface TagInfo {
  id?: string;
  name?: string;
  [key: string]: any;
}

export interface PageInfo {
  id?: string;
  title?: string;
  name?: string;
  type?: string;
  created?: string;
  [key: string]: any;
}

export interface BlockInfo {
  id?: string;
  title?: string;
  name?: string;
  type?: string;
  created?: string;
  [key: string]: any;
}

export interface JournalInfo {
  id?: string;
  [key: string]: any;
}

export interface SearchResult {
  content?: BlockInfo[];
  [key: string]: any;
}

export interface InsertResult {
  content?: {
    id?: string;
    [key: string]: any;
  };
  [key: string]: any;
}

export interface CreatePageResult {
  content?: {
    id?: string;
    [key: string]: any;
  };
  [key: string]: any;
}

export declare class OrcaMcpTool {
  constructor(baseURL?: string, token?: string);
  
  // Tag and Page Management
  getTags(repoId: string, pageNum?: number, pageSize?: number): Promise<TagInfo[]>;
  getPages(repoId: string, pageNum?: number, pageSize?: number): Promise<PageInfo[]>;
  createPage(repoId: string, name: string): Promise<CreatePageResult>;
  searchAliases(repoId: string, names: string[]): Promise<SearchResult>;
  
  // Content Retrieval
  getPage(repoId: string, blockId: number): Promise<PageInfo>;
  getBlocksText(repoId: string, blockIds: number[]): Promise<SearchResult>;
  getTodayJournal(repoId: string): Promise<JournalInfo>;
  queryBlocks(repoId: string, query: QueryDescription): Promise<SearchResult>;
  
  // Content Operations
  insertMarkdown(repoId: string, refBlockId: number, text: string): Promise<InsertResult>;
  
  // Internal method
  sendRequest(method: string, params?: any): Promise<any>;
}

export declare class OrcaQueryBuilder {
  constructor();
  withTag(tagName: string): OrcaQueryBuilder;
  withText(text: string): OrcaQueryBuilder;
  withBlockProperties(properties: any): OrcaQueryBuilder;
  withTaskStatus(completed: boolean): OrcaQueryBuilder;
  withDateRange(start: any, end: any): OrcaQueryBuilder;
  or(): OrcaQueryBuilder;
  build(): QueryDescription;
}

export declare const OrcaUtils: {
  createDateQuery(type: 'created' | 'modified' | 'journal', startDate: Date, endDate: Date): QueryCondition;
  createRelativeDateQuery(type: 'created' | 'modified' | 'journal', value: number, unit: 's' | 'm' | 'h' | 'd' | 'w' | 'M' | 'y'): QueryCondition;
  createTagPropertyQuery(tagName: string, propertyName: string, propertyValue: any): QueryCondition;
  formatResultsAsTable(results: any[]): string;
  createPaginatedQuery(query: QueryDescription, page?: number, pageSize?: number): QueryDescription;
  createAndQuery(conditions: QueryCondition[]): QueryDescription;
  createOrQuery(conditions: QueryCondition[]): QueryDescription;
  validateRepoId(repoId: string): boolean;
  validateBlockId(blockId: number): boolean;
  sleep(ms: number): Promise<void>;
  retryWithBackoff<T>(fn: () => Promise<T>, maxRetries?: number, baseDelay?: number): Promise<T>;
};

export declare const orca: OrcaMcpTool;

declare const _default: {
  OrcaMcpTool: typeof OrcaMcpTool;
  OrcaQueryBuilder: typeof OrcaQueryBuilder;
  OrcaUtils: typeof OrcaUtils;
  orca: OrcaMcpTool;
};

export default _default;