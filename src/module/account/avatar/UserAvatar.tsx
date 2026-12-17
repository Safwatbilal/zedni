import { useState } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/module/auth/store/auth-store'

/**
 * The student's photo, round. No photo (or it fails to load, e.g. offline the first time): the default
 * grey silhouette, like the home header always had.
 */
export default function UserAvatar({ size, className }: { size: number; className?: string }) {
  const avatar = useAuthStore((s) => s.avatar)
  const [broken, setBroken] = useState<string | null>(null)
  if (!avatar || broken === avatar)
    return <IconRenderer name="avatar_default" width={size} height={size} aria-hidden className={cn('shrink-0 text-[#c7c7c7] dark:text-[#4d4d4a]', className)} />
  return (
    <img
      src={avatar}
      alt=""
      width={size}
      height={size}
      onError={() => setBroken(avatar)}
      className={cn('shrink-0 rounded-full bg-muted object-cover', className)}
      style={{ width: size, height: size }}
    />
  )
}
