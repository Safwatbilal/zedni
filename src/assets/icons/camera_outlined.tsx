import type { SVGProps } from 'react';

// Drawn for the profile photo menu («التقاط صورة»): the icon set had no camera. Same 48 box and stroke weight as the outlined set.
export const CameraOutlined = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M6 16.5C6 14.567 7.567 13 9.5 13H15L18.2 8.6C18.765 7.823 19.668 7.364 20.629 7.364H27.371C28.332 7.364 29.235 7.823 29.8 8.6L33 13H38.5C40.433 13 42 14.567 42 16.5V36.5C42 38.433 40.433 40 38.5 40H9.5C7.567 40 6 38.433 6 36.5V16.5Z" />
    <circle cx="24" cy="26" r="7.5" />
  </svg>
);

export default CameraOutlined;
