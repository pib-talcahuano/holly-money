import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "iglesia-contable"

export function Conversation() {
  return (
    <BubbleGroup className="w-[420px]">
      <Bubble variant="muted">
        <BubbleContent>
          Hola, adjunté la cotización de los micrófonos para el Ministerio de Música.
        </BubbleContent>
      </Bubble>
      <Bubble variant="default" align="end">
        <BubbleContent>Gracias. La solicitud por $215.990 quedó aprobada.</BubbleContent>
      </Bubble>
      <Bubble variant="default" align="end">
        <BubbleContent>Registraré la transferencia mañana.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  )
}

export function Variants() {
  return (
    <BubbleGroup className="w-[420px]">
      <Bubble variant="default">
        <BubbleContent>Principal: solicitud aprobada.</BubbleContent>
      </Bubble>
      <Bubble variant="secondary">
        <BubbleContent>Secundario: transferencia registrada.</BubbleContent>
      </Bubble>
      <Bubble variant="muted">
        <BubbleContent>Atenuado: comentario del encargado.</BubbleContent>
      </Bubble>
      <Bubble variant="tinted">
        <BubbleContent>Teñido: nota de la comisión de finanzas.</BubbleContent>
      </Bubble>
      <Bubble variant="outline">
        <BubbleContent>Contorno: respuesta pendiente.</BubbleContent>
      </Bubble>
      <Bubble variant="destructive">
        <BubbleContent>Destructivo: solicitud rechazada por falta de respaldo.</BubbleContent>
      </Bubble>
      <Bubble variant="ghost">
        <BubbleContent>Fantasma: texto sin fondo.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  )
}

export function WithReactions() {
  return (
    <BubbleGroup className="w-[420px] gap-6 py-2">
      <Bubble variant="muted">
        <BubbleContent>Ya subí la boleta de la rendición, quedó todo cuadrado.</BubbleContent>
        <BubbleReactions>👍 2</BubbleReactions>
      </Bubble>
      <Bubble variant="default" align="end">
        <BubbleContent>¡Excelente, muchas gracias!</BubbleContent>
        <BubbleReactions align="start">🙏</BubbleReactions>
      </Bubble>
    </BubbleGroup>
  )
}
