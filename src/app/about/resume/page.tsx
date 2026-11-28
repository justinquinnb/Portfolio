import type {Metadata} from "next";
import PageHeader from "@/components/frame-elements/PageHeader";
import heroImage from "@public/images/heroes/leader.png";
import React from "react";
import styles from "@/app/about/bio/biopage.module.css";
import Image from "next/image";
import meImage from "@public/images/me_coding.png";
import Link from "next/link";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faGithub, faLinkedin} from "@fortawesome/free-brands-svg-icons";
import {GH_LINK, LI_LINK} from "@/data/constants";

export const metadata: Metadata = {
  title: 'Resume | JQB Portfolio'
}

export default function Resume() {
  return (
      <>
        <PageHeader img={heroImage}
                    imgAlt={"Justin and team leading a DevDogs club meeting in a full auditorium"}
                    backgroundText={"Product Manager, Developer, Leader"} foregroundText={"Resume"}
        />
        <main>
          <section className={styles.intro}>
            <div className={styles.introDecor}>
              <div className={styles.leftPane}>
                <h2>A <b>Foreword</b></h2>
                <Image src={meImage} className={styles.vertImg} alt={"A stylized photo of Justin coding at a desk"}/>
                <p className={"display-text"}>
                  Thanks for viewing my portfolio! Below is an overview of the value I'd provide to your team or project.
                </p>
                <p>
                  If you're looking to learn more about me as a person/creator, check out <Link href={"/about/bio"}>my biography</Link> first.
                </p>
                <p className={"signature"} style={{fontSize: "2.4rem"}}>Justin Brand</p>
              </div>
              <Image src={meImage} alt={"A stylized photo of Justin"} className={styles.horizImg}/>
            </div>
            <div className={styles.vertContent}>
              <p className={"display-text"}>
                Thanks for viewing my portfolio!
                Below is an overview of the value I'd provide to your team or project.
              </p>
              <p className={"display-text"}>If you're looking to learn more about me as a person/creator, check out <Link href={"/about/bio"}>my biography</Link> first.</p>
              <p className={"signature"} style={{fontSize: "2.4rem"}}>Justin Brand</p>
            </div>
          </section>
          <section className={styles.quickLinks}>
            <h2>Quick <b>Links</b></h2>
            <ul>
              <li><Link className={"link-button"} href={LI_LINK}><FontAwesomeIcon icon={faLinkedin}/>LinkedIn</Link></li>

              {/*linked to resume instance in CMS*/}
              <li><Link className={"link-button"} href={"/"}><span className={`material-symbols-sharp`}>download</span>Resume PDF</Link></li>

              <li><Link className={"link-button"} href={GH_LINK}><FontAwesomeIcon icon={faGithub}/>GitHub</Link></li>
            </ul>
          </section>
        </main>
      </>
  );
}
