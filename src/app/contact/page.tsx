import type {Metadata} from "next";
import PageHeader from "@/components/frame-elements/PageHeader";
import React from "react";
import heroImage from "@public/images/heroes/contact.png";
import styles from "@/app/contact/contactpage.module.css";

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
          <section className={"intro"}>
            <h2><b>Quick</b> Contact</h2>
            <p>{introText}</p>
          </section>
          <section className={"form"}>
              <form>
                <div className={styles.nameGroup}>
                  <div>
                    <label htmlFor={"First Name"}>First Name</label>
                    <input type={"text"} name={"First Name"} placeholder={"Jane"} required />
                  </div>
                  <div>
                    <label htmlFor={"Last Name"}>Last Name</label>
                    <input type={"text"} name={"Last Name"} placeholder={"Doe"} required />
                  </div>
                </div>
                <div>
                  <label htmlFor={"Email Address"}>Email Address</label>
                  <input type={"email"} name={"Email Address"} placeholder={"hello@email.com"} required />
                </div>
                <div>
                  <label htmlFor={"Message"}>Message</label>
                  <input type={"text"} name={"Message"} placeholder={"Hello world!"} required />
                </div>
                <div className={styles.buttonGroup}>
                  <button type={"reset"}>Clear Draft</button>
                  <button type={"submit"}>Send Message</button>
                  {/* set up email service, clear draft, and sender fingerprinting */}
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
