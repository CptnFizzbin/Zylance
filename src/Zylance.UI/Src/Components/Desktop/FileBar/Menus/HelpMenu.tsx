import InfoOutlineIcon from "@mui/icons-material/InfoOutlined"
import { ListItemIcon, ListItemText, MenuItem } from "@mui/material"
import type { FC } from "react"
import { useState } from "react"

import { AboutDialog } from "@/Components/About/AboutDialog.tsx"

import type { MenuBarMenuProps } from "./MenuBase.tsx"
import { FileBarMenu } from "./MenuBase.tsx"

export const HelpMenu: FC<Omit<MenuBarMenuProps, "label">> = ({
  onClose,
  ...props
}) => {
  const [aboutDialogOpen, setAboutDialogOpen] = useState(false)

  return (
    <>
      <FileBarMenu {...props} label="Help" onClose={onClose}>
        <MenuItem
          onClick={() => {
            setAboutDialogOpen(true)
            onClose()
          }}
        >
          <ListItemIcon>
            <InfoOutlineIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>About Zylance</ListItemText>
        </MenuItem>
      </FileBarMenu>

      <AboutDialog
        open={aboutDialogOpen}
        onClose={() => setAboutDialogOpen(false)}
      />
    </>
  )
}
