import { ComponentPropsWithoutRef } from "react";

export const TelechargerFiche = (props: ComponentPropsWithoutRef<"svg"> & { size?: number }) => {
    return (
        <svg
            width={props.size}
            height={props.size}
            viewBox="0 0 20 20"
            {...props}
        >
            <path d="M14.9999 12.5002V15.0002H4.99992V12.5002H3.33325V15.0002C3.33325 15.9168 4.08325 16.6668 4.99992 16.6668H14.9999C15.9166 16.6668 16.6666 15.9168 16.6666 15.0002V12.5002H14.9999ZM14.1666 9.16683L12.9916 7.99183L10.8333 10.1418V3.3335H9.16658V10.1418L7.00825 7.99183L5.83325 9.16683L9.99992 13.3335L14.1666 9.16683Z" fill="currentColor" />
        </svg>
    )
}