import{ useEffect, useState } from 'react'
import './ProfileDropdown.scss'
import Armenia from '../assets/changeLangFlag/Flag_of_Armenia_Flat_Round_Corner-64x64.png'
import Russia from '../assets/changeLangFlag/Flag_of_Russia_Flat_Round_Corner-64x64.png'
import USA from '../assets/changeLangFlag/Flag_of_United_States_Flat_Round_Corner-64x64.png'
import { Link} from 'react-router-dom'
import { useTranslation } from "react-i18next";
import Man from '../assets/pngicons/man (1).png'
import {
  UserRound,
  ChevronRight,
  Settings,
  Bell,
  LogOut,
  Globe,

  ChevronLeft,
  Save,
  CalendarCheck
} from 'lucide-react'
import Button from '../Components/Button'
import { useNavigate } from 'react-router-dom'
import CurrencySelector from '../Components/CurrencySelector/CurrencySelector'
interface ProfileData {
  darkTheme: boolean
  changeTheme: () => void
  changeLangFunc: (lang: string) => void
  logOutFunc: () => void,

  user_data: {
    _id:string
    username: string,
    email: string,
    image?:string
  }
}




const ProfileDropdown = ({user_data, logOutFunc, changeLangFunc, darkTheme, changeTheme }: ProfileData) => {

  
  const navigate = useNavigate()
  const [toggle, setToggle] = useState<boolean>(false)




  const [notifyData, setNotifyData] = useState<number>(0);
  const [saveNumber, setSaveNumber] = useState<number>(0);

  const { t } = useTranslation()

  const handleToggle = () => {
    setToggle(prev => !prev)
  }



 



  const handleChangeTheme = changeTheme;

  const moveToNotificationPage = (url: string) => {
    navigate(url)
  }


  useEffect(() => {
    const getData = async () => {
      const token = localStorage.getItem("accessToken")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/notification/counter`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await response.json();
      setNotifyData(data.notificationCounter)
    }
    getData();
  }, [])

  
  useEffect(() => {
    const getData = async () => {
      const token = localStorage.getItem("accessToken")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/save_post/counter`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await response.json();
      setSaveNumber(data.saveCounter)

    }
    getData()
  }, [])

 
return (
  <div className={`profile-dropdown ${toggle ? "active" : ""}`}>

    <Button onClick={handleToggle} className="toggleBtn">
      {toggle ? <ChevronRight /> : <ChevronLeft />}
    </Button>

    {/* Profile Header */}
    <div className="profile-header">
      <div className="profile-avatar-wrapper">
        <img
          src={user_data.image ?? Man}
          alt="user"
          className="avatar"
        />
        <span className="profile-online-indicator"></span>
      </div>

      <div className="user-info">
        <h3>{user_data.username}</h3>
        <span>{user_data.email}</span>
      </div>
    </div>

    <div className="profile-menu">

      {/* Navigation */}
      <div className="menu-section">
        <p className="section-title">{t("menu")}</p>

        <div className="menu-item active">
          <UserRound />
          <Link
            className="ProfileLink"
            to={`/profile/${user_data._id}`}
          >
            <span>{t("profileText")}</span>
          </Link>
        </div>

        <div className="menu-item">
          <Settings />
          <Link className="settingLink" to="/settings">
            {t("settingText")}
          </Link>
        </div>

        <div className="menu-item">
          <CalendarCheck />
          <Link className="BookingLink" to="/my_bookings">
            {t("myBooking.bookingHeadingTwo")}
          </Link>
        </div>

        <div className="menu-item savingActions">
          <div className="linkAndIcon">
            <Save />
            <Link className="saveLink" to="/saved">
              {t("save_posts")}
            </Link>
          </div>

          <span className="menu-counter">{saveNumber}</span>
        </div>

        <div className="menu-item notification">
          <Bell />

          <Button
            onClick={() => moveToNotificationPage("notification")}
            className="notificationBtn"
          >
            {t("notificationText")}
          </Button>

          <span className="menu-counter">{notifyData}</span>
        </div>
      </div>

      {/* Preferences */}
      <div className="preferences-section">

        <p className="section-title">{t("preferences")}</p>

        <div className="preference-item light_dark_theme">
          <div className="preference-label">
            <span className="preference-icon">
              <Settings />
            </span>
            <span>{darkTheme ? t("themeText.light") : t("themeText.dark")}</span>
          </div>

          <Button
            className={`themeBtn ${darkTheme ? "dark" : "light"}`}
            onClick={handleChangeTheme}
          >
            {darkTheme ? t("themeText.light") : t("themeText.dark")}
          </Button>
        </div>

        <div className="preference-item Language">
          <div className="preference-label">
            <span className="preference-icon">
              <Globe />
            </span>
            <span>{t("languageText")}</span>
          </div>

          <div className="language-flags">
            <Button onClick={() => changeLangFunc("hy")} className="flags">
              <img src={Armenia} alt="Armenian" />
            </Button>

            <Button onClick={() => changeLangFunc("ru")} className="flags">
              <img src={Russia} alt="Russian" />
            </Button>

            <Button onClick={() => changeLangFunc("en")} className="flags">
              <img src={USA} alt="English" />
            </Button>
          </div>
        </div>

        <div className="currency-preference">
          <CurrencySelector />
        </div>

      </div>

      {/* Logout */}
      <div onClick={logOutFunc} className="logout">
        <LogOut />
        <span>{t("logoutText")}</span>
      </div>

    </div>
  </div>
)

}

export default ProfileDropdown