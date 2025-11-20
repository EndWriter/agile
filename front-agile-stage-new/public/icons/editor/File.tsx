import { ComponentPropsWithoutRef } from "react";

export const File = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number } & {
    fillcolor?: string;
  }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 14 14" {...props}>
      <path
        d="M1.75 0.25C0.9175 0.25 0.25 0.9175 0.25 1.75V12.25C0.25 13.0825 0.9175 13.75 1.75 13.75H12.25C13.0825 13.75 13.75 13.0825 13.75 12.25V1.75C13.75 0.9175 13.0825 0.25 12.25 0.25H1.75ZM1.75 1.75H12.25V12.25H1.75V1.75ZM3.25 3.25V4.75H10.75V3.25H3.25ZM3.25 6.25V7.75H10.75V6.25H3.25ZM3.25 9.25V10.75H8.5V9.25H3.25Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
    </svg>
  );
};
