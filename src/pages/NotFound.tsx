import { Link } from 'react-router-dom'
import { ArrowUpRight } from '../components/Icons'
import { Page } from '../components/Page'
import { Magnetic, SplitHeading } from '../components/ui/Reveal'
import { site } from '../data/site'

export default function NotFound() {
  return (
    <Page title={`404 — ${site.name}`} footer={false}>
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="eyebrow mb-4">Error 404</p>
        <SplitHeading top="Page not" italic="found." className="text-[clamp(3rem,8vw,7rem)]" as="h1" />
        <p className="mt-6 max-w-md text-sm text-white/55">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Magnetic className="mt-10">
          <Link to="/" className="btn-primary">
            Back to home <ArrowUpRight />
          </Link>
        </Magnetic>
      </section>
    </Page>
  )
}
