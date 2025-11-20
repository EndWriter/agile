import { ComponentPropsWithoutRef } from "react";

export const ValideIcon = (props: ComponentPropsWithoutRef<"svg"> & { size?: number }) => {
    return (
        <svg
            width={props.size}
            height={props.size}
            viewBox="0 0 18 18"
            {...props}
        >
            <path fillRule="evenodd" clipRule="evenodd" d="M8.99984 0.666504C4.39984 0.666504 0.666504 4.39984 0.666504 8.99984C0.666504 13.5998 4.39984 17.3332 8.99984 17.3332C13.5998 17.3332 17.3332 13.5998 17.3332 8.99984C17.3332 4.39984 13.5998 0.666504 8.99984 0.666504ZM7.33317 10.8082L12.8248 5.31657L13.9998 6.4999L7.33317 13.1666L3.99984 9.83324L5.17484 8.65824L7.33317 10.8082Z" fill="currentColor" />
        </svg>
    )
}