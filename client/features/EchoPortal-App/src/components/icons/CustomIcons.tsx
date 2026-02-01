import { motion } from "framer-motion";

export const CalendarIcon = () => {
    return (
        <svg
            className="w-16 h-16 text-[#00AEEF]"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <rect
                x="12"
                y="16"
                width="40"
                height="36"
                rx="2"
                stroke="currentColor"
                strokeWidth="2"
            />
            <path
                d="M16 16V10M48 16V10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
            <path
                d="M12 26H52"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
            <circle cx="20" cy="35" r="1.5" fill="currentColor" />
            <circle cx="32" cy="35" r="1.5" fill="currentColor" />
            <circle cx="44" cy="35" r="1.5" fill="currentColor" />
            <circle cx="20" cy="44" r="1.5" fill="currentColor" />
            <circle cx="32" cy="44" r="1.5" fill="currentColor" />
            <path
                d="M38 42L44 48L50 40"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export const VerificationIcon = () => {
    return (
        <svg
            className="w-16 h-16 text-[#00AEEF]"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <circle
                cx="32"
                cy="32"
                r="24"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
            />
            <path
                d="M22 34L29 41L42 23"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M24 16H40C43.3137 16 46 18.6863 46 22V32"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
            <circle cx="18" cy="20" r="2" fill="currentColor" />
            <circle cx="20" cy="28" r="2" fill="currentColor" />
        </svg>
    );
}

export const DocumentIcon = () => {
    return (
        <svg
            className="w-16 h-16 text-[#00AEEF]"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M12 8H40L52 20V56H12V8Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M40 8V20H52"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M18 28H46"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M18 36H46"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M18 44H30"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <circle
                cx="44"
                cy="48"
                r="8"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
            />
            <path
                d="M44 44V52M40 48H48"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    );
}

export const MoleculeIcon = () => {
    return (
        <motion.svg
            className="w-24 h-24 text-[#00AEEF]"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
            <circle cx="30" cy="30" r="5" fill="currentColor" />
            <circle cx="70" cy="30" r="5" fill="currentColor" />
            <circle cx="50" cy="70" r="5" fill="currentColor" />
            <circle cx="50" cy="50" r="4" fill="#001B79" />
            <line
                x1="30"
                y1="30"
                x2="70"
                y2="30"
                stroke="currentColor"
                strokeWidth="2"
            />
            <line
                x1="50"
                y1="50"
                x2="70"
                y2="30"
                stroke="currentColor"
                strokeWidth="2"
            />
            <line
                x1="50"
                y1="50"
                x2="50"
                y2="70"
                stroke="currentColor"
                strokeWidth="2"
            />
        </motion.svg>
    );
}