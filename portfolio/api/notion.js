export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');

  const NOTION_TOKEN = ntn_bd7010020285izgc0VzU5bIW76BKDaq1Qbl1q1iwRL94q9;

  if (!NOTION_TOKEN) {
    return res.status(500).json({ error: 'NOTION_TOKEN not set' });
  }

  try {
    const response = await fetch('https://api.notion.com/v1/search', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${NOTION_TOKEN}`,
        'Notion-Version': '2022-06-28',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        filter: { value: 'page', property: 'object' },
        sort: { direction: 'descending', timestamp: 'last_edited_time' },
        page_size: 20
      })
    });

    const data = await response.json();

    const pages = (data.results || [])
      .filter(page => {
        const title = getTitle(page);
        return title && title.trim().length > 0;
      })
      .map(page => ({
        id: page.id,
        title: getTitle(page),
        url: page.url,
        lastEdited: page.last_edited_time,
        icon: page.icon?.emoji || '📄'
      }));

    res.status(200).json(pages);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch Notion pages' });
  }
}

function getTitle(page) {
  const titleProp = page.properties?.title || page.properties?.Name;
  if (titleProp?.title?.[0]?.plain_text) return titleProp.title[0].plain_text;
  if (titleProp?.rich_text?.[0]?.plain_text) return titleProp.rich_text[0].plain_text;
  return page.properties
    ? Object.values(page.properties).find(p => p.type === 'title')?.title?.[0]?.plain_text
    : null;
}
