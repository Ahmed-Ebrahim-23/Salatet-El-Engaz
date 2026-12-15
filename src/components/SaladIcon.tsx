import { useId } from 'react';
import type { SaladItemId } from '../data/saladItems';

interface SaladIconProps {
  id: SaladItemId;
  className?: string;
}

export function SaladIcon({ id, className = 'h-16 w-16' }: SaladIconProps) {
  const uid = useId().replace(/:/g, '');

  switch (id) {
    case 'olive':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-olive`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#B8E94A" />
              <stop offset="55%" stopColor="#72B929" />
              <stop offset="100%" stopColor="#4A8516" />
            </radialGradient>
            <radialGradient id={`${uid}-pimento`} cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FF6B81" />
              <stop offset="100%" stopColor="#D6243E" />
            </radialGradient>
          </defs>
          <ellipse
            cx="33"
            cy="33"
            rx="21"
            ry="23"
            transform="rotate(-22 33 33)"
            fill={`url(#${uid}-olive)`}
          />
          <ellipse
            cx="24"
            cy="24"
            rx="8.5"
            ry="7"
            transform="rotate(-22 24 24)"
            fill="#436E18"
          />
          <circle cx="24.5" cy="23.5" r="5" fill={`url(#${uid}-pimento)`} />
          <ellipse
            cx="37"
            cy="21"
            rx="5"
            ry="2.5"
            transform="rotate(-20 37 21)"
            fill="#FFFFFF"
            opacity="0.32"
          />
        </svg>
      );

    case 'lemon':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-lemon`} cx="36%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#FFF07C" />
              <stop offset="55%" stopColor="#F8CA1D" />
              <stop offset="100%" stopColor="#D99B06" />
            </radialGradient>
          </defs>
          <path
            d="M17 19c-4-5-8-4-10-1 3 3 7 4 11 3z"
            fill="#56B83A"
          />
          <path
            d="M19 19c-1-6 3-10 8-10 0 5-3 9-8 10z"
            fill="#7AE04F"
          />
          <path
            d="M15 21c7-8 22-8 31 0 5 5 8 12 7 18-1 4 4 8 2 11-3 3-8-1-12 2-7 5-20 4-28-4s-9-21 0-27z"
            fill={`url(#${uid}-lemon)`}
          />
          <ellipse
            cx="28"
            cy="24"
            rx="7.5"
            ry="3.5"
            transform="rotate(-24 28 24)"
            fill="#FFFFFF"
            opacity="0.4"
          />
        </svg>
      );

    case 'cucumber':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-cuke`} x1="15%" y1="15%" x2="85%" y2="85%">
              <stop offset="0%" stopColor="#8DE569" />
              <stop offset="55%" stopColor="#48B85C" />
              <stop offset="100%" stopColor="#2A8442" />
            </linearGradient>
          </defs>
          <g transform="rotate(38 32 32)">
            <rect
              x="21"
              y="7"
              width="22"
              height="50"
              rx="11"
              fill={`url(#${uid}-cuke)`}
            />
            <rect
              x="24.5"
              y="12"
              width="4"
              height="38"
              rx="2"
              fill="#FFFFFF"
              opacity="0.22"
            />
            <circle cx="29" cy="18" r="1.5" fill="#236E38" opacity="0.55" />
            <circle cx="36" cy="24" r="1.8" fill="#236E38" opacity="0.55" />
            <circle cx="28" cy="31" r="1.6" fill="#236E38" opacity="0.55" />
            <circle cx="37" cy="38" r="1.5" fill="#236E38" opacity="0.55" />
            <circle cx="30" cy="45" r="1.7" fill="#236E38" opacity="0.55" />
            <path
              d="M32 7c0-3 2-5 4-5"
              stroke="#3B8E38"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </svg>
      );

    case 'pepper':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-pepper`} x1="20%" y1="10%" x2="80%" y2="95%">
              <stop offset="0%" stopColor="#A9E34B" />
              <stop offset="55%" stopColor="#65B832" />
              <stop offset="100%" stopColor="#3B851B" />
            </linearGradient>
          </defs>
          <path
            d="M32 16c0-6 3-9 6-10"
            stroke="#5EA62B"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M15 24c0-5 5-8 10-7 2 0 4 1 7 1s5-1 7-1c5-1 10 2 10 7 1 11-2 24-7 29-3 3-6 2-10 2s-7 1-10-2c-5-5-8-18-7-29z"
            fill={`url(#${uid}-pepper)`}
          />
          <path
            d="M25 19c-2 10-2 23 1 34"
            stroke="#367517"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.35"
            fill="none"
          />
          <path
            d="M39 19c2 10 2 23-1 34"
            stroke="#367517"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.35"
            fill="none"
          />
          <ellipse
            cx="21"
            cy="27"
            rx="3"
            ry="7"
            fill="#FFFFFF"
            opacity="0.28"
          />
        </svg>
      );

    case 'tomato':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-tomato`} cx="35%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#FF7A8F" />
              <stop offset="55%" stopColor="#EE3A58" />
              <stop offset="100%" stopColor="#B81D3A" />
            </radialGradient>
          </defs>
          <path
            d="M12 36c0-11 8-19 20-19s20 8 20 19c0 12-9 19-20 19s-20-7-20-19z"
            fill={`url(#${uid}-tomato)`}
          />
          <ellipse
            cx="23"
            cy="28"
            rx="6.5"
            ry="3.5"
            transform="rotate(-25 23 28)"
            fill="#FFFFFF"
            opacity="0.32"
          />
          <path
            d="M32 10l2 6 8-4-4 7 8 4-9 1-5 6-5-6-9-1 8-4-4-7 8 4z"
            fill="#7AE04F"
          />
          <path
            d="M32 10c0-3 1-5 3-6"
            stroke="#4EA82A"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case 'carrot':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-carrot`} x1="20%" y1="15%" x2="80%" y2="90%">
              <stop offset="0%" stopColor="#FFB057" />
              <stop offset="55%" stopColor="#FF7B29" />
              <stop offset="100%" stopColor="#D94E0F" />
            </linearGradient>
          </defs>
          <g transform="rotate(36 32 34)">
            <path
              d="M32 15c-4-7-9-10-12-8 2 4 6 8 10 9zm0 0c0-8 2-12 5-12 1 4-1 9-4 12zm0 0c5-6 10-8 12-5-3 4-7 6-11 6z"
              fill="#62C844"
            />
            <path
              d="M21 20c0-4 5-6 11-6s11 2 11 6l-7 33c-1 4-7 4-8 0z"
              fill={`url(#${uid}-carrot)`}
            />
            <path
              d="M25 26h7M30 34h8M27 42h6"
              stroke="#B83D08"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.45"
            />
            <ellipse
              cx="26.5"
              cy="25"
              rx="2"
              ry="6"
              fill="#FFFFFF"
              opacity="0.28"
            />
          </g>
        </svg>
      );

    case 'avocado':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-pit`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#A66D43" />
              <stop offset="65%" stopColor="#724322" />
              <stop offset="100%" stopColor="#4B2A14" />
            </radialGradient>
          </defs>
          <g transform="rotate(24 32 32)">
            <path
              d="M32 8c7 0 11 10 14 19 3 9 3 23-14 27-17-4-17-18-14-27 3-9 7-19 14-19z"
              fill="#3F7E28"
            />
            <path
              d="M32 12c5 0 8 8 11 16 2 8 2 19-11 22-13-3-13-14-11-22 3-8 6-16 11-16z"
              fill="#D4EC65"
            />
            <circle cx="32" cy="36" r="8.5" fill={`url(#${uid}-pit)`} />
            <ellipse
              cx="29.5"
              cy="33"
              rx="2.5"
              ry="1.8"
              fill="#FFFFFF"
              opacity="0.3"
            />
          </g>
        </svg>
      );

    case 'eggplant':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-egg`} cx="35%" cy="35%" r="75%">
              <stop offset="0%" stopColor="#C47AFF" />
              <stop offset="55%" stopColor="#8B35E8" />
              <stop offset="100%" stopColor="#581C9E" />
            </radialGradient>
          </defs>
          <path
            d="M21 15c2-4 7-4 11-1 6 5 11 11 16 17 6 7 6 17-1 22-7 5-17 3-23-4-7-8-9-22-3-34z"
            fill={`url(#${uid}-egg)`}
          />
          <path
            d="M19 16c2-5 9-6 14-2l-3 5-5-2-3 4z"
            fill="#5CCB48"
          />
          <path
            d="M21 13c-1-3-1-5 1-7"
            stroke="#4AA838"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse
            cx="26"
            cy="32"
            rx="3"
            ry="9"
            transform="rotate(-18 26 32)"
            fill="#FFFFFF"
            opacity="0.28"
          />
        </svg>
      );

    case 'lettuce':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-lettuce`} cx="45%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#94ED6B" />
              <stop offset="65%" stopColor="#4BB84E" />
              <stop offset="100%" stopColor="#2D8A38" />
            </radialGradient>
          </defs>
          <path
            d="M18 48c-7-4-9-14-4-20-2-6 3-13 10-13 4-6 14-6 18 0 7 0 12 7 10 14 5 6 3 15-4 19-4 5-11 7-16 6-5 1-10-1-14-6z"
            fill={`url(#${uid}-lettuce)`}
          />
          <path
            d="M23 43c-4-4-4-11 0-16 2-5 8-8 13-6 5-1 10 3 10 9 3 5 1 11-4 14"
            fill="#7BE35E"
            opacity="0.55"
          />
          <path
            d="M32 52V24M32 37l-8-6M32 33l8-5M32 43l-7-4"
            stroke="#C7F99C"
            strokeWidth="2.3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case 'test':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-test`} cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="55%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </radialGradient>
          </defs>
          <rect
            x="26"
            y="6"
            width="12"
            height="5"
            rx="2.5"
            fill="#94A3B8"
          />
          <rect x="30" y="10" width="4" height="5" fill="#64748B" />
          <circle cx="32" cy="36" r="21" fill={`url(#${uid}-test)`} />
          <circle cx="32" cy="36" r="15.5" fill="#0F172A" opacity="0.22" />
          <path
            d="M34 25l-6 11h5l-2 10 8-12h-5z"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
