export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');

  try {
    const response = await fetch(
      'https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@kingsammir'
    );
    const data = await response.json();

    if (data.status !== 'ok') throw new Error('RSS fetch failed');

    const articles = data.items.map(item => ({
      title: item.title,
      url: item.link,
      date: new Date(item.pubDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      thumbnail: item.thumbnail || null,
      categories: item.categories?.slice(0, 2).join(' · ') || 'Article'
    }));

    res.status(200).json(articles);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch Medium articles' });
  }
}
