import { StrictMode, lazy, startTransition, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';

import Layout from './components/Layout.jsx';
import Work from './pages/Work.jsx';
import Home from './pages/Home.jsx';
import WorkIndex from './pages/WorkIndex.jsx';
import About from './pages/About.jsx';
import NotFound from './pages/NotFound.jsx';
import '@fontsource/bricolage-grotesque/latin-700.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import './index.css';
import './live/table.css';

// Blog pages (and the markdown renderer) load only when visited
const BlogIndex = lazy(() => import('./pages/BlogIndex.jsx'));
const Post = lazy(() => import('./pages/Post.jsx'));
const Wrapped = lazy(() => import('./pages/Wrapped.jsx'));
const Rally = lazy(() => import('./pages/Rally.jsx'));
const Roof = lazy(() => import('./pages/Roof.jsx'));

// While a lazy page loads on the first visit, keep showing the prerendered copy of that page (index.html's
// static block) rather than "Loading…": the reader is already looking at it.
const FIRST = { path: window.location.pathname, html: document.querySelector('#root main')?.innerHTML || '' };
const PageFallback = () =>
  FIRST.html && window.location.pathname === FIRST.path ? (
    <div dangerouslySetInnerHTML={{ __html: FIRST.html }} />
  ) : (
    <div className="flex min-h-screen items-center justify-center text-sm text-ink-muted">Loading…</div>
  );

// The static block in index.html is the first paint (and the LCP). React replaces it, so wait until the browser
// has reported that paint: replacing the nodes any earlier drops them from LCP. Without paint timing, the next frame.
if (PerformanceObserver.supportedEntryTypes?.includes('paint')) {
  new PerformanceObserver((list, obs) => {
    if (list.getEntriesByName('first-contentful-paint').length) {
      obs.disconnect();
      setTimeout(mount);
    }
  }).observe({ type: 'paint', buffered: true });
} else {
  requestAnimationFrame(() => setTimeout(mount));
}

function mount() {
  const root = createRoot(document.getElementById('root'));
  // As a transition the first render is done in small slices, so a slow phone can scroll in between.
  startTransition(() =>
    root.render(
      <StrictMode>
        <BrowserRouter>
          <Routes>
            {/* these two fill the screen by themselves, without the bar and the footer */}
            <Route
              path="/rally"
              element={
                <Suspense fallback={<PageFallback />}>
                  <Rally />
                </Suspense>
              }
            />
            <Route
              path="/wrapped"
              element={
                <Suspense fallback={<PageFallback />}>
                  <Wrapped />
                </Suspense>
              }
            />
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route
                path="/blog"
                element={
                  <Suspense fallback={<PageFallback />}>
                    <BlogIndex />
                  </Suspense>
                }
              />
              <Route
                path="/blog/:slug"
                element={
                  <Suspense fallback={<PageFallback />}>
                    <Post />
                  </Suspense>
                }
              />
              <Route path="/work" element={<WorkIndex />} />
              <Route path="/work/:slug" element={<Work />} />
              <Route path="/about" element={<About />} />
              <Route
                path="/roof"
                element={
                  <Suspense fallback={<PageFallback />}>
                    <Roof />
                  </Suspense>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
          <Analytics />
        </BrowserRouter>
      </StrictMode>,
    ),
  );
}
