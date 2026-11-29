import {
  ArrowLeftRight,
  Banknote,
  ChevronRight,
  ChevronsUpDown,
  ClipboardList,
  HandCoins,
  Landmark,
  LayoutDashboard,
  PanelLeft,
  Wallet
} from "lucide-react"
import {
  Avatar,
  AvatarFallback,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  Skeleton
} from "iglesia-contable"

const NAV_GROUPS = [
  {
    label: "Principal",
    links: [{ label: "Dashboard", icon: LayoutDashboard }]
  },
  {
    label: "Finanzas",
    links: [
      { label: "Movimientos", icon: ArrowLeftRight, active: true },
      { label: "Diezmadores", icon: HandCoins },
      { label: "Remuneraciones", icon: Banknote },
      { label: "Presupuesto", icon: Wallet }
    ]
  },
  {
    label: "Ministerios",
    links: [{ label: "Solicitudes", icon: ClipboardList }]
  }
]

export function AppShell() {
  return (
    <SidebarProvider className="min-h-0" style={{ height: 560 }}>
      <Sidebar style={{ height: 560 }}>
        <SidebarHeader>
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex aspect-square size-9 flex-none items-center justify-center rounded-[10px] bg-white/[0.18] text-white">
              <Landmark className="size-5" />
            </div>
            <div className="grid flex-1 text-left">
              <span className="truncate text-[13.5px] leading-[1.2] font-bold text-sidebar-foreground">
                Sistema Contable
              </span>
              <span className="truncate text-[11px] font-medium text-sidebar-foreground/50">
                PIBT
              </span>
            </div>
          </a>
        </SidebarHeader>
        <SidebarContent>
          {NAV_GROUPS.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.links.map((link) => (
                    <SidebarMenuItem key={link.label}>
                      <SidebarMenuButton isActive={link.active} tooltip={link.label}>
                        <link.icon />
                        <span className="font-sans text-[13px]">{link.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton className="h-auto gap-2.5 rounded-[11px] p-2 hover:bg-white/10">
                <Avatar className="size-8">
                  <AvatarFallback className="bg-white/20 text-xs font-bold text-white">
                    MG
                  </AvatarFallback>
                </Avatar>
                <div className="grid min-w-0 flex-1 text-left leading-tight">
                  <span className="truncate text-[12.5px] font-semibold text-sidebar-foreground">
                    María González
                  </span>
                  <span className="truncate text-[11px] text-sidebar-foreground/50">Tesorero</span>
                </div>
                <ChevronsUpDown className="size-[15px] flex-none text-sidebar-foreground/50" />
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 w-full flex-none items-center gap-3 border-b bg-background px-5">
          <Button
            variant="outline"
            size="icon-sm"
            className="rounded-[8px] text-muted-foreground shadow-none"
            aria-label="Toggle sidebar"
          >
            <PanelLeft className="size-4" />
          </Button>
          <Breadcrumb>
            <BreadcrumbList className="flex-nowrap gap-1.5 text-[13px] text-muted-foreground/70">
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Sistema Contable</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>
                <ChevronRight className="size-[13px]" />
              </BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbPage className="font-semibold text-foreground">Movimientos</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-6">
          <div>
            <h1 className="font-heading text-2xl font-extrabold">Movimientos</h1>
            <p className="text-sm text-muted-foreground">Ingresos y egresos de marzo 2026</p>
          </div>
          <div className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4 text-sm">
            {[
              ["Diezmo · Juan Pérez", "$120.000", "text-income"],
              ["Ofrenda culto dominical", "$356.400", "text-income"],
              ["Pago luz templo", "$84.230", "text-expense"]
            ].map(([label, amount, tone], i) => (
              <div
                key={label}
                className={`flex items-center justify-between ${i < 2 ? "border-b border-border pb-2" : ""}`}
              >
                <span>{label}</span>
                <span className={`font-bold tabular-nums ${tone}`}>{amount}</span>
              </div>
            ))}
          </div>
          <Skeleton className="rounded-xl" style={{ height: 96 }} />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
