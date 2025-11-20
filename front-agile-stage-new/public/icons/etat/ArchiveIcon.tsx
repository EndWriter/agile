import { ComponentPropsWithoutRef } from "react";

export const ArchiveIcon = (props: ComponentPropsWithoutRef<"svg"> & { size?: number }) => {
    return (
        <svg
            width={props.size}
            height={props.size}
            viewBox="0 0 18 18"
            {...props}
        >
            <path d="M15.6665 0.666504H2.33317C1.49984 0.666504 0.666504 1.4165 0.666504 2.33317V4.8415C0.666504 5.4415 1.02484 5.95817 1.49984 6.24984V15.6665C1.49984 16.5832 2.4165 17.3332 3.1665 17.3332H14.8332C15.5832 17.3332 16.4998 16.5832 16.4998 15.6665V6.24984C16.9748 5.95817 17.3332 5.4415 17.3332 4.8415V2.33317C17.3332 1.4165 16.4998 0.666504 15.6665 0.666504ZM14.8332 15.6665H3.1665V6.49984H14.8332V15.6665ZM15.6665 4.83317H2.33317V2.33317H15.6665V4.83317Z" fill="currentColor" />
            <path d="M11.4998 8.99984H6.49984V10.6665H11.4998V8.99984Z" fill="currentColor" />
        </svg>
    )
}

