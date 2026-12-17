import { useContext, useEffect, useMemo, useRef, useState } from 'react'
import { AnswerContext, InlineContext, MarksContext, RulesContext } from './rules-context'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { playSound } from '@/lib/sound'
import { cn } from '@/lib/utils'
import type { Item, Step } from '../types'
import ExplainSheet from './explain/ExplainSheet'
import MathText from './MathText'
import { isLatin, ItemHead, RevealButton, keycapClass, pillClass, stateOf } from './shared'

type Exercise = Extract<Item, { kind: 'exercise' }>
type FlatStep = Step & { part: number }
/** picked = -1: كشف الجواب بالتلميح الأخير */
type Done = { picked: number; ok: boolean }

/** خيارات طويلة (متل كتابة الطريقة) بتنعرض كل واحد بسطر */
const isLong = (c: string[]) => c.some((x) => x.replace(/[$\s]/g, '').length > 8)
const isYesNo = (c: string[]) => c.length === 2 && c[0] === 'نعم' && c[1] === 'لا'
/** الخيارات بترتيب عشوائي (بالمحتوى الصح غالباً أول خيار، فمنخلطها كل مرة) — «نعم / لا» بتضل بترتيبها */
function shuffleStep(s: Step): Step {
  if (isYesNo(s.choices)) return s
  const order = s.choices.map((_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return { ...s, choices: order.map((i) => s.choices[i]), answer: order.indexOf(s.answer) }
}

/**
 * سطر حل مكتوب: «السؤال» + الجواب بالبرتقالي.
 * إذا السؤال بيخلص بمعادلة («$f(−1) = $») والجواب معادلة، الاتنين بكتلة وحدة من اليسار لليمين
 * (وإلا الجواب بيطلع عاليسار لحالو بالسطر العربي: «−4 f(−1) =»).
 */
function WrittenStep({ q, answer, ink = 'text-primary' }: { q: string; answer: string; /** لون الجواب: برتقالي، وأزرق (حبر الطالب) بالامتحان */ ink?: string }) {
  const src = q.trimEnd()
  const ans = answer.trim()
  const at = src.endsWith('$') ? src.lastIndexOf('$', src.length - 2) : -1
  // المعادلة بأول الجواب («$90°$ لأن المماس…» ← «$90°$») بتلزق بمعادلة السؤال، والباقي (النص العربي) بعدها
  const end = ans.startsWith('$') ? ans.indexOf('$', 1) : -1
  if (at < 0 || end < 0) return <><MathText text={q} /> <span className={ink}><MathText text={answer} /></span></>
  const rest = ans.slice(end + 1)
  return (
    <>
      <MathText text={src.slice(0, at)} />
      <bdi dir="ltr">
        <MathText text={src.slice(at)} /> <span className={ink}><MathText text={ans.slice(0, end + 1)} /></span>
      </bdi>
      {rest && <span className={ink}><MathText text={rest} /></span>}
    </>
  )
}

/**
 * English passage with an «عربي» toggle that puts each paragraph's Arabic under it
 * (practice only, never in an exam). `sheet` = printed inside the paper view: no card, paper font size.
 */
export function Passage({ item, sheet }: { item: Exercise; sheet?: boolean }) {
  const t = useT()
  const { exam } = useContext(AnswerContext)
  const [ar, setAr] = useState(false)
  const paras = item.q.split('\n')
  const trs = item.tr?.split('\n') ?? []
  const canTr = !!item.tr && !exam
  const latin = isLatin(item.q)
  return (
    <div dir={latin ? 'ltr' : undefined} className={sheet ? '' : 'rounded-2xl bg-card p-4 text-[17px] leading-[1.95] font-bold shadow-sheet-card'}>
      {canTr && (
        <div className="mb-2 flex justify-end">
          <button
            type="button"
            onClick={() => setAr((v) => !v)}
            aria-pressed={ar}
            className={cn(
              'flex h-8 items-center gap-1 rounded-full border px-3 text-[13px] font-black transition-colors',
              ar ? 'border-primary bg-primary text-white' : 'border-primary/40 text-primary',
            )}
          >
            <IconRenderer name="auto_translation_outlined" width={16} height={16} />
            {t('lesson.arabic')}
          </button>
        </div>
      )}
      {paras.map((line, i) => (
        <div key={i} className={cn(ar && i > 0 && 'mt-3 border-t border-rule pt-3')}>
          <MathText text={line} className="block" />
          {ar && trs[i] && (
            <p dir="rtl" className={cn('mt-1 animate-[pop_0.2s_ease-out] leading-[1.9] font-bold text-ink-3', sheet ? 'text-[13.5px]' : 'text-[14.5px]')}>
              {trs[i]}
            </p>
          )}
        </div>
      ))}
      {ar && item.trOwn && <p dir="rtl" className="mt-3 text-[11.5px] font-bold text-ink-3/80">{t('lesson.trOwn')}</p>}
      {!sheet && !item.q.includes('المطلوب') && !latin && <span className="mt-1 block text-[15px] text-ink-3">{t('lesson.required')}</span>}
    </div>
  )
}

/** نص التمرين: بالأول كامل، وبعد أول خطوة بينطوى بشريط لازق فوق بينفتح بكبسة */
function Givens({ item, folded }: { item: Exercise; folded: boolean }) {
  const t = useT()
  const [open, setOpen] = useState(false)
  const body = (
    <>
      <ItemHead item={item} />
      <Passage item={item} />
    </>
  )
  if (!folded) return <div className="mb-5">{body}</div>
  return (
    <div className="sticky top-0 z-10 -mx-5 mb-4 bg-cream px-5 pt-1 pb-2">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex h-10 w-full items-center justify-between gap-2 rounded-xl border border-rule bg-card px-3 text-[14px] font-black"
      >
        {t('lesson.givens')}
        <IconRenderer name="caret_down_outlined" width={18} height={18} className={cn('transition-transform', open && 'rotate-180')} />
      </button>
      {open && <div className="mt-2 max-h-[55dvh] overflow-y-auto rounded-xl border border-rule bg-card p-3">{body}</div>}
    </div>
  )
}

/** عنوان الطلب «1) اكتب A بصيغة كسر» */
function PartHead({ n, q }: { n: number; q: string }) {
  // جوّا الورقة: بنفس حجم خط السؤال المطبوع
  const inline = useContext(InlineContext)
  return (
    <h3 className={cn('mb-3 flex gap-2 font-black', inline ? 'text-[14.5px] leading-[1.9]' : 'text-[18px] leading-[1.8]')}>
      <span className="text-primary">{n})</span>
      <span>{q.split('\n').map((line, i) => <MathText key={i} text={line} className="block" />)}</span>
    </h3>
  )
}

// تمرين متل الورقة: نص، وطلبات مرقّمة 1) 2)، وكل طلب خطوات لكل خطوة درجتها. الحل بينكتب سطر سطر متل الدفتر:
//   تحت الخيارات «تلميح» بثلاث درجات (القاعدة ← استبعاد خيار غلط ← الجواب، وهي بتخسّر الخطوة).
//   الصح بينكتب وبيكمّل، والغلط بينكتب صح مع السبب تحته («الشرح ▾» للشرح الكامل)، وبيكمّل بلا «التالي».
//   بالامتحان: بلا تلميح ولا تصحيح، بينكتب اختيار الطالب.
export default function ExerciseItem({ item, onDone, onProgress }: { item: Exercise; onDone: (perfect: boolean) => void; onProgress?: (p: number) => void }) {
  const t = useT()
  const marks = useContext(MarksContext)
  const rules = useContext(RulesContext)
  const { record, exam } = useContext(AnswerContext)
  const inline = useContext(InlineContext)
  // كل الخطوات بصف واحد، ومع كل خطوة رقم طلبها
  const flat = useMemo(() => item.parts.flatMap((p, pi) => p.steps.map((s) => ({ ...shuffleStep(s), part: pi }) as FlatStep)), [item])
  const [done, setDone] = useState<Done[]>([])
  const [hint, setHint] = useState(0)
  const [struck, setStruck] = useState<number | null>(null)
  const [why, setWhy] = useState<number | null>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const index = done.length
  const current = flat[index] as FlatStep | undefined
  const finished = !current

  useEffect(() => {
    if (done.length || hint) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [done.length, hint])
  // جوّا الورقة: أول ما تخلص الخطوات، النتيجة بتطلع تحت السؤال (بلا زر «تمّ الحل»)
  const reported = useRef(false)
  useEffect(() => {
    if (!inline || !finished || reported.current) return
    reported.current = true
    onDone(done.every((d) => d.ok))
  }, [inline, finished, done, onDone])

  const settle = (picked: number) => {
    const s = current!
    const ok = picked === s.answer
    if (picked >= 0 && !exam) playSound(ok ? 'success' : 'error')
    record(ok, s.mark, ok ? s.mark : 0)
    setDone((d) => [...d, { picked, ok }])
    setHint(0)
    setStruck(null)
    onProgress?.((index + 1) / flat.length)
  }

  // التلميح: 1 القاعدة من الكتاب (إذا موجودة) ← 2 استبعاد خيار غلط (إذا أكتر من خيارين)
  const hasRule = !!rules?.lines.length
  const canStrike = !!current && current.choices.length > 2
  const moreHint = (hint === 0 && (hasRule || canStrike)) || (hint === 1 && canStrike)
  const nextHint = () => {
    if (!current) return
    let h = hint + 1
    if (h === 1 && !hasRule) h = 2
    if (h === 2) {
      const wrong = current.choices.map((_, i) => i).filter((i) => i !== current.answer)
      setStruck(wrong[Math.floor(Math.random() * wrong.length)])
    }
    setHint(h)
  }
  // «أظهر الحل»: كل الخطوات الباقية بتنكتب أسطر حل، وتحت كل سطر سببو و«الشرح» (وما بتنحسب)
  const revealAll = () => {
    const rest = flat.slice(index)
    rest.forEach((s) => record(false, s.mark, 0))
    setDone((d) => [...d, ...rest.map(() => ({ picked: -1, ok: false }))])
    setHint(0)
    setStruck(null)
    onProgress?.(1)
  }

  const shown = flat.map((s, i) => ({ s, i })).filter((x) => x.i <= index)

  return (
    // تمرين إنكليزي (نص + أسئلة): كلو من اليسار لليمين، والشرح العربي بيضل من اليمين (MathText dir=auto)
    <div dir={isLatin(item.q) ? 'ltr' : undefined} className={inline ? 'mt-3' : 'flex min-h-0 flex-1 flex-col'}>
      <div className={inline ? '' : 'flex-1 overflow-y-auto px-5 pt-2 pb-5'}>
        {!inline && <Givens item={item} folded={done.length > 0} />}

        <div className="flex flex-col gap-6">
          {item.parts.map((p, pi) => {
            const steps = shown.filter((x) => x.s.part === pi)
            if (!steps.length) return null
            return (
              <section key={pi} className="animate-[pop_0.25s_ease-out]">
                <PartHead n={pi + 1} q={p.q} />
                <ol className="flex flex-col gap-4 border-s-2 border-soft-edge ps-3">
                  {steps.map(({ s, i }) => {
                    const d = done[i]
                    // خطوة خلصت: سطر حل مكتوب (الصح، أو اختيار الطالب بالامتحان)
                    if (d)
                      return (
                        <li key={i} className={cn('leading-[1.9] font-bold', inline ? 'text-[14.5px]' : 'text-[16px]')}>
                          <div className="flex items-start gap-2">
                            <p className="min-w-0 flex-1">
                              <WrittenStep q={s.q} answer={s.choices[exam && d.picked >= 0 ? d.picked : s.answer]} ink="text-[var(--pen,#1d4ed8)]" />
                            </p>
                            {!exam && marks && (
                              <span className={cn('mt-1 shrink-0 rounded-full px-2 py-0.5 text-xs font-bold', d.ok ? 'bg-good-soft text-good' : 'bg-bad-soft text-bad line-through')}>
                                {s.mark}
                              </span>
                            )}
                            {!exam && !marks && <IconRenderer name={d.ok ? 'tick_outlined' : 'close_outlined'} width={18} height={18} className={cn('mt-1.5 shrink-0', d.ok ? 'text-good' : 'text-bad')} />}
                          </div>
                          {/* «أظهر الحل»: السبب تحت السطر بهدوء، مع «الشرح» */}
                          {!exam && d.picked < 0 && (
                            <div className="mt-0.5 text-[13px] leading-6 font-bold text-ink-3">
                              {(s.why ?? item.why) && <MathText text={(s.why ?? item.why)!} className="block" />}
                              <button type="button" onClick={() => setWhy(why === i ? null : i)} className="flex items-center gap-0.5 text-[13px] font-black text-primary">
                                {t('lesson.explainTitle')}
                                <IconRenderer name="caret_down_outlined" className={cn('size-4 transition-transform', why === i && 'rotate-180')} />
                              </button>
                            </div>
                          )}
                          {/* الغلط: شو اختار، وليش الصح هيك */}
                          {!exam && !d.ok && d.picked >= 0 && (
                            <div className="mt-1.5 rounded-xl bg-bad-soft px-3 py-2 text-[13.5px] leading-6 font-bold text-ink-2">
                              <p className="text-bad">
                                {t('lesson.youPicked')} <MathText text={s.choices[d.picked]} />
                              </p>
                              {(s.why ?? item.why) && <MathText text={(s.why ?? item.why)!} className="mt-0.5 block" />}
                              <button type="button" onClick={() => setWhy(why === i ? null : i)} className="mt-1 flex items-center gap-0.5 text-[13px] font-black text-primary">
                                {t('lesson.explainTitle')}
                                <IconRenderer name="caret_down_outlined" className={cn('size-4 transition-transform', why === i && 'rotate-180')} />
                              </button>
                            </div>
                          )}
                          {why === i && (
                            <ExplainSheet
                              explain={s.explain ?? item.explain}
                              why={s.why ?? item.why}
                              answer={<MathText text={s.choices[s.answer]} />}
                              lost={marks ? s.mark : 0}
                              page={item.page}
                              onClose={() => setWhy(null)}
                              inline
                            />
                          )}
                        </li>
                      )
                    // الخطوة الحالية
                    const yesNo = isYesNo(s.choices)
                    return (
                      <li key={i} className="animate-[pop_0.25s_ease-out]">
                        <div className="mb-2 flex items-center gap-2">
                          <p className={cn('font-bold', inline ? 'text-[14.5px] leading-[1.9]' : 'text-[18px]')}>
                            <MathText text={s.q} />
                          </p>
                          {marks && <span className="ms-auto shrink-0 rounded-full border border-ink/15 px-2 py-0.5 text-xs font-bold text-ink-3">{s.mark}</span>}
                        </div>
                        <div className={cn('grid', inline ? 'gap-2' : 'gap-2.5', isLong(s.choices) ? 'grid-cols-1' : s.choices.length === 2 ? 'grid-cols-2' : 'grid-cols-3')}>
                          {s.choices.map((c, ci) => {
                            const off = ci === struck
                            const st = stateOf(ci, null, s.answer)
                            return (
                              <button
                                key={ci}
                                type="button"
                                disabled={off}
                                onClick={() => settle(ci)}
                                className={cn(yesNo || !c.includes('$') ? pillClass(st) : keycapClass(st), inline && 'min-h-10 py-1.5 text-[14.5px] leading-[1.7]', off && 'line-through opacity-35')}
                              >
                                {yesNo && <IconRenderer name={ci === 0 ? 'tick_outlined' : 'close_outlined'} width={20} height={20} />}
                                <MathText text={c} />
                              </button>
                            )
                          })}
                        </div>

                        {/* التلميح الأول: القاعدة من الكتاب */}
                        {!exam && hint >= 1 && hasRule && (
                          <div className="mt-3 rounded-xl border border-rule bg-sheet-card px-3 py-2.5 text-[14px] leading-7 font-bold">
                            <p className="mb-0.5 text-[12.5px] font-black text-primary">{t('lesson.hintRule')}</p>
                            {rules!.lines.map((l, li) => (
                              <MathText key={li} text={l} className="block" />
                            ))}
                          </div>
                        )}
                        {!exam && hint >= 2 && <p className="mt-2 text-[12.5px] font-bold text-ink-3">{t('lesson.hintStruck')}</p>}

                        {!exam && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {moreHint && (
                              <button type="button" onClick={nextHint} className="flex h-9 items-center gap-1.5 rounded-full border border-rule px-3.5 text-[13px] font-bold text-ink-2 active:bg-sheet-card">
                                <IconRenderer name="magic_outlined" width={15} height={15} />
                                {t('lesson.hint')}
                              </button>
                            )}
                            <RevealButton onClick={revealAll} />
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ol>
              </section>
            )
          })}
        </div>
        <div ref={endRef} />
      </div>

      {finished && !inline && (
        <div className="shrink-0 px-5 pt-2 pb-[calc(env(safe-area-inset-bottom)+12px)]">
          <button type="button" onClick={() => onDone(done.every((d) => d.ok))} className="h-12 w-full rounded-2xl bg-primary text-base font-black text-primary-foreground active:scale-[0.98]">
            {t('lesson.stepsDone')}
          </button>
        </div>
      )}

    </div>
  )
}
