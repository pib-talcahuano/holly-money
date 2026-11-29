import { Ban, Copy, Download, Eye, MoreHorizontal, Pencil, Printer } from "lucide-react"
import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger
} from "iglesia-contable"

export function RowActions() {
  return (
    <div className="flex justify-center pt-2">
      <DropdownMenu defaultOpen>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          <MoreHorizontal data-icon="inline-start" />
          Acciones
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Movimiento #1042</DropdownMenuLabel>
            <DropdownMenuItem>
              <Eye />
              Ver detalle
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Pencil />
              Editar
              <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Copy />
              Duplicar
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Printer />
              Imprimir comprobante
            </DropdownMenuItem>
            <DropdownMenuItem disabled>
              <Download />
              Descargar adjunto
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <Ban />
            Anular movimiento
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export function CheckboxAndRadio() {
  return (
    <div className="flex justify-center pt-2">
      <DropdownMenu defaultOpen>
        <DropdownMenuTrigger render={<Button variant="outline" />}>Vista</DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Columnas visibles</DropdownMenuLabel>
            <DropdownMenuCheckboxItem checked>Categoría</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked>Entregado por</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={false}>Método de pago</DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>Ordenar por</DropdownMenuLabel>
            <DropdownMenuRadioGroup defaultValue="date">
              <DropdownMenuRadioItem value="date">Fecha</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="amount">Monto</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="name">Nombre</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
