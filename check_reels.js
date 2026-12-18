const reelIds = [
  'DdVTETozW9V',
  'DdSrITySGuq',
  'DdqDxg6xSGi',
  'Dc59xYoztaO',
  'DbM2qTPRi-P',
  'DZrtTH3TGfA',
  'DXthuySkYxE',
  'DZe07UtTghr',
  'DYi4dn2x7le',
  'DZ7ap3Lzjus',
  'DeTdQEWRmkM',
  'DeJ36JSzVpX'
];

async function check() {
  for (const id of reelIds) {
    try {
      const res = await fetch(`https://www.instagram.com/reel/${id}/`, {
        headers: { 
          'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' 
        }
      });
      const html = await res.text();
      const metaTitle = html.match(/<meta\s+property="og:title"\s+content="([^"]*)"/i) 
                     || html.match(/<title>([^<]*)<\/title>/i);
      const metaDesc = html.match(/<meta\s+property="og:description"\s+content="([^"]*)"/i);
      console.log(`[${id}]`);
      console.log(`  Title: ${metaTitle ? metaTitle[1] : 'N/A'}`);
      console.log(`  Desc:  ${metaDesc ? metaDesc[1] : 'N/A'}`);
    } catch (e) {
      console.log(`[${id}] Error: ${e.message}`);
    }
  }
}

check();
