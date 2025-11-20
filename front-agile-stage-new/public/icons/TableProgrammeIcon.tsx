import { ComponentPropsWithoutRef } from "react";

export const TableProgrammeIcon = (props: ComponentPropsWithoutRef<"svg"> & { size?: number }) => {
    return (
        <svg
            width={props.size}
            height={props.size}
            viewBox="0 0 24 24"
            {...props}
        >
            <g>
                <path d="M19 4 18 4 18 2 16 2 16 4 8 4 8 2 6 2 6 4 5 4C3.9 4 3 4.9 3 6L3 20C3 21.1 3.9 22 5 22L19 22C20.1 22 21 21.1 21 20L21 6C21 4.9 20.1 4 19 4ZM19 20 5 20 5 10 19 10 19 20ZM5 8 5 6 19 6 19 8 5 8ZM7 12 17 12 17 14 7 14 7 12ZM7 16 14 16 14 18 7 18 7 16Z" fill="currentColor" />
            </g>
        </svg>
    )
}

