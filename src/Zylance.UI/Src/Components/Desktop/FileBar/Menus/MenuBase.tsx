import { Button, Grow, MenuList, Paper, Popper } from "@mui/material"
import type { FC, KeyboardEvent, PropsWithChildren } from "react"
import { useEffect, useRef, useState } from "react"

export interface MenuBarMenuProps extends PropsWithChildren {
  label: string
  open: boolean
  onClick: () => void
  onClose: () => void
}

export const FileBarMenu: FC<MenuBarMenuProps> = ({
  label,
  open,
  onClick,
  onClose,
  children,
}) => {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null)

  function handleListKeyDown(event: KeyboardEvent) {
    if (event.key === "Tab") {
      event.preventDefault()
    } else if (event.key === "Escape") {
      onClose()
    }
  }

  // return focus to the button when we transitioned from !open -> open
  const prevOpen = useRef(open)
  useEffect(() => {
    if (prevOpen.current && !open) {
      anchorEl?.focus()
    }

    prevOpen.current = open
  }, [open, anchorEl])

  return (
    <>
      <Button
        ref={setAnchorEl}
        id={`menuButton-${label}`}
        aria-controls={open ? `menu-${label}` : undefined}
        aria-expanded={open ? "true" : undefined}
        aria-haspopup="true"
        onClick={() => onClick()}
        sx={{
          "fontSize": "12px",
          "padding": "2px 4px",
          "color": "text.primary",
          "minWidth": 0,
          "textTransform": "capitalize",
          "borderRadius": 1,
          "transition": "all 0.2s ease-in-out",
          "&:hover": {
            backgroundColor: (theme) => `${theme.palette.primary.main}15`,
            color: "primary.main",
          },
          ...(open && {
            backgroundColor: (theme) => `${theme.palette.primary.main}20`,
            color: "primary.main",
          }),
        }}
      >
        {label}
      </Button>

      <Popper
        open={open}
        anchorEl={anchorEl}
        placement="bottom-start"
        transition
        disablePortal
      >
        {({ TransitionProps, placement }) => (
          <Grow
            {...TransitionProps}
            style={{
              transformOrigin:
                placement === "bottom-start" ? "left top" : "left bottom",
            }}
          >
            <Paper
              sx={{
                width: 320,
                maxWidth: "100%",
              }}
            >
              <MenuList
                dense
                autoFocusItem={open}
                role="menu"
                id={`menu-${label}`}
                aria-labelledby={`menuButton-${label}`}
                onKeyDown={handleListKeyDown}
              >
                {children}
              </MenuList>
            </Paper>
          </Grow>
        )}
      </Popper>
    </>
  )
}
