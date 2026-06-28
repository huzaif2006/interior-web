export default function sitemap() {

  const baseUrl = 'https://www.monostudio.space'; 
  
  const routes = ['', '/about', '/projects', '/stages', '/services', '/blog', '/contact'].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date().toISOString().split('T')[0],
      changeFrequency: 'monthly',
      priority: route === '' ? 1.0 : 0.8,
    })
  );

  return routes;
}