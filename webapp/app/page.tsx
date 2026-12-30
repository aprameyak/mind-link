const title = 'MindLink – Party game for iOS'
const description = 'Answer the same prompt, vote anonymously and score a bonus for matching the most popular answer in this 10-round iOS party game.'

export const metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', type: 'website' },
  twitter: { card: 'summary', title, description },
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'VideoGame',
          name: 'MindLink',
          url: 'https://mindlink.aprameyakannan.com/',
          gamePlatform: 'iOS',
          description,
        }) }}
      />
      <h1>MindLink</h1>
      <p>MindLink is an iOS party game where everyone answers the same prompt and votes anonymously.</p>

      <h2>How do you play MindLink?</h2>
      <ul>
        <li>One player hosts a game and shares the 6-digit code.</li>
        <li>Everyone answers the same prompt in 30 seconds.</li>
        <li>Answers are shuffled and shown without names, and players vote on their favorite.</li>
        <li>Pick the answer the group likes most and you get a MindLink bonus.</li>
        <li>After 10 rounds, the player with the most points wins.</li>
      </ul>
    </>
  )
}
