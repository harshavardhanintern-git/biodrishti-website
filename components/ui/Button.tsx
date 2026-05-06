import type { ButtonHTMLAttributes, ReactNode } from "react";

type BaseProps = {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "outline";
};

type AnchorProps = BaseProps &
  {
    href: string;
  };

type ButtonProps = BaseProps &
  {
    disabled?: boolean;
    href?: never;
    onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
    type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  };

const variants = {
  primary:
    "bg-teal text-white shadow-[0_10px_24px_rgba(10,124,106,0.18)] hover:bg-light-teal hover:-translate-y-0.5",
  outline:
    "border border-teal text-teal hover:bg-teal hover:text-white hover:-translate-y-0.5",
};

export function Button(props: AnchorProps | ButtonProps) {
  const { className = "", variant = "primary" } = props;
  const classes = `inline-flex min-h-11 items-center justify-center rounded-md px-5 py-3 font-sans text-[15px] font-semibold leading-none transition duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-teal ${variants[variant]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <a href={props.href} className={classes}>
        {props.children}
      </a>
    );
  }

  const buttonProps = props as ButtonProps;

  return (
    <button
      className={classes}
      disabled={buttonProps.disabled}
      onClick={buttonProps.onClick}
      type={buttonProps.type ?? "button"}
    >
      {buttonProps.children}
    </button>
  );
}
