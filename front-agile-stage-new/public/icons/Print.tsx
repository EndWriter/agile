import { ComponentPropsWithoutRef } from "react";

export const Print = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number } & {
    fillcolor?: string;
  }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 18 16" {...props}>
      <path
        d="M14.8333 4.66667H14V0.5H4V4.66667H3.16667C1.78333 4.66667 0.666666 5.78333 0.666666 7.16667V12.1667H4V15.5H14V12.1667H17.3333V7.16667C17.3333 5.78333 16.2167 4.66667 14.8333 4.66667ZM5.66667 2.16667H12.3333V4.66667H5.66667V2.16667ZM12.3333 13.8333H5.66667V10.5H12.3333V13.8333ZM14 10.5V8.83333H4V10.5H2.33333V7.16667C2.33333 6.70833 2.70833 6.33333 3.16667 6.33333H14.8333C15.2917 6.33333 15.6667 6.70833 15.6667 7.16667V10.5H14Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
      <path
        d="M14 8.41667C14.4602 8.41667 14.8333 8.04357 14.8333 7.58333C14.8333 7.1231 14.4602 6.75 14 6.75C13.5398 6.75 13.1667 7.1231 13.1667 7.58333C13.1667 8.04357 13.5398 8.41667 14 8.41667Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
    </svg>
  );
};
