export const BrandLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12 2L2 7V17C2 19.2091 6.47715 22 12 22C17.5228 22 22 19.2091 22 17V7L12 2Z"
      className="fill-primary/20 stroke-primary"
      strokeWidth="1.5"
    />
    <path
      d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
      className="fill-accent/80"
    />
    <path
      d="M12 15C12 16.6569 10.6569 18 9 18C7.34315 18 6 16.6569 6 15"
      className="stroke-accent"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M12 15C12 16.6569 13.3431 18 15 18C16.6569 18 18 16.6569 18 15"
      className="stroke-accent"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M9 9C7.34315 9 6 7.65685 6 6"
      className="stroke-primary"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M15 9C16.6569 9 18 7.65685 18 6"
      className="stroke-primary"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);
