import type {Metadata} from "next";
import PageHeader from "@/components/frame-elements/PageHeader";
import React from "react";
import heroImage from "@public/images/heroes/contact.png";
import styles from "@/app/contact/contactpage.module.css";
import {hidden} from "next/dist/lib/picocolors";

export const metadata: Metadata = {
  title: 'Contact Me | JQB Portfolio'
}

const introText = "Something more formal? Shoot me a quick message with the form below. Questions, comments, or concerns--no matter--I'll be sure to get back shortly!";

export default function Contact() {
  return (
      <>
        <PageHeader img={heroImage}
                    imgAlt={"Hands on a laptop keyboard typing"}
                    backgroundText={"Let's Get in Touch!"} foregroundText={"Contact"}
        />
        <main>
          <section className={styles.intro}>
            <h2><b>Quick</b> Contact</h2>
            <p>{introText}</p>
          </section>
          <section className={styles.contactForm}>
              <form>
                <fieldset className={styles.nameGroup}>
                  <div className={styles.inputGroup}>
                    <label htmlFor={"First Name"}>First Name<b>*</b></label>
                    <input type={"text"} name={"First Name"} placeholder={"Jane"} required />
                  </div>
                  <div className={styles.inputGroup}>
                    <label htmlFor={"Last Name"}>Last Name<b>*</b></label>
                    <input type={"text"} name={"Last Name"} placeholder={"Doe"} required />
                  </div>
                </fieldset>
                <div className={styles.inputGroup}>
                  <label htmlFor={"Email Address"}>Email Address<b>*</b></label>
                  <input type={"email"} name={"Email Address"} placeholder={"hello@email.com"} required />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor={"Message"}>Message<b>*</b></label>
                  <textarea name={"Message"} placeholder={"Hello world!"} required />
                </div>
                <div className={styles.buttonGroup}>
                  <button className={"secondary-button"} type={"reset"}>Clear Draft</button>
                  <button type={"submit"}>Send Message</button>
                  {/* set up email service and sender fingerprinting */}
                </div>
              </form>
          </section>
          <section className={styles.socials}>
          {/*  socials from bio page basically*/}
          </section>
        </main>
      </>
);
}
