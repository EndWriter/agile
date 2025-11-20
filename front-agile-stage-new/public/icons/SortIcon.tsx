"use client";

import { useState } from "react";
import { ComponentPropsWithoutRef } from "react";

export const SortIcon = ({
  size = 24,
  onSortChange,
  ...svgProps
}: ComponentPropsWithoutRef<"svg"> & {
  size?: number;
  onSortChange: (state: string) => void;
}) => {
  const [sortState, setSortState] = useState("initial");

  const handleClick = () => {
    setSortState((prevSortState) => {
      const newState =
        prevSortState === "initial"
          ? "ascending"
          : prevSortState === "ascending"
          ? "descending"
          : "initial";

      onSortChange(newState);
      return newState;
    });
  };

  const getSvgProps = () => {
    switch (sortState) {
      case "ascending":
        return {
          fill: "#424242",
          path: "M0 12H6V10H0V12ZM0 0V2H18V0H0ZM0 7H12V5H0V7Z",
          viewBox: "0 0 18 12",
        };
      case "descending":
        return {
          fill: "#424242",
          path: "M0.777832 0H6.77783V2H0.777832V0ZM0.777832 12V10H18.7778V12H0.777832ZM0.777832 5H12.7778V7H0.777832V5Z",
          viewBox: "0 0 19 12",
        };
      default:
        return {
          fill: "#B4B4B4",
          path: "M0 12H6V10H0V12ZM0 0V2H18V0H0ZM0 7H12V5H0V7Z",
          viewBox: "0 0 18 12",
        };
    }
  };

  const { fill, path, viewBox } = getSvgProps();

  return (
    <svg
      onClick={handleClick}
      width={size}
      height={size}
      viewBox={viewBox}
      fill={fill}
      {...svgProps} // Spread only the remaining props, excluding `onSortChange`
    >
      <path d={path} fill={fill} />
    </svg>
  );
};
