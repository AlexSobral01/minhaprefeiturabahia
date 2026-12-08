type Props = React.SVGProps<SVGSVGElement>;

export const Logo = (props: Props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 100 120"
        fill="none"
        {...props}
    >
        <path
            d="M50 5 L88 18 L88 54 Q88 90 50 115 Q12 90 12 54 L12 18 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinejoin="round"
        />

        <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M32 48 L50 34 L68 48" fill="none" />
            <rect x="36" y="48" width="28" height="22" fill="none" />
            <line x1="42" y1="48" x2="42" y2="70" />
            <line x1="50" y1="48" x2="50" y2="70" />
            <line x1="58" y1="48" x2="58" y2="70" />
            <line x1="50" y1="34" x2="50" y2="24" />
            <path d="M50 24 L60 28 L50 32 Z" fill="currentColor" stroke="none" />
        </g>

        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M22 86 Q50 98 78 86" fill="none" />
            <circle cx="22" cy="86" r="3" fill="currentColor" stroke="none" />
            <circle cx="50" cy="94" r="3" fill="currentColor" stroke="none" />
            <circle cx="78" cy="86" r="3" fill="currentColor" stroke="none" />
        </g>
    </svg>
);