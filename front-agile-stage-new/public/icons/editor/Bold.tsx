import { ComponentPropsWithoutRef } from "react";

export const Bold = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number } & {
    fillcolor?: string;
  }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 10 12" {...props}>
      <path
        d="M7.68754 5.82508C8.49587 5.26675 9.06254 4.35008 9.06254 3.50008C9.06254 1.61675 7.60421 0.166748 5.72921 0.166748H0.520874V11.8334H6.38754C8.12921 11.8334 9.47921 10.4167 9.47921 8.67508C9.47921 7.40841 8.76254 6.32508 7.68754 5.82508ZM3.02087 2.25008H5.52087C6.21254 2.25008 6.77087 2.80841 6.77087 3.50008C6.77087 4.19175 6.21254 4.75008 5.52087 4.75008H3.02087V2.25008ZM5.93754 9.75008H3.02087V7.25008H5.93754C6.62921 7.25008 7.18754 7.80841 7.18754 8.50008C7.18754 9.19175 6.62921 9.75008 5.93754 9.75008Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
    </svg>
  );
};
