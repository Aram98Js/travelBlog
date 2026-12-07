import { useEffect, useState } from 'react'
import Header from '../Ui/Header'
import { Outlet } from 'react-router-dom'
import Footer from '../Ui/Footer'
import HamburgerButton from '../Ui/HamburgerButton'
import MobileMenu from '../Ui/MobileMenu'
import { useTranslation } from 'react-i18next'
import ProfileDropdown from '../Ui/ProfileDropdown'
import GuestDropdown from '../Ui/GuestDropdown'
import { useNavigate } from 'react-router-dom'
import ChatBot from '../Ui/ChatBot'
import ClientInitialLoader from '../Components/ClientInitialLoader'
import { useAutoLogout } from '../hooks/useAutoLogout'





type DataUser = {
  _id: string
  username: string;
  email: string
  image?:string
}






const MainLayout = () => {

const getStoredUser = (): DataUser | null => {
  const token = localStorage.getItem("accessToken");
  const user = localStorage.getItem("user");

  if (!token || !user) {
    return null;
  }

  try {
    return JSON.parse(user) as DataUser;
  } catch {
    return null;
  }
};



  const { i18n } = useTranslation();
  const [darkTheme, setDarkTheme] = useState<boolean>(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : (new Date().getHours() < 6 || new Date().getHours() >= 18);
  });
  useEffect(() => {
    document.body.classList.toggle("dark", darkTheme);
    document.body.classList.toggle("light", !darkTheme);
    localStorage.setItem("theme", darkTheme ? "dark" : "light");
  }, [darkTheme]);
  const changeTheme = () => setDarkTheme(previous => !previous);

  const [hamburgerToggle,setHamburgerToggle] = useState<boolean>(false)
const [chatBlocked,setChatBlocked] = useState<boolean>(false);

const [userdata, setUserData] = useState<DataUser | null>(
  getStoredUser
);

const navigate = useNavigate()
const changeLang = (lang:string)=>{
  i18n.changeLanguage(lang);
  localStorage.setItem("lang",lang);
};




useEffect(() => {
  const updateUser = () => {
    setUserData(getStoredUser());
  };

  window.addEventListener("userLogin", updateUser);
  window.addEventListener("userLogout", updateUser);

  return () => {
    window.removeEventListener("userLogin", updateUser);
    window.removeEventListener("userLogout", updateUser);
  };
}, []);



useEffect(() => {
  let controller: AbortController | null = null;

  const getViolationData = async () => {
    controller?.abort();

    const currentController = new AbortController();
    controller = currentController;

    const token = localStorage.getItem("accessToken");

    if (!token) {
      setChatBlocked(false);
      return;
    }

    try {
      const response = await fetch(
       `${import.meta.env.VITE_API_URL}/violationStatus`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          },
          signal: currentController.signal
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch violation status");
      }

      const data = await response.json();

      if (!currentController.signal.aborted) {
        setChatBlocked(data.blocked === true);
      }
    } catch (error) {
      if (!currentController.signal.aborted) {
        console.error("VIOLATION STATUS ERROR:", error);
      }
    }
  };

  getViolationData();

  window.addEventListener("userLogin", getViolationData);
  window.addEventListener("userLogout", getViolationData);

  return () => {
    controller?.abort();

    window.removeEventListener("userLogin", getViolationData);
    window.removeEventListener("userLogout", getViolationData);
  };
}, []);




const logOut = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("lastActivity");
  localStorage.removeItem("user");

  setUserData(null);
  setChatBlocked(false);
  setHamburgerToggle(false);

  window.dispatchEvent(new Event("userLogout"));

  navigate("/login", { replace: true });
};

  const login = ()=>{
    navigate("/login")
  }


  const handleToggle = ()=>{
    setHamburgerToggle(prev => !prev)
  }

  useAutoLogout()
  return (
  <>
<ClientInitialLoader>
<ChatBot chatBlocked={chatBlocked}  onBlocked={() => setChatBlocked(true)}/>
  {userdata?(

 <>
<ProfileDropdown   user_data={userdata} logOutFunc = {logOut} changeLangFunc = {changeLang} darkTheme={darkTheme} changeTheme={changeTheme}/>
</>
):(
  <>
       <GuestDropdown  logInFunc = {login} changeLangFunc = {changeLang} darkTheme={darkTheme} changeTheme={changeTheme}/>
  </>

)}
  <HamburgerButton toggleFunc={handleToggle} hamburgerToggle ={hamburgerToggle}/>
  <MobileMenu hamburgerToggle ={hamburgerToggle} />
     <Header />

      <Outlet />

      <Footer />
      </ClientInitialLoader>
  </>
  )
}

export default MainLayout