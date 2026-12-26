declare module 'sql.js' {
  export interface Database {
    run(sql: string, params?: unknown[]): void
    exec(sql: string): { columns: string[]; values: (string | number | Uint8Array | null)[][] }[]
    export(): Uint8Array
    close(): void
  }
  export interface SqlJsStatic { Database: new (data?: Uint8Array) => Database }
  export default function init(config?: { locateFile?: (file: string) => string }): Promise<SqlJsStatic>
}
