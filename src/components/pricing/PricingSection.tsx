import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import pricing_data from '@/data/pricing-data';

const PricingSection = () => {
    return (
        <section className="pricing-area pt-120 pb-120">
            <div className="container">
                <div className="row justify-content-center">
                    {pricing_data.map((item) => (
                        <div className="col-xl-4 col-md-6 mb-30" key={item.id}>
                            <div className="pricing-wrapper pricing-card h-100">
                                <div className="pricing-card-img">
                                    <Image
                                        src={item.img}
                                        sizes="(min-width: 1200px) 400px, (min-width: 768px) 50vw, 100vw"
                                        style={{ width: "100%", height: "auto" }}
                                        alt={item.title}
                                    />
                                </div>
                                <div className="pricing-price text-center">
                                    <h3 className="pricing-card-title">{item.title}</h3>
                                    <p className="pricing-title">{item.price}</p>
                                </div>
                                <div className="pricing-list-bg">
                                    <div className="pricing-list mb-35">
                                        <ul>
                                            {item.features.map((feature) => (
                                                <li key={feature}><i className="fal fa-check"></i> {feature}</li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="pricing-btn text-center">
                                        <Link href="/contact" className="theme-btn">Pošalji upit</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="services-cta text-center mt-30">
                    <h3 className="mb-25">Niste pronašli svoju djelatnost?</h3>
                    <p>Pošaljite nam osnovne podatke o svom poslovanju i pripremićemo Vam ponudu.</p>
                    <Link href="/upit-za-cijenu" className="theme-btn">Upit za cijenu</Link>
                </div>
            </div>
        </section>
    );
};

export default PricingSection;
