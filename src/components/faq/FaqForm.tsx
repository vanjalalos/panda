import React from 'react';
import ContactForm from '../contact/ContactForm';

const FaqForm = () => {
    return (
        <section className="faq-form pt-110 pb-100">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="faq-form-title-wrapper text-center">
                            <h3 className="faq-form-title">Još uvijek imate pitanja? Pitajte direktno!</h3>
                        </div>
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="contact-form">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FaqForm;