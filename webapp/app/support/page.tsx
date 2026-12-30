const title = 'MindLink support'
const description = 'Contact the developer for help with MindLink, bug reports or feature requests.'

export const metadata = {
  title,
  description,
  alternates: { canonical: '/support' },
  openGraph: { title, description, url: '/support', type: 'website' },
  twitter: { card: 'summary', title, description },
}

export default function Support() {
  return (
    <>
      <h1>Support</h1>
      <p>
        For help with MindLink, bug reports, or feature requests, email{' '}
        <a href="mailto:aprameyakannan@gmail.com">aprameyakannan@gmail.com</a>.
      </p>
    </>
  )
}
