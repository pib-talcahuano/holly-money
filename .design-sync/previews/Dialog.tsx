import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Field,
  FieldGroup,
  FieldLabel,
  Input,
  Textarea
} from "iglesia-contable"

export function NewRequest() {
  return (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Nueva solicitud de fondos</DialogTitle>
          <DialogDescription>
            Ministerio de jóvenes · La solicitud será revisada por tesorería.
          </DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="req-amount">Monto solicitado</FieldLabel>
            <Input id="req-amount" defaultValue="$180.000" />
          </Field>
          <Field>
            <FieldLabel htmlFor="req-purpose">Propósito</FieldLabel>
            <Textarea
              id="req-purpose"
              defaultValue="Materiales para el campamento de jóvenes de verano."
            />
          </Field>
        </FieldGroup>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancelar</DialogClose>
          <Button>Enviar solicitud</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function ConfirmCancellation() {
  return (
    <Dialog defaultOpen>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>¿Anular este movimiento?</DialogTitle>
          <DialogDescription>
            Ofrenda del domingo 1 de marzo por $245.000. El movimiento quedará anulado y no se
            podrá volver a editar.
          </DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel htmlFor="cancel-reason">Motivo de anulación</FieldLabel>
          <Input id="cancel-reason" defaultValue="Registrado dos veces por error" />
        </Field>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Volver</DialogClose>
          <Button variant="destructive">Anular movimiento</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function Details() {
  return (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Transferencia registrada</DialogTitle>
          <DialogDescription>Ministerio de música · Solicitud #142</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Monto transferido</span>
            <span className="font-bold tabular-nums text-expense">$320.000</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Fecha</span>
            <span className="tabular-nums">12/03/2026</span>
          </div>
          <div className="flex items-center justify-between border-t border-border pt-3">
            <span className="font-semibold">Pendiente de rendir</span>
            <span className="font-heading text-lg font-extrabold tabular-nums">$320.000</span>
          </div>
        </div>
        <DialogFooter showCloseButton={false}>
          <DialogClose render={<Button />}>Entendido</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
