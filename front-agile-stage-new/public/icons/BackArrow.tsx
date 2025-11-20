import { ComponentPropsWithoutRef } from "react";

export const BackArrow = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number } & {
    fillcolor?: string;
  }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 -1 18 12" {...props}>
      <path
        d="M6.50001 11.8334L7.67501 10.6584L3.85834 6.83341H17.3333V5.16675H3.85834L7.68334 1.34175L6.50001 0.166748L0.666672 6.00008L6.50001 11.8334Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
    </svg>
  );
};
