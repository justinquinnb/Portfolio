import type {Metadata} from "next";
import Link from "next/link";
import styles from "./palette-test.module.css";

export const metadata: Metadata = {
  title: 'Palette Test | JQB Portfolio'
}

export default function PaletteTest() {
  return (
      <div className={styles.groups}>
        <section className={styles.headings}>
          <h1>Heading <b>1</b></h1>
          <h2>Heading <b>2</b></h2>
          <h3>Heading <b>3</b></h3>
          <h4>Heading <b>4</b></h4>
          <h5>Heading <b>5</b></h5>
          <h6>Heading <b>6</b></h6>
        </section>
        <hr />
        <section className={styles.paragraphs}>
          <p className={'display-text'}>Display Paragraph</p>
          <p>Body Paragraph</p>
          <p className={'subtle-text'}>Subtle Text</p>
        </section>
        <hr />
        <section className={styles.links}>
          <Link href="/">Regular Link</Link>
          <Link href="/"><b>Emphasized Link</b></Link>
          <Link href="/" className={'subtle-text'}>Secondary Link</Link>
          <Link href="/" className={'button-link'}>Button Link</Link>
        </section>
        <hr />
        <section className={styles.buttons}>
          <button>Regular Button</button>
          <button className={'secondary-button'}>Secondary Button</button>
        </section>
        <hr />
        <section className={styles.surfaces}>
          <div className={'surface-1'}>
            <p>Surface 1</p>
            <div className={'surface-2'}>
              <p>Surface 2</p>
            </div>
          </div>
        </section>
        <hr />
        <section className={styles.form}>
          <form>
            <label>
              Label Text
              <input type="text" placeholder="Text Input" required/>
            </label>
            <button type="reset">Reset</button>
            <button type="submit">Submit</button>
          </form>
        </section>
      </div>
  )
}
