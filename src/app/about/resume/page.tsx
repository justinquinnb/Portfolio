import type {Metadata} from "next";
import PageHeader from "@/components/frame-elements/PageHeader";
import heroImage from "@public/images/heroes/leader.png";
import React from "react";
import styles from "@/app/about/resume/resumepage.module.css";
import Image from "next/image";
import meCoding from "@public/images/features/me_coding.png";
import meSpeaking from "@public/images/features/me_speaking.png";
import professionalHeadshot from "@public/images/features/professional_headshot.jpg";
import ddTeam from "@public/images/features/dd_team.png";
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
                <Image className={styles.shape1} src={meSpeaking}
                       alt={"Justin and team leading a DevDogs club meeting in a full auditorium"}/>
                <div>
                  <Image className={styles.shape2} src={meCoding}
                         alt={"Justin at his desk coding"}/>
                  <Image className={styles.shape3} src={ddTeam}
                         alt={"Justin and six of his DevDogs teammates smiling for a group photo"}/>
                </div>
              </div>
              <div className={styles.introText}>
                <h2>Who <b>I Am</b></h2>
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
                    href={"https://devdogs.uga.edu/"}>UGA's largest student tech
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
                <p className={"signature"}>Justin Brand</p>
              </div>
            </div>
          </section>
          <section className={styles.quickLinks}>
            <h2>Quick <b>Links</b></h2>
            <ul>
              <li><Link className={"link-button"} href={LI_LINK}><FontAwesomeIcon
                  icon={faLinkedin}/>LinkedIn</Link></li>

              {/*linked to resume instance in CMS*/}
              <li><Link className={"link-button"} href={"/"}><span
                  className={`material-symbols-sharp`}>download</span>Resume PDF</Link></li>

              <li><Link className={"link-button"} href={GH_LINK}><FontAwesomeIcon icon={faGithub}/>GitHub</Link>
              </li>
            </ul>
          </section>
        </main>
      </>
  );
}
