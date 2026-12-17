import { SocialType } from "@data/static.jsx";

export default ({link, styleClass}) => {
    const { type, url } = link;

    const redirect = () => {
        window.location.href = url;
    }

    return (
        <div onClick={() => redirect()} style={{
            backgroundColor: `${type.color}`,
            boxShadow: `0 0 10px ${type.color}`,
        }} className={styleClass}>
            <img src={type.logoPath}  alt="social link logo" />
        </div>
    )
}