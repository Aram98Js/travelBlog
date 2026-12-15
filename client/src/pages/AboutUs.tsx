
import './AboutUs.scss';

import { useTranslation } from 'react-i18next';
import {
    Globe,
    UtensilsCrossed,
    Trees,
    ShieldCheck,
    Users,
    HeartHandshake,
    BadgeCheck
} from 'lucide-react';

import aboutUs from '/aboutUs.jpg';
import { Helmet } from 'react-helmet-async';

const AboutUs = () => {
    const { t } = useTranslation();

    return (
        <>
            <Helmet>
                <title>About Us | Putevye Zametki</title>
                <meta
                    name="description"
                    content="Learn more about Putevye Zametki, our travel, food and relaxation experiences."
                />
            </Helmet>

            <section className="about">
                <div
                    className="about-hero"
                    data-aos="fade-up"
                    data-aos-duration="1000"
                >
                    <img
                        src={aboutUs}
                        alt="Putevye Zametki travel experience"
                    />

                    <div className="overlay">
                        <h1>{t('aboutUs')}</h1>
                        <p>{t('MottoText')}</p>
                    </div>
                </div>

                <div className="container">

                    {/* About content */}
                    <div
                        className="about-content"
                        data-aos="fade-up"
                        data-aos-duration="1000"
                    >
                        <h2>{t('aboutUsObj.header')}</h2>

                        <p>{t('aboutUsObj.paragraphOne')}</p>
                        <p>{t('aboutUsObj.paragraphTwo')}</p>
                        <p>{t('aboutUsObj.paragraphThree')}</p>
                        <p>{t('aboutUsObj.paragraphFour')}</p>
                        <p>{t('aboutUsObj.paragraphFive')}</p>
                        <p>{t('aboutUsObj.paragraphSix')}</p>

                        <div className="about-signature">
                            <h3>{t('SignaturePart.SignatureHeader')}</h3>
                            <p>{t('SignaturePart.SignatureParagraph')}</p>
                            <strong>{t('SignaturePart.lastText')}</strong>
                        </div>
                    </div>

                    {/* Services */}
                    <div className="services">

                        <div
                            className="card"
                            data-aos="fade-up"
                            data-aos-duration="1000"
                        >
                            <Globe />
                            <h3>{t('travel')}</h3>
                            <p>{t('Cards.card_one')}</p>
                        </div>

                        <div
                            className="card"
                            data-aos="fade-up"
                            data-aos-duration="2000"
                        >
                            <UtensilsCrossed />
                            <h3>{t('food')}</h3>
                            <p>{t('Cards.card_two')}</p>
                        </div>

                        <div
                            className="card"
                            data-aos="fade-up"
                            data-aos-duration="3000"
                        >
                            <Trees />
                            <h3>{t('relax')}</h3>
                            <p>{t('Cards.card_three')}</p>
                        </div>

                    </div>

                    {/* Why choose us */}
                    <div className="why-us">
                        <h2>{t('Why_choose_us')}</h2>

                        <div className="grid">

                            <div data-aos="fade-left">
                                <ShieldCheck />
                                <span>{t('chooseObject.trust_info')}</span>
                            </div>

                            <div data-aos="fade-left">
                                <Users />
                                <span>{t('chooseObject.trust_info_two')}</span>
                            </div>

                            <div data-aos="fade-right">
                                <HeartHandshake />
                                <span>{t('chooseObject.trust_info_three')}</span>
                            </div>

                            <div data-aos="fade-right">
                                <BadgeCheck />
                                <span>{t('chooseObject.trust_info_four')}</span>
                            </div>

                        </div>
                    </div>

                    {/* Statistics */}
                    <div className="stats">

                        <div data-aos="fade-up" data-aos-duration="1000">
                            <h2>10K+</h2>
                            <p>{t('results.happyVisitors')}</p>
                        </div>

                        <div data-aos="fade-up" data-aos-duration="2000">
                            <h2>350+</h2>
                            <p>{t('results.destinations')}</p>
                        </div>

                        <div data-aos="fade-up" data-aos-duration="3000">
                            <h2>120+</h2>
                            <p>{t('results.restaurants')}</p>
                        </div>

                        <div data-aos="fade-up" data-aos-duration="4000">
                            <h2>98%</h2>
                            <p>{t('results.positiveReviews')}</p>
                        </div>

                    </div>

                    {/* Footer text */}
                    <div
                        className="footer-text"
                        data-aos="fade-right"
                        data-aos-duration="1000"
                    >
                        <h2>{t('thankYou.thankYouHeader')}</h2>
                        <p>{t('thankYou.thankYouParagraph')}</p>

                        <span>
                            {t('thankYou.thankYouTwo')}
                            <br />
                            {t('thankYou.thankYouThree')}
                        </span>
                    </div>

                </div>
            </section>
        </>
    );
};

export default AboutUs;
