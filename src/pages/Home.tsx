import { Page } from '../components/Page'
import { ToolsSection } from '../components/ToolsSection'
import { site } from '../data/site'
import { ApproachPreview } from '../sections/home/ApproachPreview'
import { Curiosity } from '../sections/home/Curiosity'
import { Hero } from '../sections/home/Hero'
import { Awards, SelectedWork, Statement, Testimonials } from '../sections/home/Sections'

export default function Home() {
  return (
    <Page title={`${site.name} — ${site.role}`} footer="full">
      <Hero />
      <Curiosity />
      <SelectedWork />
      <Statement />
      <ApproachPreview />
      <ToolsSection />
      <Testimonials />
      <Awards />
    </Page>
  )
}
