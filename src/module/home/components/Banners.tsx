import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { IconRenderer } from "@/assets/icons/iconRenderer";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useSubscribeSheet } from "@/module/subscribe/store";
import { AD_ICON, useAds, type Ad } from "../ads";
import { SUBJECTS_BY_GRADE } from "../data";
import { useHomeStore } from "../store";
import { HtmlAd } from "./HtmlAd";
import { usePricing } from "@/module/subscribe/pricing";

const AUTO_MS = 5000;
/** بعد ما الطالب يسحب بإيده، منستنى هالقد قبل ما يرجع التقليب التلقائي */
const PAUSE_MS = 8000;
const DAY = 86_400_000;

const dateFmt = new Intl.DateTimeFormat("ar-SY-u-nu-latn", {
  day: "numeric",
  month: "long",
});
const weekdayFmt = new Intl.DateTimeFormat("ar-SY-u-nu-latn", {
  weekday: "long",
});
const dayFmt = new Intl.DateTimeFormat("ar-SY-u-nu-latn", { day: "numeric" });
const monthFmt = new Intl.DateTimeFormat("ar-SY-u-nu-latn", { month: "long" });
const timeFmt = new Intl.DateTimeFormat("ar-SY-u-nu-latn", {
  hour: "numeric",
  minute: "2-digit",
});

