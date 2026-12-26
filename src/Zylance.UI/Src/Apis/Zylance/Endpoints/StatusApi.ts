import { ZylanceActions } from "$Generated/ZylanceConstants.ts"
import type { ZylanceClient } from "@/Apis/Zylance/ZylanceClient.ts"
import type * as StatusTypes from "@Contract/api/Status"

export function createStatusApi(client: ZylanceClient) {
  return {
    getStatus: client.createRequestEndpoint<
      typeof ZylanceActions.Status_GetStatus,
      StatusTypes.GetStatusReq,
      StatusTypes.GetStatusRes
    >(ZylanceActions.Status_GetStatus),
  }
}

export type StatusApi = ReturnType<typeof createStatusApi>
