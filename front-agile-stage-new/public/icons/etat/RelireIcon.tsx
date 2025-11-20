import { ComponentPropsWithoutRef } from "react";

export const RelireIcon = (props: ComponentPropsWithoutRef<"svg"> & { size?: number }) => {
    return (
        <svg
            width={props.size}
            height={props.size}
            viewBox="0 0 20 16"
            {...props}
        >
            <path d="M0.833496 15.9168H19.1668L10.0002 0.0834961L0.833496 15.9168ZM10.8335 13.4168H9.16683V11.7502H10.8335V13.4168ZM10.8335 10.0835H9.16683V6.75016H10.8335V10.0835Z" fill="currentColor" />
        </svg>
    )
}