import {
  Button,
  DialogActions,
  DialogContent,
  LinearProgress,
} from "@mui/material"
import type { FC } from "react"

import { useImportService } from "@/Components/Import/ImportService.ts"

export const ImportingDialogContent: FC = () => {
  const { cancelImport } = useImportService()

  return (
    <>
      <DialogContent>
        Importing transactions...
        <LinearProgress />
      </DialogContent>
      <DialogActions>
        <Button onClick={cancelImport}>Cancel</Button>
      </DialogActions>
    </>
  )
}
