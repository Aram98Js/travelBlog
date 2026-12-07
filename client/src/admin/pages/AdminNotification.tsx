import{ Fragment, useEffect, useState } from "react";
import "./adminNotification.scss";
import { useTranslation } from "react-i18next";
import adminFetch from "../adminFetch";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Button from "../../Components/Button";
interface Notification {
  _id: string;
  user: string;
  sender: {
    _id: string;
    username: string;
    image: string;
  } | null;
  booking?: {
    _id: string;
    category: string;
    status: string;
    totalPrice: number;
    date: string;
    contactName: string;
      endDate: string;
peopleCount: number;
quantity: number
  };
  postType: string;
  message: string;
  isRead: boolean;
  type: string;
  createdAt: string;

}

const AdminNotification = () => {
  const {t} = useTranslation();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate()
  const limit = 10;

  useEffect(() => {
  const getNotifications = async () => {

    try {

      setLoading(true);
      setError("");



      const response = await adminFetch(`${import.meta.env.VITE_API_URL}/admin/notification?page=${currentPage}&limit=${limit}`,navigate);

      

  

    
      if (!response) return
const data = await response.json();
      setNotifications(data.notification || []);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.log(error);
      setError("Something went wrong");
    } finally {

      setLoading(false);

    }

  };




    getNotifications();

  }, [currentPage]);


  if (loading) {
    return (
      <section className="admin-notification">
       <h1>{t("loading")}</h1>
      </section>
    );
  }

  const markAsRed = async(id: string)=>{
  
  
    try {
      const response = await adminFetch(`${import.meta.env.VITE_API_URL}/admin/notification/${id}/read`,navigate,{
    method:"PATCH",
  }) 
  if(!response) return;
  if(response.ok){
    setNotifications((prev)=>
      prev.map((notification)=>
        notification._id === id? { ...notification, isRead: true } : notification
      )
    )
  }
    } catch (error) {
        console.log(error);
    }
  
  }

  return (
    <Fragment>
<Helmet>
   <title>{t("adminTitle.titleAdminNotificationPage")}</title>

  <meta
    name="description"
    content="Manage notification preferences and control how you receive comments, posts, likes, and system notifications."
  />

  <meta
    name="keywords"
    content="notification settings, admin notifications, email notifications, comments, likes, posts"
  />

  <meta
    name="robots"
    content="noindex, nofollow"
  />
</Helmet>
  
    <section className="admin-notification">

      <div className="admin-notification__header">

        <div>

          <h1>{t("notificationAdmin")}</h1>

          <p>
           {t("notificationContentText")}
          </p>

        </div>

      </div>


      {error && (
        <p className="admin-notification__error">
          {error}
        </p>
      )}


      {!error && notifications.length === 0 && (

        <div className="admin-notification__empty">

          <h3>{t("notificationEmptyHeader")}</h3>
          <h3></h3>

          <p>
           {t("notificationEmptyParagraph")}
          </p>

        </div>

      )}


      <div className="admin-notification__list">

        {notifications.map((notification) => (

          <div
            key={notification._id}
          className={`admin-notification__item
  ${!notification.isRead ? "admin-notification__item--unread" : ""}
  ${notification.type === "booking_created" ? "admin-notification__item--booking" : ""}
  ${notification.type === "booking_cancelled" ? "admin-notification__item--cancelled" : ""}
`}
          >

            <div className="admin-notification__icon">
              🔔
            </div>


            <div className="admin-notification__content">
               <h3>{notification?.sender?.username || "Unknown User"}</h3>
              <p className="admin-notification__message">

                {notification.message}
              </p>
{["booking_created", "booking_cancelled"].includes(notification.type) &&
  notification.booking && (
<div className="admin-notification__booking">
  <p>Category: {notification.booking.category}</p>
  <p>Status: {notification.booking.status}</p>
  <p>Contact: {notification.booking.contactName}</p>
  <p>Total Price: {notification.booking.totalPrice}</p>

  <p>
    Date: {new Date(notification.booking.date).toLocaleDateString()}
  </p>

  <p>
    End date: {new Date(notification.booking.endDate).toLocaleDateString()}
  </p>

  <p>People: {notification.booking.peopleCount}</p>
  <p>Quantity: {notification.booking.quantity}</p>
</div>
)}
              <span className="admin-notification__date">
                {new Date(
                  notification.createdAt
                ).toLocaleString()}
              </span>

            </div>
{!notification.isRead && (
  <div className="admin-notification__actions">
    <span className="admin-notification__badge">
      New
    </span>

    <Button className="MarkBtn"
      type="button"
      onClick={() => markAsRed(notification._id)}
    >
      Mark as Read
    </Button>
  </div>
)}

          </div>

        ))}

      </div>


      {totalPages > 1 && (

        <div className="admin-notification__pagination">

          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage((prev) => prev - 1)
            }
          >
            Previous
          </button>


          {Array.from(
            { length: totalPages },
            (_, index) => index + 1
          ).map((page) => (

            <button
              type="button"
              key={page}
              className={
                currentPage === page
                  ? "active"
                  : ""
              }
              onClick={() =>
                setCurrentPage(page)
              }
            >
              {page}
            </button>

          ))}


          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage((prev) => prev + 1)
            }
          >
            Next
          </button>

        </div>

      )}

    </section>
      </Fragment>
  );
};

export default AdminNotification;