export function getArticleRenderedBlocks(art) {
  if (!art) return [];
  if (art.blocks) return art.blocks;
  return art.content.split('\n\n').map((para, idx) => {
    if (para.startsWith('## ')) return { id: idx, type: 'heading', value: para.replace('## ', '') };
    if (para.startsWith('> ')) {
      const cleaned = para.replace('> ', '').replace(/^["']|["']$/g, '');
      return { id: idx, type: 'quote', value: cleaned, caption: 'Citát' };
    }
    if (para.startsWith('[IMG]')) {
      const parts = para.replace('[IMG] ', '').split(' | ');
      return { id: idx, type: 'image', value: parts[0], caption: parts[1] || '' };
    }
    return { id: idx, type: 'paragraph', value: para };
  });
}

export function buildContentFromBlocks(blocks) {
  return blocks.map(b => {
    if (b.type === 'heading') return `## ${b.value}`;
    if (b.type === 'quote') return `> "${b.value}" - ${b.caption}`;
    if (b.type === 'image') return `[IMG] ${b.value} | ${b.caption}`;
    return b.value;
  }).join('\n\n');
}
