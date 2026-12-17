import type { SVGProps } from 'react';

// Default profile picture when the student has no photo (like Instagram's): grey disc, light head-and-shoulders.
// The disc takes currentColor; the figure is white.
export const AvatarDefault = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <clipPath id="avatar-default-disc">
        <circle cx="24" cy="24" r="24" />
      </clipPath>
    </defs>
    <circle cx="24" cy="24" r="24" fill="currentColor" />
    <g clipPath="url(#avatar-default-disc)" fill="#fff" fillOpacity="0.92">
      <circle cx="24" cy="19" r="8.5" />
      <ellipse cx="24" cy="45" rx="16.5" ry="13" />
    </g>
  </svg>
);

export default AvatarDefault;
