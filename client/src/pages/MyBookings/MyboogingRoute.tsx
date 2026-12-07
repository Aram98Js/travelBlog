import { useEffect, useState } from "react";
import MyBookings from "./MyBookings";
export interface Booking {
  _id: string;
  status: "Pending" | "Confirmed" | "Rejected" | "Cancelled" | "Completed";
  category: "food" | "travel" | "relax";
  date: string;
  endDate?: string;
  quantity: number;
  peopleCount: number;
  totalPrice: number;
  phoneNumber: string,
  address: string,
  contactName: string,
  post: {
    title?: string;
    image?: string;
    location?: {
      city?: string;
      country?: string;
    };
  } | null;
}
const MyBookingsRoute = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);

  const handleCancel = async (id: string) => {
    try {
      const accessToken = localStorage.getItem("accessToken");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/booking/${id}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Cancellation failed");
      }

      setBookings(prev =>
        prev.map(booking =>
          booking._id === id
            ? { ...booking, status: "Cancelled" }
            : booking
        )
      );

    } catch (error) {
      console.log(error);
    }
  };
  useEffect(()=>{
   const getBookings = async()=>{
    const token = localStorage.getItem("accessToken");

    const response = await fetch(`${import.meta.env.VITE_API_URL}/booking`,{
      method:"GET",
      headers: {
        "Content-Type":"application/json",
        Authorization: `Bearer ${token}`
      }
    })
    const data = await response.json();
    setBookings(data.bookings);
    console.log(data);
    
   }

   getBookings()
  },[])
  return (
    <MyBookings
      bookings={bookings}
      onCancel={handleCancel}
    />
  );
};

export default MyBookingsRoute;