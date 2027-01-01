import { DBSQLClient } from "@databricks/sql";
import { env } from "../config.js";

type Session = Awaited<ReturnType<DBSQLClient["openSession"]>>;

let client: DBSQLClient | null = null;
let sessionPromise: Promise<Session> | null = null;

async function getSession(): Promise<Session> {
  if (!sessionPromise) {
    sessionPromise = (async () => {
      const dbxClient = new DBSQLClient();

      try {
        await dbxClient.connect({
          host: env.DATABRICKS_SERVER_HOSTNAME,
          path: env.DATABRICKS_HTTP_PATH,
          token: env.DATABRICKS_TOKEN,
        });

        const openedSession = await dbxClient.openSession();
        client = dbxClient;
        return openedSession;
      } catch (error) {
        console.error("Error in gettingSession", error);
        await dbxClient.close().catch(() => {});
        throw error;
      }
    })().catch((error) => {
      // Allow later requests to retry after a failed connect/session attempt.
      sessionPromise = null;
      throw error;
    });
  }

  return sessionPromise;
}

export async function queryDatabricks<T extends Record<string, unknown>>(
  sql: string,
): Promise<T[]> {
  try {
    const session = await getSession();
    const sqlOperationResult = await session.executeStatement(sql, {
      runAsync: true,
    });

    try {
      return (await sqlOperationResult.fetchAll()) as T[];
    } finally {
      await sqlOperationResult.close().catch(() => {});
    }
  } catch (error) {
    console.error("Error in Querying Databricks", error);
    throw error;
  }
}

export async function pingDatabricks(): Promise<boolean> {
  const rows = await queryDatabricks<{ ok: number }>("SELECT 1 AS ok");
  return rows[0]?.ok === 1;
}
