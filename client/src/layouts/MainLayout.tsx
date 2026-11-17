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





type DataUser = {
  _id: string
  username: string;
  email: string
  image?:string
}






const MainLayout = () => {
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

 const [userdata,setUserData] = useState<DataUser |null>(()=>{
const user = localStorage.getItem("user");

return user ? JSON.parse(user) : null;
  });

const navigate = useNavigate()
const changeLang = (lang:string)=>{
  i18n.changeLanguage(lang);
  localStorage.setItem("lang",lang);
};




  useEffect(()=>{
const updateUser = ()=>{
const user = localStorage.getItem("user");
setUserData(
    user ? JSON.parse(user) : null
);
};


window.addEventListener("userLogin",updateUser);
window.addEventListener("userLogout", updateUser);
console.log("HEADER USER:", userdata);
console.log("HEADER IMAGE:", userdata?.image);

return ()=>{
window.removeEventListener("userLogin",updateUser);
window.removeEventListener("userLogout",updateUser);
}

},[]);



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
        "http://localhost:3000/violationStatus",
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