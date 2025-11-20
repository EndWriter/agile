import { ComponentPropsWithoutRef } from "react";

export const HomeIcon = (props: ComponentPropsWithoutRef<"svg"> & { size?: number }) => {
    return (
        <svg
            width={props.size}
            height={props.size}
            viewBox="0 0 21 20"
            {...props}
        >
            <path d="M10.5521 5.15817L14.7188 8.90817V15.4165H13.0521V10.4165H8.05208V15.4165H6.38542V8.90817L10.5521 5.15817ZM10.5521 2.9165L2.21875 10.4165H4.71875V17.0832H9.71875V12.0832H11.3854V17.0832H16.3854V10.4165H18.8854L10.5521 2.9165Z" fill="currentColor" />
        </svg>
    )
}