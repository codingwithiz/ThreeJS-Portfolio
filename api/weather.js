/* The weather in Kuala Lumpur right now, for the street (src/scenes/weather.js). The answer is the same for everyone, so
   Vercel's CDN keeps it for ten minutes: Open-Meteo gets a few calls an hour, and never sees a visitor. */
const URL_KL =
  'https://api.open-meteo.com/v1/forecast?latitude=3.139&longitude=101.6869&current=temperature_2m,weather_code&timezone=Asia%2FKuala_Lumpur';

/* WMO weather codes, as the five skies the street can draw. */
export const skyOf = (code) => {
  if (code >= 95) return 'storm';
  if (code >= 51) return 'rain'; // drizzle, rain and showers; Kuala Lumpur has no snow
  if (code >= 45) return 'mist';
  return code === 3 ? 'cloudy' : 'clear';
};

export default async function handler(req, res) {
  let body = { sky: null };
  let keep = 60; // after a failure, ask again in a minute
  try {
    const r = await fetch(URL_KL, { signal: AbortSignal.timeout(4000) });
    if (!r.ok) throw new Error(`Open-Meteo said ${r.status}`);
    const { current } = await r.json();
    if (!Number.isFinite(current?.weather_code) || !Number.isFinite(current.temperature_2m)) throw new Error('Open-Meteo sent no weather');
    body = { sky: skyOf(current.weather_code), temp: Math.round(current.temperature_2m) };
    keep = 600;
  } catch (err) {
    console.error('weather error', err);
  }
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', `public, max-age=0, s-maxage=${keep}, stale-while-revalidate=${keep * 3}`);
  res.end(JSON.stringify(body));
}