// إعلانات الأدمن تحت الهيدر: كروت تذكرة بلا صور (AdCard). بتتقلّب لحالها وبتنسحب بالإصبع.
export default function Banners() {
  const grade = useHomeStore((s) => s.grade);
  // Real subscriptions only: test mode (VITE_UNLOCK_ALL) opens lessons, it mustn't hide the subscribe ads
  const owned = useHomeStore((s) => s.owned[s.grade]) ?? [];
  const { data } = useAds(grade);
  const pricing = usePricing(grade);
  const track = useRef<HTMLDivElement>(null);
  const pausedUntil = useRef(0);
  const [active, setActive] = useState(0);

  const subjects = SUBJECTS_BY_GRADE[grade].map((s) => s.id);
  const [now] = useState(() => Date.now());
  // منخبّي اللي خلص وقته أو مو لصفّه، والاشتراك إذا الطالب مشترك أصلاً باللي بيعرضه
  const ads = (data ?? []).filter((ad) => {
    if (ad.endsAt && Date.parse(ad.endsAt) < now) return false;
    if (ad.grades?.length && !ad.grades.includes(grade)) return false;
    // every subject it covers doesn't see it (it would only rub in that they paid full price)
    if (ad.target.type === "subscribe") {
      // Hidden from a student who already owns all it offers (a discount ad too: it would only show they paid more)
      const wanted =
        ad.target.bundle || !ad.target.subjects?.length
          ? subjects
          : ad.target.subjects;
      // ...and from everyone once its subjects are no longer sold (their paper started)
      return wanted.some((id) => !owned.includes(id) && pricing.forSale(id));
    }
    return true;
  });

  // الإعلان الظاهر = اللي حافّته اليمين (بداية الشريط بـ RTL) أقرب لبداية الشريط
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const start = el.getBoundingClientRect().right - 16;
    let best = 0;
    let dist = Infinity;
    Array.from(el.children).forEach((c, i) => {
      const d = Math.abs(c.getBoundingClientRect().right - start);
      if (d < dist) [best, dist] = [i, d];
    });
    setActive(best);
  };

  const go = (i: number) => {
    const el = track.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (!el || !child) return;
    el.scrollBy({
      left:
        child.getBoundingClientRect().right -
        (el.getBoundingClientRect().right - 16),
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (ads.length < 2) return;
    const id = setInterval(() => {
      if (Date.now() < pausedUntil.current || document.hidden) return;
      go((active + 1) % ads.length);
    }, AUTO_MS);
    return () => clearInterval(id);
  }, [active, ads.length]);

  // No placeholder while loading: with no ads (none saved, none from the server) they take no room at all.
  // Ads that weren't there when the page opened (first launch, or a new one from the server) open their room
  // smoothly instead of jumping in and pushing the page down; saved ones are just there from the start.
  const [hadAds] = useState(ads.length > 0);
  if (!ads.length) return null;

  return (
    <section
      className={cn(
        "grid",
        !hadAds && "animate-[ads-in_0.5s_cubic-bezier(0.2,0.9,0.3,1)]",
      )}
      aria-roledescription="carousel"
    >
      <div className="min-h-0 overflow-hidden pt-4">
        <div
          ref={track}
          onScroll={onScroll}
          onPointerDown={() => (pausedUntil.current = Date.now() + PAUSE_MS)}
          className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4"
        >
          {ads.map((ad) => (
            <div
              key={ad.id}
              className={cn(
                "shrink-0 snap-start",
                ads.length > 1 ? "w-[88%] md:w-[49%]" : "w-full",
              )}
            >
              {ad.design === "html" && ad.html ? (
                <AdLink ad={ad} className={HTML_SLOT}>
                  <HtmlAd html={ad.html} css={ad.css ?? ""} />
                </AdLink>
              ) : (
                <AdLink ad={ad}>
                  <AdCard ad={ad} />
                </AdLink>
              )}
            </div>
          ))}
        </div>

        {ads.length > 1 && (
          <div className="mt-3 flex justify-center gap-1.5">
            {ads.map((ad, i) => (
              <button
                key={ad.id}
                type="button"
                aria-label={ad.title}
                aria-current={i === active}
                onClick={() => {
                  pausedUntil.current = Date.now() + PAUSE_MS;
                  go(i);
                }}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === active ? "w-5 bg-primary" : "w-1.5 bg-rule",
                )}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

const CARD =
  "relative flex h-[150px] w-full overflow-hidden rounded-3xl bg-promo ring-1 ring-promo-edge text-start transition active:scale-[0.98]";
/** An admin-designed (html) ad brings its own look: only the slot's shape and the press effect */
const HTML_SLOT =
  "relative block h-full w-full overflow-hidden rounded-3xl text-start transition active:scale-[0.98]";

/** الكبسة حسب وجهة الإعلان */
function AdLink({
  ad,
  children,
  className = CARD,
}: {
  ad: Ad;
  children: ReactNode;
  className?: string;
}) {
  const showSubscribe = useSubscribeSheet((s) => s.show);
  const t = ad.target;
  switch (t.type) {
    case "subscribe":
      return (
        <button
          type="button"
          className={className}
          onClick={() =>
            showSubscribe({ subjects: t.bundle ? undefined : t.subjects })
          }
        >
          {children}
        </button>
      );
    case "subject":
    case "lesson":
    case "page":
      return (
        <Link
          to={
            t.type === "subject"
              ? `/subject/${t.subject}`
              : t.type === "lesson"
                ? `/lesson/${t.lesson}`
                : t.path
          }
          className={className}
        >
          {children}
        </Link>
      );
    case "url":
      return (
        <a href={t.url} target="_blank" rel="noreferrer" className={className}>
          {children}
        </a>
      );
    default:
      return <div className={className}>{children}</div>;
  }
}

// كرت على شكل تذكرة: النص على جهة، وكعب مفصول بخط منقّط بيحمل أهم شي بالإعلان (النسبة، التاريخ، أو أيقونة النوع)
function AdCard({ ad }: { ad: Ad }) {
  const t = useT();
  // A discount ad's endsAt is its discount's end: the card counts down to it
  const meta =
    ad.kind !== "event" && ad.endsAt ? endsLabel(ad.endsAt, t) : null;

  return (
    <>
      <div className="flex min-w-0 flex-1 flex-col p-4 pe-3">
        <div className="flex items-center gap-1.5">
          <span className="flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-[11px] font-black text-primary">
            <IconRenderer name={AD_ICON[ad.kind]} width={13} height={13} />
            {t(`home.ads.kind.${ad.kind}`)}
          </span>
          {meta && (
            <span className="flex items-center gap-1 text-[11px] font-bold text-ink-2">
              <IconRenderer name="clock_outlined" width={12} height={12} />
              {meta}
            </span>
          )}
        </div>
        <h3 className="mt-2 line-clamp-1 text-[17px] leading-tight font-black text-ink">
          {ad.title}
        </h3>
        {ad.text && (
          <p className="mt-1 line-clamp-1 text-xs text-ink-2">{ad.text}</p>
        )}

        <div className="mt-auto flex items-center gap-2.5">
          {ad.target.type !== "none" && (
            <span className="flex items-center gap-1 rounded-full bg-primary px-3.5 py-1.5 text-xs font-black text-primary-foreground">
              {ad.cta || t("home.ads.details")}
              <IconRenderer name="arrow_left_outlined" width={13} height={13} />
            </span>
          )}
        </div>
      </div>

      {/* الكعب: خط منقّط مع قصّتين نص دائرة فوق وتحت */}
      <div className="relative grid w-[30%] shrink-0 place-items-center border-s-2 border-dashed border-promo-edge">
        <span
          aria-hidden
          className="absolute -top-3 -start-3 size-6 rounded-full bg-background"
        />
        <span
          aria-hidden
          className="absolute -bottom-3 -start-3 size-6 rounded-full bg-background"
        />
        <Stub ad={ad} />
      </div>
    </>
  );
}

function Stub({ ad }: { ad: Ad }) {
  const t = useT();
  // The percent of a discount ad comes from the live prices (GET /subjects/), never typed twice
  const grade = useHomeStore((s) => s.grade);
  const percent = usePricing(grade).discount(ad.discountId ?? -1)?.percent;
  if (ad.kind === "discount" && percent)
    return (
      <span className="flex flex-col items-center text-primary">
        <span dir="ltr" className="text-[34px] leading-none font-black">
          {percent}%
        </span>
        <span className="mt-1 text-xs font-black">{t("home.ads.off")}</span>
      </span>
    );
  if (ad.kind === "event" && ad.eventAt) {
    const at = new Date(ad.eventAt);
    return (
      <span className="flex flex-col items-center text-center">
        <span className="text-[11px] font-bold text-ink-2">
          {weekdayFmt.format(at)}
        </span>
        <span className="text-[34px] leading-none font-black text-primary">
          {dayFmt.format(at)}
        </span>
        <span className="text-xs font-black text-ink">
          {monthFmt.format(at)}
        </span>
        <span className="mt-1 text-[11px] font-bold text-ink-2">
          {timeFmt.format(at)}
        </span>
      </span>
    );
  }
  return (
    <span className="grid size-16 -rotate-6 place-items-center rounded-2xl bg-surface text-primary shadow-sheet-card">
      <IconRenderer name={AD_ICON[ad.kind]} width={34} height={34} />
    </span>
  );
}

function endsLabel(at: string, t: ReturnType<typeof useT>) {
  const days = Math.ceil((Date.parse(at) - Date.now()) / DAY);
  if (days <= 1) return t("home.ads.endsToday");
  if (days === 2) return t("home.ads.endsTwo");
  if (days <= 10) return t("home.ads.endsDays", { n: days });
  return t("home.ads.endsOn", { date: dateFmt.format(new Date(at)) });
}
