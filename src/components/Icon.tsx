import './Icon.css'

interface iconProps{
    iconName:string;
    iconAlt:string;
    iconClassName:string;

}
function Icon({
    iconName,
    iconAlt,
    iconClassName
}:iconProps) {
    return (
        <span className="icon">
            <img className={iconClassName} src={iconName} alt={iconAlt} />
        </span>
    )
}

export default Icon;