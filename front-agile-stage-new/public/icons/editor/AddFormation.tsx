import { ComponentPropsWithoutRef } from "react";

export const AddFormation = (
  props: ComponentPropsWithoutRef<"svg"> & { size?: number } & {
    fillcolor?: string;
  }
) => {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 20 20" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M15 10C15 12.7614 12.7614 15 10 15C7.23857 15 5 12.7614 5 10C5 7.23857 7.23857 5 10 5C12.7614 5 15 7.23857 15 10ZM9.16667 10.8333V13.3333H10.8333V10.8333H13.3333V9.16667H10.8333V6.66667H9.16667V9.16667H6.66667V10.8333H9.16667Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2.5 0C1.11929 0 0 1.11929 0 2.5V17.5C0 18.8807 1.11929 20 2.5 20H17.5C18.8807 20 20 18.8807 20 17.5V2.5C20 1.11929 18.8807 0 17.5 0H2.5ZM1.66667 2.5C1.66667 2.03976 2.03976 1.66667 2.5 1.66667H17.5C17.9602 1.66667 18.3333 2.03976 18.3333 2.5V17.5C18.3333 17.9602 17.9602 18.3333 17.5 18.3333H2.5C2.03976 18.3333 1.66667 17.9602 1.66667 17.5V2.5Z"
        fill={props.fillcolor !== undefined ? props.fillcolor : "#424242"}
      />
    </svg>
  );
};
