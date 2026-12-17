import React from 'react';
import Link from 'next/link';
import Breadcrumb from '@/components/common/breadcrumb/Breadcrumb';
import guides_data, { Guide } from '@/data/guides-data';

interface GuideMainProps {
  guide: Guide;
}

// **tekst** -> podebljano
const renderText = (text: string) =>
  text.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

const GuideMain: React.FC<GuideMainProps> = ({ guide }) => {
  const otherGuides = guides_data.filter((g) => g.slug !== guide.slug);
  // Koraci se broje redom kroz sve cjeline
  const groupStart = (groupIndex: number) =>
    guide.groups.slice(0, groupIndex).reduce((sum, g) => sum + g.steps.length, 0);

  return (
    <>
      <Breadcrumb title={guide.title} subTitle={guide.title} />

      <section className="service-details-area guide-area pt-120 pb-90">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="service-details-wrapper mb-50">
                <div className="service-details-header mb-35">
                  <h2 className="service-details-title mb-25">{guide.heading}</h2>
                  <div className="service-details-description">
                    {guide.intro?.map((paragraph) => (
                      <p key={paragraph} className="mb-20">{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="service-process mb-40">
                  <h3 className="guide-steps-title mb-30">{guide.stepsTitle}</h3>
                  {guide.groups.map((group, groupIndex) => (
                    <div className="guide-group" key={groupIndex}>
                      {group.title && <h4 className="guide-group-title">{group.title}</h4>}
                      <ol className="process-steps" start={groupStart(groupIndex) + 1}>
                        {group.steps.map((step, stepIndex) => (
                          <li className="process-step" key={stepIndex}>
                            <span className="step-number" aria-hidden="true">
                              {groupStart(groupIndex) + stepIndex + 1}
                            </span>
                            <div className="step-content">
                              <p>{renderText(step.text)}</p>
                              {step.items && (
                                <ul className="service-list mt-15">
                                  {step.items.map((item) => (
                                    <li key={item.text}>
                                      <i className="fas fa-check theme-color"></i>
                                      {item.text}
                                      {item.note && <span className="guide-item-note"> ({item.note})</span>}
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>

                {guide.note && (
                  <div className="guide-note mb-40">
                    <i className="fal fa-info-circle"></i>
                    <div>
                      <h4>{guide.note.title}</h4>
                      <p>{guide.note.text}</p>
                    </div>
                  </div>
                )}

                {guide.outro && (
                  <div className="service-details-description">
                    {guide.outro.map((paragraph) => (
                      <p key={paragraph} className="mb-20">{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="col-lg-4">
              <div className="service-details-sidebar">
                <div className="sidebar-widget quote-widget mb-40">
                  <h4 className="widget-title mb-25">Trebate pomoć?</h4>
                  <p className="mb-25">
                    Pošaljite nam upit i provešćemo Vas kroz cijeli postupak.
                  </p>
                  <Link href="/contact" className="theme-btn w-100 text-center">
                    Pošalji upit
                  </Link>
                </div>

                <div className="sidebar-widget contact-widget mb-40">
                  <h4 className="widget-title mb-25">Kontakt informacije</h4>
                  <div className="contact-info">
                    <div className="contact-item mb-20">
                      <i className="fas fa-phone theme-color"></i>
                      <div className="contact-content">
                        <span>Telefon</span>
                        <a href="tel:+38765314131">+387 65 314 131</a>
                      </div>
                    </div>
                    <div className="contact-item mb-20">
                      <i className="fas fa-envelope theme-color"></i>
                      <div className="contact-content">
                        <span>Email</span>
                        <a href="mailto:office@panda.ba">office@panda.ba</a>
                      </div>
                    </div>
                    <div className="contact-item">
                      <i className="fas fa-map-marker-alt theme-color"></i>
                      <div className="contact-content">
                        <span>Adresa</span>
                        <p>Bulevar vojvode Stepe Stepanovića 59, Banja Luka</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h3 className="guide-steps-title mb-30">Pogledajte i ostale vodiče</h3>
          <div className="row">
            {otherGuides.map((other) => (
              <div className="col-md-4 mb-30" key={other.slug}>
                <Link href={`/vodic/${other.slug}`} className="guide-link h-100">
                  <i className={other.icon}></i>
                  <span>{other.title}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default GuideMain;
