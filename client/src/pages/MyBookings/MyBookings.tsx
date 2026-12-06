
import "./myBookings.scss";
import {
  CalendarDays,
  MapPin,
  Users,
  Phone,
  Wallet,
  XCircle,
  Clock,
  CheckCircle2,
  XOctagon,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import useCurrency from "../../hooks/useCurrency";
import formatPrice from "../../utils/formatPrice";
import { Helmet } from "react-helmet-async";
interface Booking {
  _id: string;
  category: "travel" | "food" | "relax";
  date: string;
  endDate?: string;
  contactName: string;
  phoneNumber: string;
  address: string;
  quantity: number;
  peopleCount: number;
  totalPrice: number;
  status: "Pending" | "Confirmed" | "Rejected" | "Cancelled" | "Completed";
  post: {
    title?: string;
    image?: string;
    price?: number;
  } | null;
}

interface MyBookingsProps {
  bookings: Booking[];
  onCancel: (id: string) => void;
}

interface FilterTypes{
  value: string,
  label: string,
}

const MyBookings = ({ bookings, onCancel }: MyBookingsProps) => {
  const [filter, setFilter] = useState("All");
  const { currency, rates } = useCurrency();
const {t} = useTranslation()
  const filteredBookings =
    filter === "All"
      ? bookings
      : bookings.filter((booking) => booking.status === filter);

  const getStatusIcon = (status: Booking["status"]) => {
    switch (status) {
      case "Pending":
        return <Clock size={16} />;
      case "Confirmed":
        return <CheckCircle2 size={16} />;
      case "Rejected":
        return <XOctagon size={16} />;
      case "Cancelled":
        return <XCircle size={16} />;
      case "Completed":
        return <CheckCircle2 size={16} />;
      default:
        return <Clock size={16} />;
    }
  };
const filters:FilterTypes[] = [
  { value: "All", label: t("myBooking.all") },
  { value: "Pending", label: t("myBooking.pending") },
  { value: "Confirmed", label: t("myBooking.confirmed") },
  { value: "Rejected", label: t("myBooking.rejected") },
  { value: "Cancelled", label: t("myBooking.cancelled") },
  { value: "Completed", label: t("myBooking.completed") },
];
  return (
    <>
          <Helmet>
        <title>{t("pagesTitle.bookingPage")}</title>

        <meta
          name="description"
          content="Manage your travel, food, and relaxation bookings in one place. View booking details, check reservation status, and manage your upcoming experiences."
        />

        <meta
          name="keywords"
          content="my bookings, travel reservations, food bookings, relaxation bookings, Putevye Zametki"
        />

        <meta name="robots" content="noindex, nofollow" />

        <meta
          property="og:title"
          content="My Bookings | Putevye Zametki"
        />

        <meta
          property="og:description"
          content="View and manage your bookings with Putevye Zametki."
        />

        <meta property="og:type" content="website" />
      </Helmet>

    
    <section className="myBookings">
      <div className="bookingHeader">
        <div>
          <span className="bookingEyebrow">{t("myBooking.bookingHeadingOne")}</span>
          <h1>{t("myBooking.bookingHeadingTwo")}</h1>
          <p>{t("myBooking.bookingParagraph")}</p>
        </div>

        <div className="bookingTotal">
          <span>{t("myBooking.bookingTotal")}</span>
          <strong>{bookings.length}</strong>
        </div>
      </div>

      <div className="bookingFilters">
  {filters.map((item) => (
    <button
      key={item.value}
      className={filter === item.value ? "active" : ""}
      onClick={() => setFilter(item.value)}
    >
      {item.label}

      {item.value === "All" && (
        <span className="filterCount">{bookings.length}</span>
      )}
    </button>
  ))}
</div>

      <div className="bookingCards">
        {filteredBookings.length > 0 ? (
          filteredBookings.map((booking) => (
            <article className="bookingCard" key={booking._id}>
              <div className="bookingCardImage">
                <img
                  src={
                    booking.post?.image ||
                    "https://images.unsplash.com/photo-1488646953014-85cb44e25828"
                  }
                  alt={booking.post?.title || "Booking"}
                />

                <span className={`bookingCategoryBadge ${booking.category}`}>
                  {booking.category}
                </span>
              </div>

              <div className="bookingCardContent">
                <div className="bookingCardTop">
                  <div className="bookingTitle">
                    <h2>{booking.post?.title || "Booking reservation"}</h2>
                    <span className="bookingId">
                      ID: {booking._id.slice(-8).toUpperCase()}
                    </span>
                  </div>

                  <div className={`bookingStatus ${booking.status.toLowerCase()}`}>
                    {getStatusIcon(booking.status)}
                    <span>{t(`myBooking.${booking.status.toLowerCase()}`)}</span>
                  </div>
                </div>

                <div className="bookingInfoGrid">
                  <div className="bookingInfo">
                    <CalendarDays size={18} />
                    <div>
                      <span>{t("myBooking.bookingDate")}</span>
                      <strong>
                        {new Date(booking.date).toLocaleDateString()}
                      </strong>
                    </div>
                  </div>

                  <div className="bookingInfo">
                    <Users size={18} />
                    <div>
                      <span>{t("myBooking.bookingPeople")}</span>
                      <strong>{booking.peopleCount}</strong>
                    </div>
                  </div>

                  <div className="bookingInfo">
                    <Phone size={18} />
                    <div>
                      <span>{t("myBooking.bookingPhone")}</span>
                      <strong>{booking.phoneNumber}</strong>
                    </div>
                  </div>

                  <div className="bookingInfo">
                    <MapPin size={18} />
                    <div>
                      <span>{t("myBooking.bookingAddress")}</span>
                      <strong>{booking.address}</strong>
                    </div>
                  </div>
                </div>

                <div className="bookingCardFooter">
                  <div className="bookingPrice">
                    <Wallet size={18} />
                    <div>
                      <span>{t("myBooking.bookingTotalPrice")}</span>
                      <strong>{formatPrice(booking.totalPrice, currency, rates)}</strong>
                    </div>
                  </div>

                  {(booking.status === "Pending" ||
                    booking.status === "Confirmed") && (
                    <button
                      className="cancelBookingBtn"
                      onClick={() => onCancel(booking._id)}
                    >
                      <XCircle size={17} />
                     {t("myBooking.cancelBooking")}
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="emptyBookings">
            <CalendarDays size={48} />
            <h2>No bookings found</h2>
            <p>You don't have any bookings in this category yet.</p>
          </div>
        )}
      </div>
    </section>
    </>
  );
};

export default MyBookings;
