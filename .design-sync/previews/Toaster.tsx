import { useEffect } from "react"
import { Toaster, toast } from "iglesia-contable"

function useToastOnMount(fire: () => void) {
  useEffect(() => {
    const t = setTimeout(fire, 50)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

export function Success() {
  useToastOnMount(() =>
    toast.success("Movimiento registrado", {
      description: "Ingreso por diezmo de $250.000 guardado correctamente.",
      duration: Infinity
    })
  )
  return (
    <div style={{ position: "relative", width: 600, height: 280 }}>
      <Toaster />
    </div>
  )
}

export function Error() {
  useToastOnMount(() =>
    toast.error("Error al guardar presupuestos", {
      description: "No se pudo conectar con el servidor. Intenta nuevamente.",
      duration: Infinity
    })
  )
  return (
    <div style={{ position: "relative", width: 600, height: 280 }}>
      <Toaster />
    </div>
  )
}

export function Warning() {
  useToastOnMount(() =>
    toast.warning("Presupuesto casi agotado", {
      description: "El ministerio de Jóvenes ha usado el 92% de su presupuesto anual.",
      duration: Infinity
    })
  )
  return (
    <div style={{ position: "relative", width: 600, height: 280 }}>
      <Toaster />
    </div>
  )
}

export function Info() {
  useToastOnMount(() =>
    toast.info("Solicitud enviada a revisión", {
      description: "El tesorero será notificado por correo.",
      duration: Infinity
    })
  )
  return (
    <div style={{ position: "relative", width: 600, height: 280 }}>
      <Toaster />
    </div>
  )
}
