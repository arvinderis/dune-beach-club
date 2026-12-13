import Link from 'next/link'
import styles from './faq.module.css'

export const metadata = {
  title: 'Frequently asked questions | DUNE Beach Club',
  description:
    'Discover everything you need to know before your beachside escape at DUNE Beach Club.',
}

const questions = [
  {
    question: 'What is included in my reservation?',
    answer:
      'Each beach spot offers its own selection of facilities for a comfortable day by the sea. You can discover the included amenities on the individual beach spot pages before making your reservation.',
  },
  {
    question: 'What are your opening hours?',
    answer:
      'Our beachside experiences run from 10:00 to 18:00. Please check the available dates and time slots when planning your visit.',
  },
  {
    question: 'How many guests can I bring?',
    answer:
      'Our sunbeds are designed for one guest, our Bali beds accommodate two guests, and our private cabanas offer space for up to six guests. Choose the setting that best suits your group.',
  },
  {
    question: 'How much does a beach spot cost?',
    answer:
      'Our rates start at €15 per day for a sunbed, €45 for a Bali bed and €125 for a private cabana. All prices are per beach spot, not per person. Visit our Rates page for a complete overview.',
  },
  {
    question: 'How do I reserve a beach spot?',
    answer:
      'Explore our collection of beach spots, choose your preferred setting and select an available time slot. Complete the reservation form and a confirmation will appear once your reservation has been saved.',
  },
  {
    question: 'Can I pay online?',
    answer:
      'No. DUNE Beach Club is a fictional university project. All prices are illustrative and no online payments are collected.',
  },
  {
    question: 'Is my reservation a real booking?',
    answer:
      'No. This website is an educational demonstration of a beach club reservation experience. Please use fictional personal details when making a reservation. No real beach spots are reserved.',
  },
]

export default function FAQPage() {
  return (
    <section className={styles.page}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>THE DUNE GUIDE</p>

        <h1>Frequently asked questions</h1>

        <p className={styles.subtitle}>Everything you need to know before your day by the sea.</p>
      </header>

      <div className={styles.accordion}>
        {questions.map(({ question, answer }) => (
          <details key={question} className={styles.item}>
            <summary className={styles.question}>
              <span>{question}</span>
              <span className={styles.icon} aria-hidden="true" />
            </summary>

            <p className={styles.answer}>{answer}</p>
          </details>
        ))}
      </div>

      <div className={styles.closing}>
        <p className={styles.eyebrow}>YOUR BEACHSIDE ESCAPE</p>

        <h2>Your day. Your space. Your coast.</h2>

        <p>Find the perfect setting for your next beach day.</p>

        <Link href="/beach-spots" className={styles.button}>
          Explore our beach spots
        </Link>

        <Link href="/contact" className={styles.contact}>
          Still have a question? Contact us
        </Link>
      </div>
    </section>
  )
}
