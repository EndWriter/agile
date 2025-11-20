import { ComponentPropsWithoutRef } from "react";

export const PublierIcon = (props: ComponentPropsWithoutRef<"svg"> & { size?: number }) => {
    return (
        <svg
            width={props.size}
            height={props.size}
            viewBox="0 0 16 12"
            {...props}
        >
            <path fillRule="evenodd" clipRule="evenodd" d="M9.28049 6.00016L3.27778 0.85498V3.77794H0.5V8.22239H3.27778V11.1453L9.28049 6.00016ZM4.94444 5.44461V4.47868L6.71951 6.00016L4.94444 7.52165V6.55572H2.16667V5.44461H4.94444Z" fill="currentColor" />
            <path d="M15.5 1.00014H10.5V2.66681H15.5V1.00014Z" fill="currentColor" />
            <path d="M15.5 5.16681H10.5V6.83348H15.5V5.16681Z" fill="currentColor" />
            <path d="M15.5 9.33348H10.5V11.0001H15.5V9.33348Z" fill="currentColor" />
        </svg>
    )
}