function Button(props)
{
    const label = props.label || 'Kliknij mnie';
    const variant = props.variant || 'primary';
    const size = props.size || 'md';
    const disabled = props.disabled || false;

    let className = 'btn';

    if (variant === 'primary') {
        className += ' btn-primary';
    } else if (variant === 'secondary') {
        className += ' btn-secondary';
    } else if (variant === 'danger') {
        className += ' btn-danger';
    }

    if (size === 'sm') {
        className += ' btn-sm';
    } else if (size === 'lg') {
        className += ' btn-lg';
    } else {
        className += ' btn-md';
    }

    return (
        <button className={className} disabled={disabled}>
            {label}
        </button>
    );
} 

export default Button