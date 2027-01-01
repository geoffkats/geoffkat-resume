import { useEffect, useState, type FormEvent } from 'react';
import {
  collection,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { GOALS_2027 } from '../../data/cvData';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { EdgePerforation, SpreadKicker } from '../PassportEmblems';
import { SpreadShell } from './SpreadShell';

type StampColor = 'cobalt' | 'crimson' | 'emerald' | 'charcoal';

interface GuestStamp {
  id: string;
  name: string;
  city: string;
  note: string;
  color: StampColor;
  tilt: number;
  date: string;
  createdAtMs: number;
}

const VALID_COLORS: StampColor[] = ['cobalt', 'crimson', 'emerald', 'charcoal'];

const COLOR_STYLES: Record<StampColor, { border: string; text: string; bg: string }> = {
  cobalt: { border: '#3d51ec', text: '#2e41d1', bg: 'rgba(61, 81, 236, 0.08)' },
  crimson: { border: '#cb444d', text: '#b0323a', bg: 'rgba(203, 68, 77, 0.08)' },
  emerald: { border: '#256b49', text: '#1d573b', bg: 'rgba(37, 107, 73, 0.08)' },
  charcoal: { border: '#1b1b19', text: '#1b1b19', bg: 'rgba(27, 27, 25, 0.05)' },
};

const SEED_STAMP: GuestStamp = {
  id: 'owner-2027',
  name: 'KATO G.',
  city: 'ENTEBBE',
  note: 'Keep shipping in 2027.',
  color: 'cobalt',
  tilt: -6,
  date: 'JAN 2027',
  createdAtMs: 0,
};

function formatStampDate(ts: Timestamp | null | undefined): string {
  if (!ts || typeof ts.toDate !== 'function') {
    return new Date()
      .toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
      .toUpperCase();
  }
  return ts
    .toDate()
    .toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    .toUpperCase();
}

export function Spread2027Goals() {
  const [liveStamps, setLiveStamps] = useState<GuestStamp[]>([]);
  const [status, setStatus] = useState<'loading' | 'live' | 'error'>('loading');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [note, setNote] = useState('');
  const [color, setColor] = useState<StampColor>('crimson');

  useEffect(() => {
    const path = 'stamps';
    const q = query(
      collection(db, path),
      where('color', 'in', VALID_COLORS),
      limit(30)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs: GuestStamp[] = snapshot.docs.map((d) => {
          const data = d.data() as {
            name?: string;
            city?: string;
            note?: string;
            color?: StampColor;
            tilt?: number;
            createdAt?: Timestamp;
          };
          const createdMs =
            data.createdAt && typeof data.createdAt.toMillis === 'function'
              ? data.createdAt.toMillis()
              : Date.now();
          const safeColor: StampColor =
            data.color && VALID_COLORS.includes(data.color) ? data.color : 'cobalt';

          return {
            id: d.id,
            name: String(data.name || 'GUEST').slice(0, 20),
            city: String(data.city || 'VISITOR').slice(0, 20),
            note: String(data.note || '').slice(0, 60),
            color: safeColor,
            tilt: typeof data.tilt === 'number' ? data.tilt : 0,
            date: formatStampDate(data.createdAt),
            createdAtMs: createdMs,
          };
        });

        docs.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setLiveStamps(docs);
        setStatus('live');
      },
      (error) => {
        setStatus('error');
        try {
          handleFirestoreError(error, OperationType.LIST, path);
        } catch {
          // Structured error logged in handleFirestoreError; keep UI resilient
        }
      }
    );

    return unsubscribe;
  }, []);

  const handleAddStamp = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim().slice(0, 20).toUpperCase();
    if (!cleanName || submitting) return;

    const cleanCity = (city.trim() || 'VISITOR').slice(0, 20).toUpperCase();
    const cleanNote = note.trim().slice(0, 60);
    const tiltChoices = [-9, -5, -2, 3, 6, 8];
    const tilt = tiltChoices[liveStamps.length % tiltChoices.length];

    const stampId = `stamp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const path = 'stamps';

    setSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      await setDoc(doc(db, path, stampId), {
        name: cleanName,
        city: cleanCity,
        note: cleanNote,
        color,
        tilt,
        createdAt: serverTimestamp(),
      });
      setName('');
      setCity('');
      setNote('');
      setSuccessMsg('Stamp pressed to the shared passport.');
      window.setTimeout(() => setSuccessMsg(null), 2400);
    } catch (error) {
      setErrorMsg('Could not save stamp right now. Please try again.');
      try {
        handleFirestoreError(error, OperationType.CREATE, `${path}/${stampId}`);
      } catch {
        // Structured error logged in handleFirestoreError; surface friendly message
      }
    } finally {
      setSubmitting(false);
    }
  };

  const displayedStamps = [...liveStamps, SEED_STAMP];

  return (
    <SpreadShell
      leftBg="bg-[#f2ce4e]"
      rightBg="bg-[#f2eee5]"
      leftSpeckle="paper-speckle-dark"
      left={
        <div className="flex h-full flex-col justify-between text-[#1b1b19]">
          <div>
            <SpreadKicker num="11" label="2027 ROADMAP" />
            <h2 className="mt-2 font-serif text-2xl sm:text-[28px] leading-tight">
              Where the passport goes next.
            </h2>
          </div>

          <div className="my-2 flex flex-1 flex-col justify-between gap-2 overflow-y-auto passport-scroll pr-1">
            {GOALS_2027.map((goal, idx) => (
              <div
                key={goal.id}
                className={`${idx > 0 ? 'border-t border-[#1b1b19]/18 pt-2' : ''}`}
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-[9px] font-bold text-[#1b1b19]/65 shrink-0">
                    {goal.code}
                  </span>
                  <h3 className="font-display text-[17px] font-extrabold leading-none text-[#1b1b19]">
                    {goal.title}
                  </h3>
                </div>
                <p className="mt-0.5 pl-5 font-serif text-[11.5px] leading-snug text-[#1b1b19]/85">
                  {goal.target}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-[#1b1b19]/20 pt-2 font-mono text-[8.5px] font-bold uppercase tracking-[0.14em] text-[#1b1b19]/70">
            Renewed for 2027 · Entebbe, Uganda
          </div>
        </div>
      }
      right={
        <div className="relative flex h-full flex-col justify-between">
          <EdgePerforation text="STAMPS27" />

          <div className="flex items-start justify-between gap-2 md:pr-5">
            <div>
              <h2 className="font-serif text-2xl leading-tight text-[#1b1b19]">
                Stamp my 2027 page.
              </h2>
              <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-wider text-[#1b1b19]/60">
                {status === 'live'
                  ? `Shared Guestbook · ${liveStamps.length} visitor ${liveStamps.length === 1 ? 'stamp' : 'stamps'}`
                  : status === 'loading'
                    ? 'Connecting shared guestbook...'
                    : 'Guestbook temporarily offline'}
              </p>
            </div>
          </div>

          {/* Shared live rubber stamp grid */}
          <div className="my-2 grid grid-cols-2 sm:grid-cols-3 gap-2.5 flex-1 content-start overflow-y-auto passport-scroll py-2 md:pr-5">
            {displayedStamps.map((st) => {
              const palette = COLOR_STYLES[st.color];
              return (
                <div
                  key={st.id}
                  style={{
                    transform: `rotate(${st.tilt}deg)`,
                    borderColor: palette.border,
                    color: palette.text,
                    backgroundColor: palette.bg,
                  }}
                  className="flex flex-col items-center justify-center rounded-[6px] border-2 border-dashed p-2 text-center shadow-xs"
                >
                  <span className="font-mono text-[6.5px] font-bold tracking-[0.14em] opacity-80">
                    {st.city} · {st.date}
                  </span>
                  <span className="mt-0.5 font-display text-[17px] font-extrabold leading-none tracking-tight break-all">
                    {st.name}
                  </span>
                  {st.note && (
                    <span className="mt-0.5 font-serif text-[9.5px] italic leading-tight opacity-85 line-clamp-2">
                      “{st.note}”
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Shared community stamp submission form */}
          <form
            onSubmit={(e) => void handleAddStamp(e)}
            className="space-y-2 border-t border-[#1b1b19]/15 pt-2.5 md:pr-5"
          >
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name or handle"
                maxLength={20}
                required
                className="rounded-[5px] border border-[#1b1b19]/25 bg-[#f8f5ee] px-2.5 py-1.5 font-mono text-[10px] text-[#1b1b19] placeholder:text-[#1b1b19]/40 focus:border-[#3d51ec] focus:outline-none"
              />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City (optional)"
                maxLength={20}
                className="rounded-[5px] border border-[#1b1b19]/25 bg-[#f8f5ee] px-2.5 py-1.5 font-mono text-[10px] text-[#1b1b19] placeholder:text-[#1b1b19]/40 focus:border-[#3d51ec] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Short 2027 note or cheer (optional)"
                maxLength={60}
                className="flex-1 rounded-[5px] border border-[#1b1b19]/25 bg-[#f8f5ee] px-2.5 py-1.5 font-mono text-[10px] text-[#1b1b19] placeholder:text-[#1b1b19]/40 focus:border-[#3d51ec] focus:outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                data-cursor="STAMP"
                className="cursor-pointer rounded-[5px] bg-[#1b1b19] px-3 py-1.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#f2eee5] transition-colors hover:bg-[#3d51ec] disabled:opacity-50 whitespace-nowrap"
              >
                {submitting ? 'Stamping...' : 'Stamp'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[8px] uppercase tracking-wider text-[#1b1b19]/55">
                  Ink:
                </span>
                {VALID_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    aria-label={`${c} stamp ink`}
                    className={`h-4 w-4 cursor-pointer rounded-full border-2 transition-transform ${
                      color === c ? 'scale-125 border-[#1b1b19]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: COLOR_STYLES[c].border }}
                  />
                ))}
              </div>
              {successMsg && (
                <span className="font-mono text-[8.5px] font-bold text-[#256b49]">
                  {successMsg}
                </span>
              )}
              {errorMsg && (
                <span className="font-mono text-[8.5px] font-bold text-[#cb444d]">
                  {errorMsg}
                </span>
              )}
            </div>
          </form>
        </div>
      }
    />
  );
}
