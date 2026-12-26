import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/vault/ledger/")({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/Ledger/Index"!</div>
}
