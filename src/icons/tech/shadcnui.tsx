import type { SVGProps } from "react";

const ShadcnUiIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g>
      <g clipPath="url(#clip0_790_3387)">
        <path
          d="M81.25 49.999L50 81.249"
          stroke="currentColor"
          strokeWidth="6.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M75 15.624L15.625 74.999"
          stroke="currentColor"
          strokeWidth="6.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
    <defs>
      <clipPath>
        <rect
          width="100"
          height="100"
          fill="white"
          transform="translate(0 -0.000976562)"
        />
      </clipPath>
    </defs>
  </svg>
);

export default ShadcnUiIcon;
