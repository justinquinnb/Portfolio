import type {Metadata} from "next";
import PageHeader from "@/components/frame-elements/PageHeader";
import heroImage from "@public/images/heroes/leader.png";
import React from "react";
import styles from "@/app/about/resume/resumepage.module.css";
import Image from "next/image";
import mePresenting from "@public/images/features/me-presenting.jpg";
import meSpeaking from "@public/images/features/me-speaking.png";
import professionalHeadshot from "@public/images/features/professional-headshot.jpg";
import ugaArch from "@public/images/heroes/uga-arch.png"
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
                    backgroundText={"Product Manager, Developer, Leader,"} foregroundText={"Resume"}
        />
        <main>
          <section className={styles.intro}>
            <div className={styles.introContent}>
              <div className={styles.introDecor}>
                <Image className={styles.defaultShape1} src={professionalHeadshot}
                       alt={"Justin's professional headshot"}/>
                <div>
                  <Image className={styles.shape2} src={mePresenting}
                         alt={"Justin and a peer presenting a sprint debrief in a full classroom"}/>
                  <Image className={styles.shape3} src={meSpeaking}
                         alt={"Justin and team leading a DevDogs club meeting in a full auditorium"}/>
                </div>
              </div>
              <div className={styles.introText}>
                <h2>Who <b>I Am</b></h2>
                <Image className={styles.lgShape1} src={professionalHeadshot}
                       alt={"Justin's professional headshot"}/>
                <p>
                  I'm Justin: an upcoming product manager, lifelong developer, and passionate
                  leader who thrives at the intersection of technical challenge and strategy. Over
                  the
                  past three years, I've worked across teams and domains to deliver automated cloud
                  deployments at Oracle and BI dashboards revealing ~$500k in cost saving
                  opportunities at Wellstar Health System.
                </p>
                <p>
                  Beyond my employment, I founded and presided over <Link
                    href={"https://devdogs.uga.edu/"} target="_blank">UGA's largest student tech
                  organization</Link> of 450 members, leading a team of 15 as we fostered the
                  school's top
                  talent through community-focused software development.
                </p>
                <p>
                  With an ongoing MBA and experience driving positive impact as a leader and
                  engineer
                  at tech's edge, I'm uniquely qualified to orchestrate your next change-making
                  product. Let's build something awesome!
                </p>
                <p className={`signature ${styles.introSignature}`}>Justin Brand</p>
              </div>
            </div>
          </section>
          <section className={styles.quickLinks}>
            <h2>Quick <b>Links</b></h2>
            <ul>
              <li><Link className={`link-button ${styles.quickLink}`} target="_blank" href={LI_LINK}><FontAwesomeIcon
                  icon={faLinkedin}/>LinkedIn</Link></li>
              {/*linked to resume instance in CMS*/}
              <li><Link className={`link-button ${styles.quickLink}`} target="_blank" href={"https://tr.ee/HD8VMPzoIt"}><span
                  className={`material-symbols-sharp`}>download</span>Resume PDF</Link></li>
              <li><Link className={`link-button ${styles.quickLink}`} target="_blank" href={GH_LINK}><FontAwesomeIcon icon={faGithub}/>GitHub</Link>
              </li>
            </ul>
          </section>
        </main>
      </>
  );
}
