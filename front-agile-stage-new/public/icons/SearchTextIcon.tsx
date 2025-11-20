import { ComponentPropsWithoutRef } from "react";

export const SearchTextIcon = (props: ComponentPropsWithoutRef<"svg"> & { size?: number }) => {
    return (
        <svg
            width={props.size}
            height={props.size}
            viewBox="0 0 24 24"
            {...props}
        >
            <path d="M8 7V9H16V7H8Z" fill="currentColor" />
            <path d="M8 15V17H14V15H8Z" fill="currentColor" />
            <path d="M16 13H8V11H16V13Z" fill="currentColor" />
            <path fillRule="evenodd" clipRule="evenodd" d="M12 22C14.145 22 16.1323 21.3246 17.7608 20.175L20.293 22.7072C20.6835 23.0977 21.3167 23.0977 21.7072 22.7072C22.0977 22.3167 22.0977 21.6835 21.7072 21.293L19.2752 18.8609C20.9645 17.0703 22 14.6561 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20Z" fill="currentColor" />
        </svg>
    )
}