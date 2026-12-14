
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const emailTranslations = {
    en: {
        received: {
            subject: "Your booking request has been received",
            message: "Your booking request has been successfully submitted. We will notify you by email once it has been confirmed or rejected.",
            thanks: "Thank you for choosing Putevye Zametki!",
            regards: "Best regards, Putevye Zametki Team"
        },
        confirmed: "Your booking has been successfully confirmed.",
        rejected: "Unfortunately, your booking has been rejected. We apologize for the inconvenience. You can try booking again."
    },
    ru: {
        received: {
            subject: "Ваш запрос на бронирование получен",
            message: "Ваш запрос на бронирование успешно отправлен. Мы сообщим вам по электронной почте после его подтверждения или отклонения.",
            thanks: "Спасибо, что выбрали Putevye Zametki!",
            regards: "С уважением, команда Putevye Zametki"
        },
        confirmed: "Ваше бронирование успешно подтверждено.",
        rejected: "К сожалению, ваше бронирование было отклонено. Приносим извинения за неудобства. Вы можете попробовать забронировать снова."
    },
    hy: {
        received: {
            subject: "Ձեր ամրագրման հարցումն ընդունվել է",
            message: "Ձեր ամրագրման հարցումը հաջողությամբ ուղարկվել է։ Հաստատման կամ մերժման դեպքում մենք անպայման կտեղեկացնենք Ձեզ էլեկտրոնային փոստով։",
            thanks: "Շնորհակալություն Putevye Zametki-ն ընտրելու համար։",
            regards: "Հարգանքներով՝ Putevye Zametki թիմ"
        },
        confirmed: "Ձեր ամրագրումը հաջողությամբ հաստատվել է։",
        rejected: "Ցավոք, ձեր ամրագրումը մերժվել է։ Հայցում ենք ձեր ներողամտությունը պատճառված անհարմարության համար։ Կարող եք կրկին կատարել ամրագրում։"
    }
};

const getLanguage = (booking) => {
    return emailTranslations[booking.language]
        ? booking.language
        : "ru";
};

// Booking request received
const sendBookingReceivedEmail = async (booking, user) => {
    const language = getLanguage(booking);
    const translation = emailTranslations[language].received;

    const { data, error } = await resend.emails.send({
        from: "Putevye Zametki <onboarding@resend.dev>",
        to: user.email,
        subject: translation.subject,
        html: `
            <h2>Hello, ${user.username}!</h2>
            <p>${translation.message}</p>
            <p>${translation.thanks}</p>
            <p>${translation.regards}</p>
        `
    });

    if (error) {
        throw new Error(error.message);
    }

    return data;
};

const sendBookingConfirmedEmail = async (booking, user) => {
    const language = getLanguage(booking);

    const { data, error } = await resend.emails.send({
        from: "Putevye Zametki <onboarding@resend.dev>",
        to: user.email,
        subject: "Your booking has been confirmed!",
        html: `
            <h2>Hello, ${user.username}!</h2>
            <p>${emailTranslations[language].confirmed}</p>
            <p><strong>Booking:</strong> ${booking.post.title}</p>
            <p><strong>Date:</strong> ${booking.date}</p>
            <p><strong>Total price:</strong> ${booking.totalPrice}</p>
            <p>Thank you for choosing Putevye Zametki!</p>
        `
    });

    if (error) {
        throw new Error(error.message);
    }

    return data;
};

const sendBookingRejectedEmail = async (booking, user) => {
    const language = getLanguage(booking);

    const { data, error } = await resend.emails.send({
        from: "Putevye Zametki <onboarding@resend.dev>",
        to: user.email,
        subject: "Your booking has been rejected",
        html: `
            <h2>Hello, ${user.username}!</h2>
            <p>${emailTranslations[language].rejected}</p>
            <p><strong>Booking:</strong> ${booking.post.title}</p>
            <p>Putevye Zametki</p>
        `
    });

    if (error) {
        throw new Error(error.message);
    }

    return data;
};

export {
    sendBookingReceivedEmail,
    sendBookingConfirmedEmail,
    sendBookingRejectedEmail
};
