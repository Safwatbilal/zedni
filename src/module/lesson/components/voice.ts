import { useState } from 'react'
import { useT } from '@/lib/i18n'
import { assignSegments, splitSegments } from '../grade'

// وين بيروح كلام زر الصوت (الشريط تحت، VoiceDock) بكل نوع سؤال.

export const joinText = (a: string, b: string) => [a.trim(), b.trim()].filter(Boolean).join(' ')

/**
 * وين بيروح الصوت: begin() بتنادى لحظة كبس الزر (بتحفظ الحالة وقتها وبتختار الخانة)،
 * وبترجّع apply(الكلام) اللي بتنادى مع كل نتيجة لايف، و note (وين عم يكتب).
 */
export type Voice = {
  begin: () => { apply: (spoken: string) => void; note?: string }
  /** خلص التسجيل */
  end?: () => void
  /** لغة التعرّف على الكلام (افتراضي العربي)؛ أسئلة الإنكليزي: ['en-US', 'en'] */
  lang?: string[]
}

/** لغة الصوت لسؤال: نص إنكليزي ← تعرّف إنكليزي */
export const voiceLang = (q: string) => (/[A-Za-z]/.test(q) && !/[\u0600-\u06FF]/.test(q) ? (isFrench(q) ? ['fr-FR', 'fr'] : ['en-US', 'en']) : undefined)

/** French or English? French accents, or more French little words than English ones */
const FR_WORDS = /\b(le|la|les|des|une|est|et|du|pour|avec|dans|vous|nous|je|tu|ce|cette|qui|que|sur|au|aux|pas)\b/gi
const EN_WORDS = /\b(the|is|are|and|of|to|in|with|you|we|he|she|it|this|that|what|was|were)\b/gi
const isFrench = (q: string) => /[àâçéèêëîïôûùüœ]/i.test(q) || (q.match(FR_WORDS)?.length ?? 0) > (q.match(EN_WORDS)?.length ?? 0)

/**
 * الصوت لخانات مرقّمة: إذا الطالب قال أرقام («واحد كذا، اتنين كذا») كل كلام بيروح لخانته،
 * وإلا كله بيروح للخانة المختارة (بينضاف بعد اللي فيها). الخانات التانية بتضل متل ما هي.
 */
export function fillCells(base: string[], target: number, spoken: string): string[] {
  if (splitSegments(spoken).some((s) => s.n !== undefined)) {
    const said = assignSegments(spoken, base.length)
    return base.map((c, i) => said[i] || c)
  }
  return base.map((c, i) => (i === target ? joinText(c, spoken) : c))
}

/** الخانة اللي بيروح لها الصوت: اللي كبس عليها الطالب آخر شي، وإلا أول خانة فاضية */
export const voiceTarget = (focus: number | null, values: string[]) => focus ?? Math.max(0, values.findIndex((v) => !v.trim()))

/** زر الصوت لخانات مرقّمة: focus بتتحدّث من الخانات، و active = الخانة اللي عم ينكتب فيها هلق */
export function useCellVoice(cells: string[], setCells: (c: string[]) => void) {
  const t = useT()
  const [focus, setFocus] = useState<number | null>(null)
  const [active, setActive] = useState<number | null>(null)
  const voice: Voice = {
    begin: () => {
      const base = cells
      const target = voiceTarget(focus, base)
      setActive(target)
      return { apply: (spoken) => setCells(fillCells(base, target, spoken)), note: t('answer.voiceCell', { n: target + 1 }) }
    },
    end: () => setActive(null),
  }
  return { voice, setFocus, active }
}
