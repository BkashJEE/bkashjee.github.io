import { SceneStory } from './components/SceneStory'
import { SiteFooter } from './components/SiteFooter'

export default function App() {
  return (
    <div>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:bg-white focus:px-4 focus:text-zinc-900 focus:outline-2 focus:outline-offset-2 focus:outline-zinc-900">Skip to content</a>
      <main id="main" tabIndex={-1}>
        <SceneStory />
      </main>
      <SiteFooter />
    </div>
  )
}
