import { Check } from "lucide-react"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage
} from "iglesia-contable"

const photo =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' fill='#c7d7f5'/><circle cx='32' cy='25' r='12' fill='#5b7bb8'/><path d='M10 60c3-13 12-19 22-19s19 6 22 19z' fill='#5b7bb8'/></svg>`
  )

export function Sizes() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="sm">
        <AvatarFallback>MP</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>MP</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>MP</AvatarFallback>
      </Avatar>
    </div>
  )
}

export function WithImage() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="lg">
        <AvatarImage src={photo} alt="Carolina Muñoz" />
        <AvatarFallback>CM</AvatarFallback>
      </Avatar>
      <div className="flex flex-col">
        <span className="text-sm font-semibold">Carolina Muñoz</span>
        <span className="text-xs text-muted-foreground">Tesorera · carolina@pibtalcahuano.com</span>
      </div>
    </div>
  )
}

export function WithBadge() {
  return (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarFallback>JP</AvatarFallback>
        <AvatarBadge />
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>RS</AvatarFallback>
        <AvatarBadge>
          <Check />
        </AvatarBadge>
      </Avatar>
    </div>
  )
}

export function Group() {
  return (
    <AvatarGroup>
      <Avatar size="lg">
        <AvatarFallback>CM</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>JP</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>RS</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+4</AvatarGroupCount>
    </AvatarGroup>
  )
}
