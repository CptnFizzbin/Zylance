import * as Endpoints from "./Endpoints/index.ts"
import { getTransport } from "./Transports/ITransport.ts"
import { ZylanceClient } from "./ZylanceClient.ts"

export async function createZylanceApi() {
  const transport = await getTransport()
  const client = new ZylanceClient(transport)

  return {
    observeEvent: client.observeEvent.bind(client),

    desktop: Endpoints.createDesktopApi(client),
    status: Endpoints.createStatusApi(client),
    echo: Endpoints.createEchoApi(client),
    files: Endpoints.createFileApi(client),
    vault: Endpoints.createVaultApi(client),
    background: Endpoints.createBackgroundApi(client),
    account: Endpoints.createAccountApi(client),
    ledger: Endpoints.createLedgerApi(client),
    import: Endpoints.createImportApi(client),
  }
}

export const zylanceApiPromise = createZylanceApi()

export type ZylanceApi = Awaited<typeof zylanceApiPromise>
