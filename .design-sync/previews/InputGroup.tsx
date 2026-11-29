import { Search, Mail, X, Copy } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea
} from "iglesia-contable"

export function WithIcon() {
  return (
    <div className="w-[380px]">
      <InputGroup>
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput placeholder="Buscar movimientos por nombre o nota" />
      </InputGroup>
    </div>
  )
}

export function WithText() {
  return (
    <div className="flex w-[380px] flex-col gap-3">
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>$</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput defaultValue="1.250.000" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>CLP</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput defaultValue="tesoreria" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>@pibtalcahuano.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export function WithButton() {
  return (
    <div className="flex w-[380px] flex-col gap-3">
      <InputGroup>
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput defaultValue="Ofrenda misionera" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Limpiar búsqueda">
            <X />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput readOnly defaultValue="diezmos@pibtalcahuano.com" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="secondary">
            <Copy />
            Copiar
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export function WithTextarea() {
  return (
    <div className="w-[420px]">
      <InputGroup>
        <InputGroupTextarea
          placeholder="Escribe un comentario para el ministro…"
          defaultValue="La rendición necesita la boleta del supermercado."
        />
        <InputGroupAddon align="block-end" className="border-t">
          <InputGroupText>48/500 caracteres</InputGroupText>
          <InputGroupButton variant="default" size="sm" className="ml-auto">
            Comentar
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export function Invalid() {
  return (
    <div className="flex w-[380px] flex-col gap-2">
      <InputGroup>
        <InputGroupAddon>
          <Mail />
        </InputGroupAddon>
        <InputGroupInput aria-invalid="true" defaultValue="tesoreria@" />
      </InputGroup>
      <p className="text-sm text-destructive">Ingresa un correo electrónico válido</p>
    </div>
  )
}
