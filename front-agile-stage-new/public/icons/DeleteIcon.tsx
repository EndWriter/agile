import { ComponentPropsWithoutRef } from "react";

export const DeleteIcon = (props: ComponentPropsWithoutRef<"svg"> & { size?: number }) => {
    return (
        <svg
            width={props.size}
            height={props.size}
            viewBox="0 0 12 16"
            {...props}
        >
            <path d="M0.999349 13.8333C0.999349 14.2754 1.17494 14.6993 1.4875 15.0118C1.80006 15.3244 2.22399 15.5 2.66602 15.5H9.33268C9.77471 15.5 10.1986 15.3244 10.5112 15.0118C10.8238 14.6993 10.9993 14.2754 10.9993 13.8333V3.83333H0.999349V13.8333ZM2.66602 5.5H9.33268V13.8333H2.66602V5.5ZM8.91602 1.33333L8.08268 0.5H3.91602L3.08268 1.33333H0.166016V3H11.8327V1.33333H8.91602Z" fill="currentColor" />
        </svg>
    )
}
