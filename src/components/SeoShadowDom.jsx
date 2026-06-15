import React from 'react';

export default function SeoShadowDom({ articles, issues, getArticleRenderedBlocks }) {
  return (
    <div id="seo-shadow-dom" style={{ display: 'none' }} aria-hidden="true">
      <h2>Archiv a sitemap pro vyhledávače</h2>
      <section>
        <h3>Všechny články a rozhovory</h3>
        {articles.map(art => (
          <article key={art.id} id={`seo-art-${art.id}`}>
            <h1>{art.title}</h1>
            <p><strong>Autor:</strong> {art.author} | <strong>Kategorie:</strong> {art.category} | <strong>Datum:</strong> {art.date}</p>
            <p>{art.excerpt}</p>
            <div>
              {getArticleRenderedBlocks(art).map(block => (
                <div key={block.id}>
                  {block.type === 'paragraph' && <p dangerouslySetInnerHTML={{ __html: block.value }} />}
                  {block.type === 'heading' && <h3>{block.value}</h3>}
                  {block.type === 'quote' && <blockquote>{block.value} — {block.caption}</blockquote>}
                  {block.type === 'image' && <img src={block.value} alt={block.caption || ''} />}
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
      <section>
        <h3>Tištěné časopisy</h3>
        {issues.map(iss => (
          <article key={iss.id} id={`seo-issue-${iss.id}`}>
            <h2>{iss.title} ({iss.publishDate})</h2>
            {iss.pages.map(page => (
              <div key={page.pageNo}>
                <h4>Strana {page.pageNo} - {page.title}</h4>
                <p>{page.content}</p>
              </div>
            ))}
          </article>
        ))}
      </section>
    </div>
  );
}
