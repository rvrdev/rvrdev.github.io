import { CommandProvider } from '@bzync/rui'
import { About } from './components/About'
import { ScrollProgress, Spotlight } from './components/Ambient'
import { Colophon } from './components/Colophon'
import { CommandMenu } from './components/CommandMenu'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Sidebar } from './components/Sidebar'
import { Shell } from './Shell'

export default function App() {
  return (
    <Shell>
      <CommandProvider>
        <ScrollProgress />
        <Spotlight />
        <div id="top" className="mx-auto max-w-[1240px] px-6 md:px-12 lg:flex lg:justify-between lg:gap-8 lg:px-16 xl:px-24">
          <Sidebar />
          <main id="content" tabIndex={-1} className="pt-20 outline-none lg:w-[50%] lg:py-24">
            <About />
            <Experience />
            <Projects />
            <Education />
            <Colophon />
          </main>
        </div>
        <CommandMenu />
      </CommandProvider>
    </Shell>
  )
}
