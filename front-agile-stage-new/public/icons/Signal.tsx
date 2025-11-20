import { ComponentPropsWithoutRef } from "react";

export const Signal = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number } & {
    fillcolor?: string;
  }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 2 18 12" {...props}>
      <path
d="M15.666 0.666504H2.33268C1.41602 0.666504 0.674349 1.4165 0.674349 2.33317L0.666016 17.3332L3.99935 13.9998H15.666C16.5827 13.9998 17.3327 13.2498 17.3327 12.3332V2.33317C17.3327 1.4165 16.5827 0.666504 15.666 0.666504ZM15.666 12.3332H3.30768L2.33268 13.3082V2.33317H15.666V12.3332ZM8.16602 8.99984H9.83268V10.6665H8.16602V8.99984ZM8.16602 3.99984H9.83268V7.33317H8.16602V3.99984Z"        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
    </svg>
  );
};
