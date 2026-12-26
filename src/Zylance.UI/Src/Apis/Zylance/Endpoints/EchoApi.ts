import { ZylanceActions } from "$Generated/ZylanceConstants.ts"
import type { ZylanceClient } from "@/Apis/Zylance/ZylanceClient.ts"
import type * as EchoTypes from "@Contract/api/Echo"

export function createEchoApi(client: ZylanceClient) {
  return {
    echoMessage: client.createRequestEndpoint<
      typeof ZylanceActions.Echo_EchoMessage,
      EchoTypes.EchoReq,
      EchoTypes.EchoRes
    >(ZylanceActions.Echo_EchoMessage),
  }
}

export type EchoApi = ReturnType<typeof createEchoApi>
