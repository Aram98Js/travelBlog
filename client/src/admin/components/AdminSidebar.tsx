import "./AdminSideBar.scss";
  import { useTranslation } from "react-i18next"
import { NavLink } from "react-router-dom";
import Button from "../../Components/Button";
import Armenia from '../../assets/changeLangFlag/Flag_of_Armenia_Flat_Round_Corner-64x64.png'
import Russia from '../../assets/changeLangFlag/Flag_of_Russia_Flat_Round_Corner-64x64.png'
import USA from '../../assets/changeLangFlag/Flag_of_United_States_Flat_Round_Corner-64x64.png'
import { changeLanguage } from "../Interfaces/changeLanguage";
import AdminLogo from "./AdminLogo"

type ClassNameSideBar = {
openClassName: string
}

const AdminSidebar = ({openClassName}: ClassNameSideBar) => {





type SideBarData = {
  logo:string,
  link:string,
  pageName: string

}
const {t} = useTranslation()

const sideBarData:SideBarData[] = [
    {
logo:"../../../src/assets/pngicons/house (2).png",
link:"/admin/dashboard",
pageName: t("dashboard")
    },
    {
logo:"../../../src/assets/pngicons/burger.png",
link:"/admin/food",
pageName: t("adminFood")
    },
    {
logo:"../../../src/assets/pngicons/travel-bag.png",
link:"/admin/travelPage",
pageName: t("adminTravel")
    },
    {
logo:"../../../src/assets/pngicons/relaxation.png",
link:"/admin/relaxPage",
pageName:t("adminRelax")
    },
    {
logo:"../../../src/assets/pngicons/comments.png",
link:"/admin/comments",
pageName:t("adminComment")
    },
    {
logo:"../../../src/assets/pngicons/gear.png",
link:"/admin/settingsPage",
pageName:t("adminSettings")
    },
    {
logo:"../../../src/assets/pngicons/notification.png",
link:"/admin/adminNotification",
pageName:t("notificationAdmin")
    },
    {
logo:"../../../src/assets/pngicons/block-user.png",
link:"/admin/violationUsers",
pageName:t("blockUser")
    },
    {
logo:"../../../src/assets/pngicons/booking.png",
link:"/admin/bookings",
pageName:t("booking")
    },
 
  ]
  return (

    <aside className={`admin-sidebar ${openClassName}`}>
      <AdminLogo />
      <nav>

        {
          sideBarData.map((item,index)=>(
            
            <NavLink
              key={index}
              to={item.link}
            >
              <img src={item.logo} alt="" />
              {item.pageName}

            </NavLink>

          ))
        }


      </nav>
 <div className="languageBlock">
      <Button onClick={() => changeLanguage("hy")} className='flags'><img src={Armenia} alt="" /></Button>
          <Button onClick={() => changeLanguage("ru")} className='flags'><img src={Russia} alt="" /></Button>
          <Button onClick={() => changeLanguage("en")} className='flags'><img src={USA} alt="" /></Button>
 </div>

    </aside>

  );

};


export default AdminSidebar;