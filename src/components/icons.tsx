import type { SVGProps } from "react";

function Icon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    />
  );
}

export const SearchIcon = () => (
  <Icon>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </Icon>
);

export const HeartIcon = ({ filled = false }: { filled?: boolean }) => (
  <Icon fill={filled ? "currentColor" : "none"}>
    <path d="M12 20S3.5 15 3.5 9.2A4.7 4.7 0 0 1 12 6.5a4.7 4.7 0 0 1 8.5 2.7C20.500 15 12 20 12 20Z" />
  </Icon>
);

export const BagIcon = () => (
  <Icon>
    <path d="M5 8.500h14l1 12H4l1-12Z" />
    <path d="M8.500 11V7a3.500 3.500 0 0 1 7 0v4" />
  </Icon>
);

export const MenuIcon = () => (
  <Icon>
    <path d="M3.500 8.500h17M3.500 15.500h17" />
  </Icon>
);

export const CloseIcon = () => (
  <Icon>
    <path d="m5.500 5.500 13 13M18.500 5.500l-13 13" />
  </Icon>
);

export const PlusIcon = () => (
  <Icon>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);

export const MinusIcon = () => (
  <Icon>
    <path d="M5 12h14" />
  </Icon>
);

export const CheckIcon = () => (
  <Icon>
    <path d="m5 12.500 4.500 4.500L19 7.500" />
  </Icon>
);

export const ArrowIcon = ({ back = false }: { back?: boolean }) => (
  <Icon style={{ rotate: back ? "180deg" : undefined }}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </Icon>
);
