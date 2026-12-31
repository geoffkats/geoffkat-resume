import type { ReactNode } from 'react';
import { ASSETS } from '../../data/cvData';
import { SpineStitches } from '../PassportEmblems';

export function SpreadShell({
  leftBg = 'bg-[#f2eee5]',
  rightBg = 'bg-[#f2eee5]',
  leftSpeckle = 'paper-grain',
  rightSpeckle = 'paper-grain',
  left,
  right,
  peekTopPostcard = true,
  peekBottomTab = false,
  foldOutRight,
  stickerRight,
}: {
  leftBg?: string;
  rightBg?: string;
  leftSpeckle?: string;
  rightSpeckle?: string;
  left: ReactNode;
  right: ReactNode;
  peekTopPostcard?: boolean;
  peekBottomTab?: boolean;
  foldOutRight?: ReactNode;
  stickerRight?: ReactNode;
}) {
  return (
    <div className="relative flex w-full items-stretch justify-center">
      {/* Peeking vintage postcard behind top right edge matching reference */}
      {peekTopPostcard && (
        <div
          className="pointer-events-none hidden md:block absolute -top-6 left-[53%] z-0 w-24 rotate-[-4deg] overflow-hidden rounded-t-[4px] border-[3px] border-[#f2eee5] bg-[#6e4652] shadow-md"
          aria-hidden="true"
        >
          <div className="relative h-10 w-full">
            <img
              src={ASSETS.postcardEntebbe}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-[#2b1f27]/45" />
            <span className="absolute top-1 left-2 font-serif text-[8px] font-semibold italic text-[#f8efe3]">
              Greetings from
            </span>
          </div>
        </div>
      )}

      {/* Peeking white card corner behind bottom-left edge */}
      {peekBottomTab && (
        <div
          className="pointer-events-none hidden md:block absolute -left-5 bottom-7 z-0 h-20 w-10 rotate-[-6deg] rounded-l-[8px] bg-[#ebe8e1] shadow-md"
          aria-hidden="true"
        />
      )}

      {/* Outer passport book navy leather binding lip */}
      <div className="relative z-10 flex w-full max-w-[940px] lg:max-w-[min(940px,calc(100vw-260px))] xl:max-w-[960px] items-stretch">
        <div className="relative flex w-full overflow-hidden rounded-[18px] sm:rounded-[22px] bg-gradient-to-b from-[#233780] via-[#1c2d6e] to-[#1a2963] p-[4px] sm:p-[6px] shadow-[0_26px_70px_rgba(6,18,11,0.58)]">
          <div className="relative grid w-full grid-cols-1 md:grid-cols-2 md:min-h-[min(78vh,600px)] lg:min-h-[min(84vh,650px)] overflow-hidden rounded-[14px] sm:rounded-[16px]">
            {/* Left page */}
            <div
              className={`relative flex flex-col overflow-hidden ${leftBg} ${leftSpeckle} p-5 sm:p-7 md:p-8`}
            >
              {left}
              {/* Spine gutter shadow on desktop */}
              <div
                className="pointer-events-none hidden md:block absolute inset-y-0 right-0 w-16 gutter-left"
                aria-hidden="true"
              />
            </div>

            {/* Right page */}
            <div
              className={`relative flex flex-col overflow-hidden ${rightBg} ${rightSpeckle} p-5 sm:p-7 md:p-8 border-t border-[#1b1b19]/10 md:border-t-0`}
            >
              {right}
              {/* Spine gutter shadow on desktop */}
              <div
                className="pointer-events-none hidden md:block absolute inset-y-0 left-0 w-16 gutter-right"
                aria-hidden="true"
              />
            </div>

            {/* Sewn white binding stitches */}
            <div className="hidden md:block">
              <SpineStitches />
            </div>
          </div>
        </div>

        {/* Optional fold-out right ledger sheet (mirrors Spread 02 in reference) */}
        {foldOutRight}

        {/* Optional die-cut sticker peeking off right edge (mirrors Spread 04) */}
        {stickerRight}
      </div>
    </div>
  );
}
