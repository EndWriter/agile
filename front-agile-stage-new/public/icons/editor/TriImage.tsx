import { ComponentPropsWithoutRef } from "react";

export const TriImage = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number } & {
    fillcolor?: string;
  }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 18 14" {...props}>
      <path
        d="M17.3333 13.6667L17.3333 0.333416L0.666663 0.333415L0.666662 13.6667L17.3333 13.6667ZM2.33333 9.77508L4.41666 9.77508L4.41666 12.0001L2.33333 12.0001L2.33333 9.77508ZM4.41666 8.10841L2.33333 8.10841L2.33333 5.88341L4.41666 5.88341L4.41666 8.10841ZM15.6667 12.0001L6.08333 12.0001L6.08333 2.00008L15.6667 2.00008L15.6667 12.0001ZM4.41666 2.00008L4.41666 4.22508L2.33333 4.22508L2.33333 2.00008L4.41666 2.00008Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
    </svg>
  );
};
