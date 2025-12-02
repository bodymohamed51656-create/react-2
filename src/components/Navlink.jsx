export default function NavLink({ linkName }) {
    let linkStyle = "font-bold font-medhat text-black-900 text-[18px] hover:bg-green-700 hover:text-white";

    // console.log(linkName)
    return <a href="#" className={linkStyle}>{linkName}</a>
}