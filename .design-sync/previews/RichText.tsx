import { RichText } from "iglesia-contable"

export function Formatted() {
  return (
    <div className="text-sm" style={{ width: 420 }}>
      <RichText>
        {`Adjunto la **boleta** del almuerzo de jóvenes. Detalle:

- Pan y bebidas: $38.500
- Carnes: $64.200
- Desechables: _$12.300_

Más información en [la planilla compartida](https://example.com).`}
      </RichText>
    </div>
  )
}

export function NumberedList() {
  return (
    <div className="text-sm" style={{ width: 420 }}>
      <RichText>
        {`Pasos para rendir la solicitud:

1. Subir la boleta o factura
2. Indicar el monto efectivamente gastado
3. Devolver el **saldo sobrante** a tesorería`}
      </RichText>
    </div>
  )
}

export function PlainText() {
  return (
    <div className="text-sm text-muted-foreground" style={{ width: 420 }}>
      <RichText>
        {`Aprobado. La transferencia se realizará el lunes.
Recuerda rendir antes de fin de mes.`}
      </RichText>
    </div>
  )
}
