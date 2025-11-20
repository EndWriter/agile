import { ComponentPropsWithoutRef } from "react";

export const Check = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 21 20" {...props}>
      <path
        d="M5.32923 9.22926L1.85423 5.75426L0.670898 6.92926L5.32923 11.5876L15.3292 1.5876L14.1542 0.412598L5.32923 9.22926Z"
        fill="#000"
      />
    </svg>
  );
};
