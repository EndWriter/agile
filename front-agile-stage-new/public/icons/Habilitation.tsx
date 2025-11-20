import { ComponentPropsWithoutRef } from "react";

export const Habilitation = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number } & {
    fillcolor?: string;
  }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 18 18" {...props}>
      <rect width="18" height="18" rx="2" fill="#199FE2" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.75 5.25L9 2.25L14.25 5.25V8.3175C14.25 12.105 12 14.25 9 15.75C6 14.25 3.75 12.105 3.75 8.3175V5.25ZM5.54993 8.99998L6.61493 7.94248L8.21243 9.53248L11.3924 6.35248L12.4499 7.40998L8.20493 11.655L5.54993 8.99998Z"
        fill={props.fillcolor}
      />{" "}
    </svg>
  );
};
