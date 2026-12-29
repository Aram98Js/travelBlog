

import './Header.scss';
import { Link} from 'react-router-dom';
import socialData from '../socialData';



import { useTranslation } from "react-i18next";
import Logo from '../Components/Logo';

export type Links = {
  link: string;
  href: string
}
const Header = () => {
const {t} = useTranslation()

 const linkData: Links[] = [
    {
link: t("home"),
href: "/",
    },
    {
link:t("about"),
href: "/about"
    },
    {
link:t("travel"),
href: "/travel"
    },
    {
link:t("food"),
href: "/food"
    },
    {
link:t("relax"),
href: "/relax"
    },
  ]
 







  
return (
  <header className="site-header">
    <div className="header-logo">
      <Logo />
    </div>

    <nav className="header-nav">
      <ol>
        {linkData.map((links, id) => (
          <li key={id}>
            <Link to={links.href}>{links.link}</Link>
          </li>
        ))}
      </ol>
    </nav>

    <div className="socialBlock">
      {socialData.map((item, index) => (
        <Link key={index} to={item.href}>
          <img src={item.imgUrl} alt={item.link} />
          <span>{item.name}</span>
        </Link>
      ))}
    </div>
  </header>
);
}

export default Header