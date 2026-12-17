export default function SocialLink({ link, styleClass }) {
    const { type, url } = link;
    const isExternal = url.startsWith("http://") || url.startsWith("https://");
    const IconComponent = type.icon;

    return (
        <a
            href={url}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            aria-label={type.name}
            title={type.name}
            className={styleClass}
        >
            {IconComponent ? (
                <IconComponent size={26} className="social-lucide-icon" />
            ) : (
                <img src={type.logoPath} alt={`${type.name} logo`} />
            )}
        </a>
    )
}
