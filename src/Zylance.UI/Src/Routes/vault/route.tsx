import { Box } from "@mui/material"
import { createFileRoute, Outlet } from "@tanstack/react-router"

import { AccountsPanel } from "@/Components/AccountsPanel/AccountsPanel.tsx"
import { MenuRibbon } from "@/Components/MenuRibbon/MenuRibbon.tsx"

export const Route = createFileRoute("/vault")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      {/* Top MenuRibbon spanning full width */}
      <MenuRibbon />

      {/* Main content area with AccountsPanel on left and Outlet for pages */}
      <Box
        sx={{
          display: "flex",
          flexGrow: 1,
          overflow: "hidden",
        }}
      >
        {/* Left panel with accounts list */}
        <AccountsPanel />

        {/* Main content area (Outlet) */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            overflow: "auto",
            position: "relative",
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}
