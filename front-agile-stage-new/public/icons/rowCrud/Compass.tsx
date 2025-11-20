import { ComponentPropsWithoutRef } from "react";

export const Compass = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number } & {
    fillcolor?: string;
  }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 6 10" {...props}>
      <path
        d="M0.177734 8.39L0.302734 9.5L1.11273 8.73L2.49773 4.93C2.15773 4.845 1.85773 4.675 1.61273 4.44L0.177734 8.39Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
      <path
        d="M4.38273 4.44C4.13773 4.675 3.83273 4.845 3.49773 4.93L4.88273 8.73L5.69273 9.5L5.82273 8.39L4.38273 4.44Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
      <path
        d="M4.49773 3C4.49773 2.35 4.07773 1.8 3.49773 1.59V0.5H2.49773V1.59C1.91773 1.8 1.49773 2.35 1.49773 3C1.49773 3.83 2.16773 4.5 2.99773 4.5C3.82773 4.5 4.49773 3.83 4.49773 3ZM2.99773 3.5C2.72273 3.5 2.49773 3.275 2.49773 3C2.49773 2.725 2.72273 2.5 2.99773 2.5C3.27273 2.5 3.49773 2.725 3.49773 3C3.49773 3.275 3.27273 3.5 2.99773 3.5Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
    </svg>
  );
};
