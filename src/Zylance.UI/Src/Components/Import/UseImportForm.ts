import { useAppForm } from "@/Integrations/tanstack-form/UseAppForm.tsx"
import type { AccountData } from "@Contract/models/Account"
import type { FileRef } from "@Contract/models/File"

interface FormState {
  importFile: FileRef | null
  accounts: AccountData[]
}

const defaultValues: FormState = {
  importFile: null,
  accounts: [],
}

export const useImportForm = () => {
  return useAppForm({
    defaultValues,
  })
}

export type ImportForm = ReturnType<typeof useImportForm>
