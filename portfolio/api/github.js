export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');

  try {
    const response = await fetch(
      'https://api.github.com/users/kingsammir/repos?sort=updated&per_page=10',
      { headers: { 'User-Agent': 'portfolio-site' } }
    );
    const repos = await response.json();
    res.status(200).json(repos);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch GitHub repos' });
  }
}
