import { ComponentPropsWithoutRef } from "react";

export const PdfLoader = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 48 48" {...props}>
      <path d="M9 2H33V6H9V34H5V6C5 3.8 6.8 2 9 2Z" fill="#424242" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M17 10H39C41.2 10 43 11.8 43 14V42C43 44.2 41.2 46 39 46H17C14.8 46 13 44.2 13 42V14C13 11.8 14.8 10 17 10ZM17 42H39V14H17V42Z"
        fill="#424242"
      />
      <path className="first-row" d="M20 22V18H36V22H20Z" fill="#424242" />
      <path className="second-row" d="M20 30V26H36V30H20Z" fill="#424242" />
      <path className="third-row" d="M20 38V34H31.2V38H20Z" fill="#424242" />
    </svg>
  );
};
