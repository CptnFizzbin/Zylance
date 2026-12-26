import { ZylanceEvents } from "$Generated/ZylanceConstants.ts"
import type { ZylanceClient } from "@/Apis/Zylance/ZylanceClient.ts"

export function createDesktopApi(client: ZylanceClient) {
  return {
    emitExit: client.createEventEmitter(ZylanceEvents.Desktop_Exit),
  }
}

export type DesktopApi = ReturnType<typeof createDesktopApi>
