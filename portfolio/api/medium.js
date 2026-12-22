export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');
  try {
    const response = await fetch('https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@kingsammir');
    const data = await response.json();
    if (data.status !== 'ok') throw new Error('RSS fetch failed');
    res.status(200).json(data.items.map(item => {
      const text = (item.content || item.description || '')
        .replace(/<(figure|h1|h2|h3|h4|pre)[\s\S]*?<\/\1>/g, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n))
        .replace(/\s+/g, ' ').trim();
      return {
        title: item.title.replace(/&amp;/g, '&'),
        url: item.link.split('?')[0],
        date: item.pubDate.slice(0, 10),
        excerpt: text.length > 500 ? text.slice(0, 500).replace(/\s+\S*$/, '') + '…' : text
      };
    }));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch Medium articles' });
  }
}
