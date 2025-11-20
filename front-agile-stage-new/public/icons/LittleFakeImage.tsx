import { ComponentPropsWithoutRef } from "react";

export const LittleFakeImage = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 20 21" {...props}>
      <rect width="20" height="20" fill="#F9F9F9" />
      <path
        d="M3.76712 10.6216L0 15.2162V20.0811H19.863V15.2162L14.9315 9L9.38356 17.1081L3.76712 10.6216Z"
        fill="#E8E8E8"
      />
      <circle cx="13" cy="5" r="2" fill="#E8E8E8" />
    </svg>
  );
};
