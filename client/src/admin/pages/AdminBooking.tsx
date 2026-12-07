
import { useEffect, useState } from "react";
import "./adminBooking.scss";
import adminFetch from "../adminFetch";
import { useNavigate } from "react-router-dom";
import Button from "../../Components/Button";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

interface AdminBooking {
  _id: string;
  category: "food" | "travel" | "relax";
  date: string;
  endDate?: string;
  contactName: string;
  phoneNumber: string;
  address: string;
  quantity: number;
  peopleCount: number;
  totalPrice: number;
  status: string;
  user: {
    username: string;
    email: string;
    image?: string;
  };
  post: {
    title?: string;
    image?: string;
    price?: number;
  } | null;
}

const AdminBookings = () => {
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const {t} = useTranslation()
  const navigate = useNavigate();

  useEffect(() => {
    const getBookings = async () => {
      try {
        const response = await adminFetch(
  `${import.meta.env.VITE_API_URL}/admin/bookings`,
  navigate
);

if (!response) return;

const data = await response.json();

if (!response.ok) {
  throw new Error(data.msg || "Failed to fetch bookings");
}

setBookings(data.adminBooking);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getBookings();
  }, []);


  const handleStatusChange = async (
  id: string,
  status: "Confirmed" | "Rejected"
) => {
  try {
    const response = await adminFetch(
      `${import.meta.env.VITE_API_URL}/admin/booking/${id}/status`,
      navigate,
      {
        method: "PATCH",
        body: JSON.stringify({ status })
      }
    );

    if (!response) return;

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.msg || "Status update failed");
    }

    setBookings(prev =>
      prev.map(booking =>
        booking._id === id
          ? { ...booking, status }
          : booking
      )
    );

  } catch (error) {
    console.log(error);
  }
};

  if (loading) return <h2>Loading bookings...</h2>;

  return (
    <>
    <Helmet>
    <title>
    {t("adminTitle.titleAdminBoooking")}
    </title>
    
    
    <meta
    name="description"
    content="
    Admin Panel Page For Creating Food Post
    "
    />
        </Helmet>
    <div className="adminBookings">
      <h1>Manage Bookings</h1>

      {bookings.map(booking => (
        <div key={booking._id} className="bookingItem">
          <h3>{booking.post?.title || "Booking"}</h3>

          <p>User: {booking.user?.username}</p>
          <p>Email: {booking.user?.email}</p>
          <p>Phone: {booking.phoneNumber}</p>
          <p>Category: {booking.category}</p>
          <p>Date: {new Date(booking.date).toLocaleDateString()}</p>
          <p>Price: ${booking.totalPrice}</p>
          <p>Status: {booking.status}</p>
          {booking.status === "Pending" && (
  <div className="bookingActions">
    <Button
      className="confirmBtn"
      onClick={() =>
        handleStatusChange(booking._id, "Confirmed")
      }
    >
      Confirm
    </Button>

    <Button
      className="rejectBtn"
      onClick={() =>
        handleStatusChange(booking._id, "Rejected")
      }
    >
      Reject
    </Button>
  </div>
)}
        </div>
        
      ))}
    </div>
    </>
  );
};

export default AdminBookings;
