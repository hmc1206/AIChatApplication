type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export default function Input({
    className = "",
    ...props
}: InputProps){
    return(
        <input
            className={`border rounded px-3 py-2 w-full ${className}`}
            {...props}
        />
    )
}