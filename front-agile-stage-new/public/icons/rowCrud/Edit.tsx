import { ComponentPropsWithoutRef } from "react";

export const Edit = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number } & {
    fillcolor?: string;
  }
) => {
  return (
    <svg
      width={props.size}
      height={props.size}
      viewBox="-1 -2 21 20"
      {...props}
    >
      <path
        d="M0.499023 12.375V15.5H3.62402L12.8407 6.28333L9.71569 3.15833L0.499023 12.375ZM2.93236 13.8333H2.16569V13.0667L9.71569 5.51667L10.4824 6.28333L2.93236 13.8333ZM15.2574 2.69167L13.3074 0.741667C13.1407 0.575 12.9324 0.5 12.7157 0.5C12.499 0.5 12.2907 0.583333 12.1324 0.741667L10.6074 2.26667L13.7324 5.39167L15.2574 3.86667C15.5824 3.54167 15.5824 3.01667 15.2574 2.69167Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
    </svg>
  );
};
