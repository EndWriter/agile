import { ComponentPropsWithoutRef } from "react";

export const ProduitIcon = (props: ComponentPropsWithoutRef<"svg"> & { size?: number }) => {
    return (
        <svg
            width={props.size}
            height={props.size}
            viewBox="0 0 24 24"
            {...props}
        >
            <path d="M22 0H2C0.9 0 0 0.9 0 2V22C0 23.1 0.9 24 2 24H22C23.1 24 24 23.1 24 22V2C24 0.9 23.1 0 22 0ZM6 2H8V4L7 3.25L6 4V2ZM22 22H2V2H4V8L7 5.75L10 8V2H22V22Z" fill="currentColor" />
        </svg>
    )
}