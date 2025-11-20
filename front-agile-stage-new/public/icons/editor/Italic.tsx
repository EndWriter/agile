import { ComponentPropsWithoutRef } from "react";

export const Italic = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number } & {
    fillcolor?: string;
  }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 10 12" {...props}>
      <path
        d="M3.33333 0.166748V2.66675H5.175L2.325 9.33341H0V11.8334H6.66667V9.33341H4.825L7.675 2.66675H10V0.166748H3.33333Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
    </svg>
  );
};
