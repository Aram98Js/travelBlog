import React, { useState } from "react";
import type { GuideCardProps } from "./GuideCards";
import { createPortal } from "react-dom";
import "./bookingModal.scss";
import { useTranslation } from "react-i18next";
import Button from "./Button";

interface BookingModalProps {
  selectedCard: GuideCardProps | null;
  isOpen: boolean;
  onClose: () => void;
}

interface BookingForm {
 contactName: string,
 phoneNumber: string,
 address: string,   
 quantity: number;
  peopleCount: number;
  date: string;
  endDate: string;
}

const BookingModal = ({selectedCard,isOpen,onClose}: BookingModalProps) => {
  const { i18n } = useTranslation();
  const [isCreating, setIsCreating] = useState<boolean>(false);
const [isCreated, setIsCreated] = useState<boolean>(false);
    const [bookingFormData,setBookingFormData] = useState<BookingForm>({
        contactName:"",
        phoneNumber:"",
        address:"",
        quantity: 1,
        peopleCount: 1,
        date:  "",
        endDate: ""
 
    })

    const handleChange  = (evt: React.ChangeEvent<HTMLInputElement>)=>{
      const { name, value } = evt.target;

setBookingFormData(prev => ({
  ...prev,
  [name]: ["quantity", "peopleCount"].includes(name)
    ? Number(value)
    : value
}));
    }
  if (!isOpen || !selectedCard) return null;



const makeBooking = async (evt: React.FormEvent<HTMLFormElement>) => {
    evt.preventDefault();

    if (isCreating || isCreated) return;

    setIsCreating(true);

    try {
        const accessToken = localStorage.getItem("accessToken");

        if (!accessToken) {
            console.log("User is not authenticated");
            return;
        }

        const category = selectedCard.category.toLowerCase();

        const postModel = {
            food: "Food",
            travel: "Travel",
            relax: "Relax"
        }[category];

        if (!postModel) {
            console.log("Invalid booking category");
            return;
        }

        const response = await fetch(
            `${import.meta.env.VITE_API_URL}/booking`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${accessToken}`
                },
                body: JSON.stringify({
                    category,
                    post: selectedCard.id,
                    postModel,
                    contactName: bookingFormData.contactName,
                    phoneNumber: bookingFormData.phoneNumber,
                    address: bookingFormData.address,
                    quantity: bookingFormData.quantity,
                    peopleCount: bookingFormData.peopleCount,
                    date: bookingFormData.date,
                    endDate: bookingFormData.endDate,
                    language: i18n.language.split("-")[0]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.log("Booking error:", data);
            return;
        }

        console.log("Booking created successfully:", data);

        setIsCreated(true);

        setBookingFormData({
            contactName: "",
            address: "",
            endDate: "",
            date: "",
            peopleCount: 1,
            phoneNumber: "",
            quantity: 1
        });

        setTimeout(() => {
            setIsCreated(false);
            onClose();
        }, 800);

    } catch (error) {
        console.log(error);
    } finally {
        setIsCreating(false);
    }
};

  return createPortal(
    <div className="overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose}>✕</button>

        <h2>{selectedCard.title}</h2>

        <p>{selectedCard.description}</p>

        <p>Price: ${selectedCard.price}</p>

<form className="booking-form" onSubmit={makeBooking}>
  <div className="form-group">
    <label>Contact Name</label>
    <input
      className="form-control"
      type="text"
      name="contactName"
      value={bookingFormData.contactName}
      onChange={handleChange}
      placeholder="Enter your name"
    />
  </div>

  <div className="form-group">
    <label>Phone Number</label>
    <input
      className="form-control"
      type="tel"
      name="phoneNumber"
      value={bookingFormData.phoneNumber}
      onChange={handleChange}
      placeholder="Enter your phone number"
    />
  </div>

  <div className="form-group">
    <label>Address</label>
    <input
      className="form-control"
      type="text"
      name="address"
      value={bookingFormData.address}
      onChange={handleChange}
      placeholder="Enter your address"
    />
  </div>

  {selectedCard.category.toLowerCase() === "food" && (
    <>
    
    <div className="form-group">
      <label>Quantity</label>
      <input
        className="form-control"
        type="number"
        name="quantity"
        value={bookingFormData.quantity}
        onChange={handleChange}
        min="1"
      />
    </div>
    <div className="form-group">
      <label>Delivery Date</label>
      <input
        className="form-control"
        type="date"
        name="date"
        value={bookingFormData.date}
        onChange={handleChange}
        min={new Date().toISOString().split("T")[0]}
      />
    </div>
    </>
  )}

  {selectedCard.category.toLowerCase() === "travel" && (
    <>
      <div className="form-group">
        <label>People Count</label>
        <input
          className="form-control"
          type="number"
          name="peopleCount"
          value={bookingFormData.peopleCount}
          onChange={handleChange}
          min="1"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Start Date</label>
          <input
            className="form-control"
            type="date"
            name="date"
            value={bookingFormData.date}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>End Date</label>
          <input
            className="form-control"
            type="date"
            name="endDate"
            value={bookingFormData.endDate}
            onChange={handleChange}
            min={bookingFormData.date || undefined}
          />
        </div>
      </div>
    </>
  )}

  {selectedCard.category.toLowerCase() === "relax" && (
    <>
      <div className="form-group">
        <label>Quantity</label>
        <input
          className="form-control"
          type="number"
          name="quantity"
          value={bookingFormData.quantity}
          onChange={handleChange}
          min="1"
        />
      </div>

      <div className="form-group">
        <label>Date</label>
        <input
          className="form-control"
          type="date"
          name="date"
          value={bookingFormData.date}
          onChange={handleChange}
        />
      </div>
    </>
  )}

 <div className="booking-actions">
  <button
    type="button"
    className="cancel-btn"
    onClick={onClose}
  >
    Cancel
  </button>

  <Button

    type="submit"
    className="booking-submit"
    disabled={isCreating || isCreated}
  >
     {isCreating
        ? "Creating..."
        : isCreated
        ? "Created ✓"
        : "Continue"}
  </Button>
</div>
</form>

      </div>
    </div>,
     document.body
  );

};

export default BookingModal;