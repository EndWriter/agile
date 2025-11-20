import { ComponentPropsWithoutRef } from "react";

export const Viewer = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number } & {
    fillcolor?: string;
  }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 18 14" {...props}>
      <path
        d="M17.3334 13.6667L17.3334 0.333416L0.666709 0.333415L0.666708 13.6667L17.3334 13.6667ZM14 12.0001L4.00004 12.0001L4.00004 2.00008L14 2.00008L14 12.0001Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
    </svg>
  );
};
