
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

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

const sendBookingConfirmedEmail = async (booking, user) => {

    const language = emailTranslations[booking.language]
        ? booking.language
        : "ru";

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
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
};

const sendBookingRejectedEmail = async (booking, user) => {

    const language = emailTranslations[booking.language]
        ? booking.language
        : "ru";

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: "Your booking has been rejected",
        html: `
            <h2>Hello, ${user.username}!</h2>
            <p>${emailTranslations[language].rejected}</p>
            <p><strong>Booking:</strong> ${booking.post.title}</p>
            <p>Putevye Zametki</p>
        `
    });
};

export {
    sendBookingConfirmedEmail,
    sendBookingRejectedEmail
};
