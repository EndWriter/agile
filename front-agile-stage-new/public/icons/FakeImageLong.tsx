import { ComponentPropsWithoutRef } from "react";

export const FakeImageLong = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 136 130" {...props}>
      <rect width="136" height="130" rx="2" fill="#F9F9F9" />
      <path
        d="M25.4682 19.2034L1.83498 27.0454C1.01697 27.3168 0.464844 28.0817 0.464844 28.9436V34.5C0.464844 35.6046 1.36028 36.5 2.46485 36.5H133.533C134.638 36.5 135.533 35.6046 135.533 34.5V28.9285C135.533 28.0739 134.99 27.3138 134.182 27.0366L102.699 16.2401C102.247 16.0852 101.755 16.097 101.311 16.2734L64.9335 30.7374C64.5063 30.9073 64.0336 30.9248 63.595 30.787L26.6976 19.1936C26.2969 19.0677 25.8668 19.0712 25.4682 19.2034Z"
        fill="#E8E8E8"
      />
      <circle cx="79.5" cy="9.5" r="6.5" fill="#E8E8E8" />
    </svg>
  );
};
