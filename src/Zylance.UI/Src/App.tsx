import { Stack } from "@mui/material"
import { createRouter, RouterProvider } from "@tanstack/react-router"
import type { FC } from "react"

import { BackgroundProgressBar } from "./Components/Background/BackgroundProgressBar.tsx"
import { DesktopMenuBar } from "./Components/Desktop/FileBar/DesktopMenuBar.tsx"
import { ImportProvider } from "./Components/Import/ImportContext.tsx"
import { useIsDesktop } from "./Components/Runtime/Hooks/UseRuntime.ts"
import { useZylance } from "./Hooks/UseZylance.ts"
import * as TanStackQueryProvider from "./Integrations/tanstack-query/RootProvider.tsx"
import { routeTree } from "./routeTree.gen.ts"

export const TanStackQueryProviderContext = TanStackQueryProvider.getContext()

const router = createRouter({
  routeTree,
  context: {
    ...TanStackQueryProviderContext,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Will be provided in App component
    zylance: undefined as any,
  },
  defaultPreload: "intent",
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0,
})

// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}

export const App: FC = () => {
  const isDesktop = useIsDesktop()
  const zylance = useZylance()

  return (
    <ImportProvider>
      <Stack sx={{ height: "100vh" }}>
        {isDesktop && <DesktopMenuBar />}
        <Stack sx={{ flexGrow: 1, overflow: "auto", position: "relative" }}>
          <BackgroundProgressBar />

          <RouterProvider router={router} context={{ zylance }} />
        </Stack>
      </Stack>
    </ImportProvider>
  )
}
