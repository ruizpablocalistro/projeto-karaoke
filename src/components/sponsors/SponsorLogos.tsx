import React from "react";

export interface SponsorBrand {
  id: string;
  name: string;
  accent: "gold" | "cyan" | "white";
  renderLogo: () => React.ReactNode;
}

export const SPONSOR_BRANDS: SponsorBrand[] = [
  {
    id: "instituto-viver-mais",
    name: "Instituto Viver+",
    accent: "gold",
    renderLogo: () => (
      <svg
        viewBox="0 0 210 48"
        fill="none"
        className="h-9 w-auto"
        role="img"
        aria-label="Instituto Viver+"
      >
        <rect
          x="2"
          y="8"
          width="32"
          height="32"
          rx="10"
          stroke="#FFC400"
          strokeWidth="2"
          fill="rgba(255,196,0,0.08)"
        />
        <path
          d="M11 21L18 30L25 18"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27 12V18M24 15H30"
          stroke="#FFC400"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <text
          x="44"
          y="22"
          fill="#E2E2E2"
          fontSize="10"
          fontWeight="600"
          letterSpacing="2.2"
          fontFamily="sans-serif"
        >
          INSTITUTO
        </text>
        <text
          x="44"
          y="37"
          fill="#FFFFFF"
          fontSize="17"
          fontWeight="800"
          letterSpacing="-0.3"
          fontFamily="sans-serif"
        >
          VIVER
          <tspan fill="#FFC400">+</tspan>
        </text>
      </svg>
    ),
  },
  {
    id: "longevtech",
    name: "LongevTech",
    accent: "cyan",
    renderLogo: () => (
      <svg
        viewBox="0 0 200 48"
        fill="none"
        className="h-9 w-auto"
        role="img"
        aria-label="LongevTech"
      >
        <polygon
          points="19,6 33,14 33,34 19,42 5,34 5,14"
          stroke="#00E5FF"
          strokeWidth="2"
          fill="rgba(0,229,255,0.08)"
        />
        <circle cx="19" cy="24" r="5" fill="#00E5FF" />
        <path
          d="M19 13V17M19 31V35M10 24H14M24 24H28"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <text
          x="45"
          y="30"
          fill="#FFFFFF"
          fontSize="18"
          fontWeight="800"
          letterSpacing="-0.4"
          fontFamily="sans-serif"
        >
          Longev
          <tspan fill="#00E5FF">Tech</tspan>
        </text>
      </svg>
    ),
  },
  {
    id: "harmonia-social",
    name: "Harmonia Social",
    accent: "white",
    renderLogo: () => (
      <svg
        viewBox="0 0 220 48"
        fill="none"
        className="h-9 w-auto"
        role="img"
        aria-label="Harmonia Social"
      >
        <circle
          cx="15"
          cy="24"
          r="11"
          stroke="#FFC400"
          strokeWidth="2"
          opacity="0.95"
        />
        <circle
          cx="26"
          cy="24"
          r="11"
          stroke="#00E5FF"
          strokeWidth="2"
          opacity="0.95"
        />
        <circle cx="20.5" cy="24" r="3.2" fill="#FFFFFF" />
        <text
          x="46"
          y="23"
          fill="#FFFFFF"
          fontSize="15"
          fontWeight="700"
          letterSpacing="0.6"
          fontFamily="sans-serif"
        >
          HARMONIA
        </text>
        <text
          x="46"
          y="36"
          fill="#E2E2E2"
          fontSize="10"
          fontWeight="600"
          letterSpacing="3.4"
          fontFamily="sans-serif"
        >
          SOCIAL
        </text>
      </svg>
    ),
  },
  {
    id: "futuro-ativo",
    name: "Futuro Ativo",
    accent: "gold",
    renderLogo: () => (
      <svg
        viewBox="0 0 205 48"
        fill="none"
        className="h-9 w-auto"
        role="img"
        aria-label="Futuro Ativo"
      >
        <path
          d="M6 34L16 12L23 26L30 16L36 34"
          stroke="#FFC400"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="30" cy="10" r="3" fill="#00E5FF" />
        <text
          x="46"
          y="24"
          fill="#FFFFFF"
          fontSize="15"
          fontWeight="800"
          letterSpacing="0.8"
          fontFamily="sans-serif"
        >
          FUTURO
        </text>
        <text
          x="46"
          y="37"
          fill="#FFC400"
          fontSize="11"
          fontWeight="700"
          letterSpacing="3"
          fontFamily="sans-serif"
        >
          ATIVO
        </text>
      </svg>
    ),
  },
  {
    id: "vida-em-movimento",
    name: "Vida em Movimento",
    accent: "cyan",
    renderLogo: () => (
      <svg
        viewBox="0 0 236 48"
        fill="none"
        className="h-9 w-auto"
        role="img"
        aria-label="Vida em Movimento"
      >
        <path
          d="M4 28C9 14 15 14 20 24C25 34 31 34 36 18"
          stroke="#00E5FF"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M8 33C13 22 19 22 24 29C28 35 33 34 37 25"
          stroke="#FFC400"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.8"
        />
        <text
          x="46"
          y="22"
          fill="#FFFFFF"
          fontSize="14"
          fontWeight="800"
          letterSpacing="0.5"
          fontFamily="sans-serif"
        >
          VIDA EM
        </text>
        <text
          x="46"
          y="36"
          fill="#00E5FF"
          fontSize="12"
          fontWeight="700"
          letterSpacing="2.2"
          fontFamily="sans-serif"
        >
          MOVIMENTO
        </text>
      </svg>
    ),
  },
  {
    id: "nexus-saude",
    name: "Nexus Saúde",
    accent: "cyan",
    renderLogo: () => (
      <svg
        viewBox="0 0 205 48"
        fill="none"
        className="h-9 w-auto"
        role="img"
        aria-label="Nexus Saúde"
      >
        <rect
          x="5"
          y="9"
          width="30"
          height="30"
          rx="15"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          opacity="0.85"
        />
        <path
          d="M20 15V33M11 24H29"
          stroke="#00E5FF"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="20" cy="24" r="2.5" fill="#FFC400" />
        <text
          x="45"
          y="29"
          fill="#FFFFFF"
          fontSize="17"
          fontWeight="800"
          letterSpacing="0.6"
          fontFamily="sans-serif"
        >
          NEXUS{" "}
          <tspan fill="#E2E2E2" fontWeight="400">
            Saúde
          </tspan>
        </text>
      </svg>
    ),
  },
  {
    id: "golden-age-group",
    name: "Golden Age Group",
    accent: "gold",
    renderLogo: () => (
      <svg
        viewBox="0 0 232 48"
        fill="none"
        className="h-9 w-auto"
        role="img"
        aria-label="Golden Age Group"
      >
        <circle
          cx="20"
          cy="24"
          r="13"
          stroke="#FFD700"
          strokeWidth="2"
        />
        <path
          d="M20 14L23.5 21.5L31 24L23.5 26.5L20 34L16.5 26.5L9 24L16.5 21.5L20 14Z"
          fill="#FFC400"
        />
        <text
          x="43"
          y="23"
          fill="#FFD700"
          fontSize="14.5"
          fontWeight="800"
          letterSpacing="1.2"
          fontFamily="sans-serif"
        >
          GOLDEN AGE
        </text>
        <text
          x="43"
          y="36"
          fill="#E2E2E2"
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="4.2"
          fontFamily="sans-serif"
        >
          GROUP
        </text>
      </svg>
    ),
  },
  {
    id: "viva-bem-saude",
    name: "Viva Bem Saúde",
    accent: "white",
    renderLogo: () => (
      <svg
        viewBox="0 0 218 48"
        fill="none"
        className="h-9 w-auto"
        role="img"
        aria-label="Viva Bem Saúde"
      >
        <path
          d="M20 36C20 36 7 28 7 18.5C7 14 10.5 11 14.5 11C17.2 11 19 12.5 20 14.5C21 12.5 22.8 11 25.5 11C29.5 11 33 14 33 18.5C33 28 20 36 20 36Z"
          stroke="#FFC400"
          strokeWidth="2"
          fill="rgba(255,196,0,0.1)"
        />
        <path
          d="M13 23H17L19 19L21.5 27L23.5 23H27"
          stroke="#00E5FF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="44"
          y="23"
          fill="#FFFFFF"
          fontSize="15"
          fontWeight="800"
          letterSpacing="0.4"
          fontFamily="sans-serif"
        >
          VIVA BEM
        </text>
        <text
          x="44"
          y="36"
          fill="#E2E2E2"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="3.4"
          fontFamily="sans-serif"
        >
          SAÚDE
        </text>
      </svg>
    ),
  },
];
