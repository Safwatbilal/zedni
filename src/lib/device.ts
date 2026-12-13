// معرّف هالجهاز: كود الاشتراك بينربط فيه (كود واحد = جهاز واحد، ومرة وحدة).
// بينعمل أول مرة وبينحفظ. TODO: بالتطبيق الأفضل معرّف الجهاز من Capacitor (@capacitor/device) لأنو ما بيروح لو انمسحت بيانات التطبيق.
const KEY = 'miras:device'

export function deviceId(): string {
  let id = localStorage.getItem(KEY)
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem(KEY, id)
  }
  return id
}
