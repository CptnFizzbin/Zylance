import { ZylanceActions } from "$Generated/ZylanceConstants.ts"
import type { ZylanceClient } from "@/Apis/Zylance/ZylanceClient.ts"
import type * as FileTypes from "@Contract/api/File"

export function createFileApi(client: ZylanceClient) {
  return {
    selectFile: client.createRequestEndpoint<
      typeof ZylanceActions.File_SelectFile,
      FileTypes.SelectFileReq,
      FileTypes.SelectFileRes
    >(ZylanceActions.File_SelectFile),

    createFile: client.createRequestEndpoint<
      typeof ZylanceActions.File_CreateFile,
      FileTypes.CreateFileReq,
      FileTypes.CreateFileRes
    >(ZylanceActions.File_CreateFile),

    saveFile: client.createRequestEndpoint<
      typeof ZylanceActions.File_SaveFile,
      FileTypes.SaveFileReq,
      void
    >(ZylanceActions.File_SaveFile),

    getFile: client.createRequestEndpoint<
      typeof ZylanceActions.File_GetFile,
      FileTypes.GetFileReq,
      FileTypes.FileContentRes
    >(ZylanceActions.File_GetFile),
  }
}

export type FileApi = ReturnType<typeof createFileApi>
