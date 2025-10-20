import Link from 'next/link'
import './footer.css';

export const Footer = () => {
	return (
    <div className='footer'>
      <section>
        <p>©︎2025</p>
        <Link
          href="https://twitter.com/27ma4_ton10_v1"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p>@27ma4_ton10_v1</p>
        </Link>
      </section>
    </div>
	)
}