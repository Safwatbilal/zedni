import { useRef, useState, type ChangeEvent } from 'react'
import { createPortal } from 'react-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { toast } from '@/components/ui/toast'
import { ApiError } from '@/lib/api'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/module/auth/store/auth-store'
import { removeAvatar, uploadAvatar } from '../me'
import AvatarCropSheet from './AvatarCropSheet'
import UserAvatar from './UserAvatar'

/** Before the crop: anything bigger is refused (the upload itself is the 512px crop, ~50 KB) */
const MAX_PICK_BYTES = 15 * 1024 * 1024

/**
 * The photo on «حسابي», Instagram style: tap → the photo big on a dark blurred screen with a pen;
 * the pen → a small menu under the photo: «اختيار من المعرض», «التقاط صورة», «حذف الصورة» (red, only with a photo).
 * Picked → crop sheet → upload. No share / WhatsApp / Facebook import: Zedni has no public profile.
 */
export default function AvatarButton({ size = 56 }: { size?: number }) {
  const t = useT()
  const avatar = useAuthStore((s) => s.avatar)
  const library = useRef<HTMLInputElement>(null)
  const camera = useRef<HTMLInputElement>(null)
  const [viewer, setViewer] = useState(false)
  const [menu, setMenu] = useState(false)
  const [picked, setPicked] = useState<File | null>(null)
  const [busy, setBusy] = useState(false)

  const close = () => {
    setMenu(false)
    setViewer(false)
  }
  const openPicker = (which: 'library' | 'camera') => {
    close()
    ;(which === 'library' ? library : camera).current?.click()
  }

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    // Android's WebView often gives a gallery photo no type at all (file.type === ''): only refuse a known non-image.
    // Whether it really is a picture is decided by the crop sheet loading it (onUnreadable).
    if (file.type && !file.type.startsWith('image/')) return void toast.error(t('profile.avatar.badType'))
    if (file.size > MAX_PICK_BYTES) return void toast.error(t('profile.avatar.tooBig'))
    setPicked(file)
  }

  const run = async (job: () => Promise<void>, done: string) => {
    setBusy(true)
    try {
      await job()
      toast.success(t(done))
    } catch (e) {
      // The server names the reason (profile.errors.*), else offline / server error
      toast.error(t(e instanceof ApiError && e.code.startsWith('profile.') ? e.code : 'profile.avatar.error'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <button
        type="button"
        disabled={busy}
        onClick={() => setViewer(true)}
        aria-label={t('profile.avatar.title')}
        className="relative shrink-0 rounded-full active:scale-95"
      >
        <UserAvatar size={size} />
        {/* Uploading: the photo pulses until the server answers */}
        {busy && <span className="absolute inset-0 animate-pulse rounded-full bg-white/60" />}
      </button>
      <input ref={library} type="file" accept="image/*" hidden onChange={onFile} />
      {/* capture: straight to the camera (front camera for a face) */}
      <input ref={camera} type="file" accept="image/*" capture="user" hidden onChange={onFile} />

      {viewer &&
        createPortal(
          <div className="fixed inset-0 z-50 animate-[fade-in_0.2s_ease-out]" role="dialog" aria-modal="true" aria-label={t('profile.avatar.title')}>
            {/* Same backdrop as every sheet in the app (sheet-backdrop): the page stays visible, lightly tinted and blurred */}
            <button type="button" aria-label={t('home.close')} onClick={close} className="absolute inset-0 sheet-backdrop" />

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="pointer-events-auto relative animate-[sheet-up_0.35s_cubic-bezier(0.2,0.9,0.3,1)]">
                <UserAvatar size={260} className="rounded-full shadow-[0_12px_40px_rgb(0_0_0/0.18)] ring-4 ring-card" />
                <button
                  type="button"
                  onClick={() => setMenu((m) => !m)}
                  aria-label={t(avatar ? 'profile.avatar.change' : 'profile.avatar.add')}
                  aria-expanded={menu}
                  className="absolute end-3 bottom-3 grid size-12 place-items-center rounded-full bg-card text-ink shadow-md ring-1 ring-rule active:scale-95"
                >
                  <IconRenderer name="edit_outlined" width={20} height={20} />
                </button>

                {/* The menu opens under the photo, over its lower part (like Instagram) */}
                {menu && (
                  <div
                    role="menu"
                    className="absolute inset-x-0 top-[calc(100%-36px)] z-10 mx-auto w-64 origin-top animate-[fade-in_0.15s_ease-out] overflow-hidden rounded-2xl bg-card py-1.5 text-ink shadow-[0_12px_40px_rgb(0_0_0/0.18)] ring-1 ring-rule"
                  >
                    <MenuItem icon="image_outlined" label={t('profile.avatar.library')} onClick={() => openPicker('library')} />
                    <MenuItem icon="camera_outlined" label={t('profile.avatar.camera')} onClick={() => openPicker('camera')} />
                    {avatar && (
                      <MenuItem
                        icon="bin_outlined"
                        label={t('profile.avatar.remove')}
                        danger
                        onClick={() => {
                          close()
                          void run(removeAvatar, 'profile.avatar.removed')
                        }}
                      />
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}

      {picked && (
        <AvatarCropSheet
          file={picked}
          onCancel={() => setPicked(null)}
          onUnreadable={() => {
            setPicked(null)
            toast.error(t('profile.avatar.badType'))
          }}
          onConfirm={(blob) => {
            setPicked(null)
            void run(() => uploadAvatar(blob), 'profile.avatar.saved')
          }}
        />
      )}
    </>
  )
}

function MenuItem({ icon, label, danger, onClick }: { icon: 'image_outlined' | 'camera_outlined' | 'bin_outlined'; label: string; danger?: boolean; onClick: () => void }) {
  return (
    <button type="button" role="menuitem" onClick={onClick} className={cn('flex h-13 w-full items-center gap-3.5 px-4 text-start text-[15px] font-bold active:bg-sheet-card', danger && 'text-destructive')}>
      <IconRenderer name={icon} width={22} height={22} />
      {label}
    </button>
  )
}
