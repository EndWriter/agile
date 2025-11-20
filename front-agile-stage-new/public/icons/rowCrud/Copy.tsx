import { ComponentPropsWithoutRef } from "react";

export const Copy = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number } & {
    fillcolor?: string;
  }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 21 20" {...props}>
      <path
        d="M11.7497 0.833252H1.74967C0.833008 0.833252 0.0830078 1.58325 0.0830078 2.49992V14.1666H1.74967V2.49992H11.7497V0.833252ZM14.2497 4.16658H5.08301C4.16634 4.16658 3.41634 4.91658 3.41634 5.83325V17.4999C3.41634 18.4166 4.16634 19.1666 5.08301 19.1666H14.2497C15.1663 19.1666 15.9163 18.4166 15.9163 17.4999V5.83325C15.9163 4.91658 15.1663 4.16658 14.2497 4.16658ZM14.2497 17.4999H5.08301V5.83325H14.2497V17.4999Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
    </svg>
  );
};
