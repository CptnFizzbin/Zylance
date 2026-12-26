import { createFormHook } from "@tanstack/react-form"

import {
  fieldContext,
  formContext,
} from "./AppFormContext.ts"
import { CheckboxField } from "./Fields/CheckboxField.tsx"
import { FilePickerField } from "./Fields/FilePickerField.tsx"
import { SelectField } from "./Fields/SelectField.tsx"
import { TextField } from "./Fields/TextField.tsx"

export const { useAppForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: {
    FilePickerField,
    SelectField,
    CheckboxField,
    TextField,
  },
  formComponents: {},
})
