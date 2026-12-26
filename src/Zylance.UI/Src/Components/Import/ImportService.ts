import { createContext, useContext } from "react"

import type { AccountData } from "@Contract/models/Account"
import type { FileRef } from "@Contract/models/File"

import type { ImportForm } from "./UseImportForm.ts"

export type ImportStep =
  | "selectFile"
  | "reading"
  | "accounts"
  | "importing"
  | "finished"
  | "error"
  | "cancelled"

export interface ImportState {
  openDialog: () => void
  closeDialog: () => void
  uploadFile: (fileRef: FileRef) => void
  cancelImport: () => void
  setAccounts: (accounts: AccountData[]) => void

  reset: () => void

  form: ImportForm

  importId: string | null
  importStep: ImportStep
  setImportStep: (importStep: ImportStep) => void

  error: Error | null
  setError: (error: Error | null) => void
}

export const ImportContext = createContext<ImportState | null>(null)

export const useImportService = () => {
  const context = useContext(ImportContext)
  if (!context) {
    throw new Error("useImportService must be used within an ImportProvider")
  }
  return context
}
