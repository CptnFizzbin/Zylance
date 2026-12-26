import { Dialog, DialogTitle } from "@mui/material"
import type { FC } from "react"

import { AccountsDialogContent } from "./DialogContent/AccountsDialogContent.tsx"
import { CancelledDialogContent } from "./DialogContent/CancelledDialogContent.tsx"
import { ErrorDialogContent } from "./DialogContent/ErrorDialogContent.tsx"
import { FinishedDialogContent } from "./DialogContent/FinishedDialogContent.tsx"
import { ImportingDialogContent } from "./DialogContent/ImportingDialogContent.tsx"
import { ReadingDialogContent } from "./DialogContent/ReadingDialogContent.tsx"
import { SelectFileDialogContent } from "./DialogContent/SelectFileDialogContent.tsx"
import { useImportService } from "./ImportService.ts"

export interface ImportDialogProps {
  open: boolean
}

export const ImportDialog: FC<ImportDialogProps> = ({ open }) => {
  const { importStep, reset } = useImportService()

  let dialogContent = null
  switch (importStep) {
    case "selectFile":
      dialogContent = <SelectFileDialogContent />
      break
    case "reading":
      dialogContent = <ReadingDialogContent />
      break
    case "accounts":
      dialogContent = <AccountsDialogContent />
      break
    case "importing":
      dialogContent = <ImportingDialogContent />
      break
    case "finished":
      dialogContent = <FinishedDialogContent />
      break
    case "error":
      dialogContent = <ErrorDialogContent />
      break
    case "cancelled":
      dialogContent = <CancelledDialogContent />
      break
  }

  return (
    <Dialog open={open} slotProps={{ transition: { onExited: () => reset() } }}>
      <DialogTitle>Import Transactions</DialogTitle>
      <form>{dialogContent}</form>
    </Dialog>
  )
}
