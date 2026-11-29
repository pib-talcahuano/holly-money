import { HelpCircle, Paperclip } from "lucide-react"
import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "iglesia-contable"

export function IconButton() {
  return (
    <TooltipProvider>
      <div className="flex justify-center pt-10">
        <Tooltip defaultOpen>
          <TooltipTrigger
            render={<Button variant="outline" size="icon" aria-label="Ver comprobante" />}
          >
            <Paperclip />
          </TooltipTrigger>
          <TooltipContent>Ver comprobante adjunto</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}

export function HelpText() {
  return (
    <TooltipProvider>
      <div className="flex justify-center pt-6">
        <Tooltip defaultOpen>
          <TooltipTrigger
            render={
              <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground" />
            }
          >
            Saldo pendiente de rendir
            <HelpCircle className="size-4" />
          </TooltipTrigger>
          <TooltipContent side="bottom">
            Transferido al ministerio menos lo ya rendido con boletas.
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}
