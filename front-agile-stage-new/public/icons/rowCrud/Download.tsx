import { ComponentPropsWithoutRef } from "react";

export const Download = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number } & {
    fillcolor?: string;
  }
) => {
  return (
    <svg
      width={props.size}
      height={props.size}
      viewBox="-3 -3 21 20"
      {...props}
    >
      <path
        d="M11.9999 9.50001V12H1.99992V9.50001H0.333252V12C0.333252 12.9167 1.08325 13.6667 1.99992 13.6667H11.9999C12.9166 13.6667 13.6666 12.9167 13.6666 12V9.50001H11.9999ZM11.1666 6.16668L9.99158 4.99168L7.83325 7.14168V0.333344H6.16658V7.14168L4.00825 4.99168L2.83325 6.16668L6.99992 10.3333L11.1666 6.16668Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
    </svg>
  );
};
