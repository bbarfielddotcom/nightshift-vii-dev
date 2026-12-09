export const directLinks={"Samurai Champloo":"https://www.crunchyroll.com/series/G6WEK0026/samurai-champloo","Mobile Suit Gundam Wing":"https://www.crunchyroll.com/series/G63VP3PMY/mobile-suit-gundam-wing","Cowboy Bebop":"https://www.crunchyroll.com/series/GYVNXMVP6/cowboy-bebop"};export function link(s){if(directLinks[s[0]])return directLinks[s[0]];return s[2]==='Netflix'?'https://www.netflix.com/search?q='+encodeURIComponent(s[0]):'https://www.crunchyroll.com/search?q='+encodeURIComponent(s[0])}
export const episodeLinks = {
  'Samurai Champloo': {1:'https://www.crunchyroll.com/watch/GJWU28DQG/tempestuous-temperaments'},
  'Mobile Suit Gundam Wing': {1:'https://www.crunchyroll.com/watch/GR2PDVDMR/the-shooting-star-she-saw'},
  'Cowboy Bebop': {1:'https://www.crunchyroll.com/watch/G7PU4VJEJ/asteroid-blues',2:'https://www.crunchyroll.com/watch/GMKUX4GQV/stray-dog-strut'}
};
export function getEpisodeURL(title, episode) {
  return episodeLinks[title]?.[episode];
}
export function getPlaybackURL(show, episode) {
  return getEpisodeURL(show[0], episode) || link(show);
}
