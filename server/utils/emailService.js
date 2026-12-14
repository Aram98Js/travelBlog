
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const emailTranslations = {
    en: {
        confirmed: "Your booking has been successfully confirmed.",
        rejected: "Unfortunately, your booking has been rejected. We apologize for the inconvenience. You can try booking again."
    },
    ru: {
        confirmed: "Ваше бронирование успешно подтверждено.",
        rejected: "К сожалению, ваше бронирование было отклонено. Приносим извинения за неудобства. Вы можете попробовать забронировать снова."
    },
    hy: {
        confirmed: "Ձեր ամրագրումը հաջողությամբ հաստատվել է։",
        rejected: "Ցավոք, ձեր ամրագրումը մերժվել է։ Հայցում ենք ձեր ներողամտությունը պատճառված անհարմարության համար։ Կարող եք կրկին կատարել ամրագրում։"
    }
};

const getLanguage = (booking) => {
    return emailTranslations[booking.language]
        ? booking.language
        : "ru";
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
    sendBookingConfirmedEmail,
    sendBookingRejectedEmail
};
