import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { preloadAll } from './routes';
import { getSeo, prerenderRoutes, sitemapRoutes } from './data/seo';
import { buildHeadTags } from './components/seo/SEO';
import { siteConfig } from './config/site';

export { getSeo, prerenderRoutes, sitemapRoutes, buildHeadTags, siteConfig };

export async function render(url: string): Promise<string> {
  await preloadAll();
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
