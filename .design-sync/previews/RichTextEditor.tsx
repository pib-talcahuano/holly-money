import { useState } from "react"
import { Button, RichTextEditor } from "iglesia-contable"

export function CommentComposer() {
  const [value, setValue] = useState(
    "Hola, adjunto la **cotización** para el retiro de jóvenes:\n\n- Transporte: $180.000\n- Alimentación: $245.000"
  )
  return (
    <div className="flex flex-col gap-2" style={{ width: 480 }}>
      <RichTextEditor value={value} onChange={setValue} placeholder="Escribe un comentario..." />
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">Ctrl/⌘ + Enter para enviar</span>
        <Button size="sm">Comentar</Button>
      </div>
    </div>
  )
}

export function EmptyPlaceholder() {
  const [value, setValue] = useState("")
  return (
    <div style={{ width: 480 }}>
      <RichTextEditor value={value} onChange={setValue} placeholder="Escribe un comentario..." />
    </div>
  )
}

export function Disabled() {
  const [value, setValue] = useState("Enviando comentario sobre la rendición de marzo...")
  return (
    <div style={{ width: 480 }}>
      <RichTextEditor
        value={value}
        onChange={setValue}
        placeholder="Escribe un comentario..."
        disabled
      />
    </div>
  )
}
