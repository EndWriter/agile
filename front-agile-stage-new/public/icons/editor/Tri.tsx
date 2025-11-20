import { ComponentPropsWithoutRef } from "react";

export const Tri = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number } & {
    fillcolor?: string;
  }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 18 14" {...props}>
      <path
        d="M3.99996 0.333252H0.666626V1.99992H3.99996V0.333252Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M17.3333 0.333254L17.3333 13.6666L5.66663 13.6666L5.66663 0.333252L17.3333 0.333254ZM7.33329 11.9999L15.6666 11.9999L15.6666 1.99992L7.33329 1.99992L7.33329 11.9999Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
      <path
        d="M0.666626 3.66659H3.99996V5.33325H0.666626V3.66659Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
      <path
        d="M3.99996 6.99992H0.666626V8.66659H3.99996V6.99992Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
    </svg>
  );
};
