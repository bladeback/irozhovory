import { useEffect } from 'react';

export default function useSeoMetadata(selectedArticle) {
  useEffect(() => {
    if (selectedArticle) {
      document.title = `${selectedArticle.title} | i-rozhovory.cz`;
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', selectedArticle.excerpt);

      let ogTitle = document.querySelector('meta[property="og:title"]');
      if (!ogTitle) {
        ogTitle = document.createElement('meta');
        ogTitle.setAttribute('property', 'og:title');
        document.head.appendChild(ogTitle);
      }
      ogTitle.setAttribute('content', selectedArticle.title);

      let ogDesc = document.querySelector('meta[property="og:description"]');
      if (!ogDesc) {
        ogDesc = document.createElement('meta');
        ogDesc.setAttribute('property', 'og:description');
        document.head.appendChild(ogDesc);
      }
      ogDesc.setAttribute('content', selectedArticle.excerpt);

      let ogImage = document.querySelector('meta[property="og:image"]');
      if (!ogImage) {
        ogImage = document.createElement('meta');
        ogImage.setAttribute('property', 'og:image');
        document.head.appendChild(ogImage);
      }
      ogImage.setAttribute('content', selectedArticle.image);

      let jsonLdScript = document.getElementById('article-seo-jsonld');
      if (!jsonLdScript) {
        jsonLdScript = document.createElement('script');
        jsonLdScript.setAttribute('id', 'article-seo-jsonld');
        jsonLdScript.setAttribute('type', 'application/ld+json');
        document.head.appendChild(jsonLdScript);
      }
      
      const schemaData = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        "headline": selectedArticle.title,
        "image": [selectedArticle.image],
        "datePublished": selectedArticle.date,
        "author": {
          "@type": "Person",
          "name": selectedArticle.author
        },
        "publisher": {
          "@type": "Organization",
          "name": "i-rozhovory.cz",
          "logo": {
            "@type": "ImageObject",
            "url": "https://i-rozhovory.cz/logo.png"
          }
        },
        "description": selectedArticle.excerpt
      };
      jsonLdScript.textContent = JSON.stringify(schemaData, null, 2);
    } else {
      document.title = "i-rozhovory.cz | Inspirativní rozhovory";
      let metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', 'Regionální tištěný magazín a rozhovory s lidmi, kteří mění svět kolem nás.');
      }

      let jsonLdScript = document.getElementById('article-seo-jsonld');
      if (jsonLdScript) {
        jsonLdScript.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "i-rozhovory.cz",
          "url": "https://i-rozhovory.cz"
        }, null, 2);
      }
    }
  }, [selectedArticle]);
}
