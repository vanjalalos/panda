"use client"
import Link from "next/link";
import React from "react";
import ContactForm from "./ContactForm";

const ContactSection = () => {
  return (
    <section className="contact-area pt-120 pb-80 fix">
      <div className="container">
        <div className="row">
          <div className="col-xxl-5 col-xl-6 col-lg-6">
            <div className="section-title-wrapper mb-15">
              <h5 className="section-subtitle mb-20">kontaktirajte nas</h5>
              <h2 className="section-title">Tu smo za savjet i pomoć</h2>
            </div>
            <div className="contact-info mr-50 mr-xs-0  mr-md-0">
              <div className="single-contact-info d-flex align-items-center">
                <div className="contact-info-icon">
                  <Link href="#">
                    <i className="fas fa-phone-alt"></i>
                  </Link>
                </div>
                <div className="contact-info-text mt-10">
                  <span>pozovite nas</span>
                  <h5>
                    <Link href="tel:+38765314131">+ 387 65 314 131</Link>
                  </h5>
                </div>
              </div>
              <div className="single-contact-info d-flex align-items-center">
                <div className="contact-info-icon">
                  <Link href="#">
                    <i className="fal fa-envelope"></i>
                  </Link>
                </div>
                <div className="contact-info-text mt-10">
                  <span>pošaljite e-mail</span>
                  <h5>
                    <Link href="mailto:office@panda.ba">office@panda.ba</Link>{" "}
                  </h5>
                </div>
              </div>
              <div className="single-contact-info d-flex align-items-center">
                <div className="contact-info-icon">
                  <Link href="#">
                    <i className="fal fa-map-marker-alt"></i>
                  </Link>
                </div>
                <div className="contact-info-text mt-10">
                  <span>posjetite nas</span>
                  <h5>
                                                <Link href="#">Bulevar vojvode Stepe Stepanovića 59, 78000 Banja Luka, Bosna i Hercegovina</Link>
                  </h5>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-7 col-xl-6 col-lg-6">
            <div className="contact-form">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
