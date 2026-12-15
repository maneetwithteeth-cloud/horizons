// Sources: NASA Planetary Fact Sheets (nssdc.gsfc.nasa.gov/planetary/factsheet) and NASA Solar System Exploration.
export const AU = 149597870.7, LY = 9460730472580.8, C = 299792.458, VOYAGER = 17 // km/s (approx.)
export const bodies = [
 { id:'sun', name:'Sun', type:'G-type main-sequence star', radius:695700, au:0, period:'—', rotation:'≈25.4 days (equator)', temp:'Surface ≈5,500 °C; core ≈15 million °C', color:'#ffcb5c',
  desc:'The Sun holds 99.86% of the Solar System’s mass. It shines by fusing hydrogen into helium in its core.',
  facts:['Light takes about 8 min 20 s to reach Earth.','About 1.3 million Earths could fit inside it by volume.','It rotates faster at the equator than at the poles.'] },
 { id:'mercury', name:'Mercury', type:'Terrestrial planet', radius:2439.7, au:0.387, period:'87.97 days', rotation:'58.65 days', temp:'−180 °C to 430 °C', color:'#b7a99a',
  desc:'The smallest planet and closest to the Sun. With almost no atmosphere it cannot hold heat, so day and night temperatures differ enormously.',
  facts:['A year is shorter than its solar day: noon to noon takes about 176 Earth days.','Water ice exists in permanently shadowed polar craters.','It is only slightly larger than Earth’s Moon.'] },
 { id:'venus', name:'Venus', type:'Terrestrial planet', radius:6051.8, au:0.723, period:'224.7 days', rotation:'243 days (retrograde)', temp:'≈465 °C surface', color:'#e8c07a',
  desc:'Similar in size to Earth, but with a thick carbon-dioxide atmosphere that traps heat, making it the hottest planet.',
  facts:['It spins backwards compared with most planets.','Surface pressure is about 92 times Earth’s.','A day on Venus is longer than its year.'] },
 { id:'earth', name:'Earth', type:'Terrestrial planet', radius:6371.0, au:1.0, period:'365.25 days', rotation:'23.93 hours', temp:'Mean ≈15 °C', color:'#4f8fe8',
  desc:'The only known world with life and liquid water on its surface. Its atmosphere and magnetic field protect that life.',
  facts:['About 71% of the surface is covered by water.','Axial tilt of 23.4° gives us seasons.','It is the densest planet in the Solar System.'] },
 { id:'mars', name:'Mars', type:'Terrestrial planet', radius:3389.5, au:1.524, period:'687 days', rotation:'24.62 hours', temp:'Mean ≈−65 °C', color:'#d2693f',
  desc:'A cold desert world with the largest volcano in the Solar System. Evidence shows liquid water once flowed on its surface.',
  facts:['Olympus Mons is roughly 22 km tall.','It has two small moons, Phobos and Deimos.','Its red colour comes from iron oxide dust.'] },
 { id:'jupiter', name:'Jupiter', type:'Gas giant', radius:69911, au:5.203, period:'11.86 years', rotation:'9.93 hours', temp:'≈−110 °C at the 1-bar level', color:'#d8a878',
  desc:'The largest planet, mostly hydrogen and helium. Its strong gravity shapes the orbits of many smaller bodies.',
  facts:['The Great Red Spot is a storm wider than Earth.','It has the shortest day of any planet.','It has more than 90 confirmed moons.'] },
 { id:'saturn', name:'Saturn', type:'Gas giant', radius:58232, au:9.537, period:'29.4 years', rotation:'10.7 hours', temp:'≈−140 °C at the 1-bar level', color:'#e3cf94',
  desc:'Famous for its ring system made mostly of water-ice particles. It is the least dense planet.',
  facts:['Its average density is lower than water’s.','Rings span about 280,000 km but are often only ~10 m thick.','Moon Titan has a thick atmosphere and methane lakes.'] },
 { id:'uranus', name:'Uranus', type:'Ice giant', radius:25362, au:19.19, period:'84 years', rotation:'17.2 hours (retrograde)', temp:'≈−195 °C at the 1-bar level', color:'#8fd9e0',
  desc:'An ice giant that rotates on its side, tilted about 98° to its orbit, so its seasons last decades.',
  facts:['Discovered in 1781 by William Herschel.','Voyager 2 is the only spacecraft to have visited it (1986).','It has faint rings and 27 known moons.'] },
 { id:'neptune', name:'Neptune', type:'Ice giant', radius:24622, au:30.07, period:'164.8 years', rotation:'16.1 hours', temp:'≈−200 °C at the 1-bar level', color:'#4a6ee0',
  desc:'The most distant planet, a dark, cold, windy ice giant found by mathematical prediction before it was seen.',
  facts:['Winds exceed 2,000 km/h.','It completed its first observed orbit since discovery in 2011.','Voyager 2 visited it in 1989.'] },
]
// Not a planet: used by the calculator for a sense of interstellar scale.
export const extras = [{ id:'proxima', name:'Proxima Centauri (nearest star)', au:4.2465*LY/AU }]
export const dailyFacts = [
 'A day on Venus is longer than a year on Venus.','Neutron stars can spin hundreds of times per second.','Light from the Sun is about 8 minutes and 20 seconds old when it reaches Earth.',
 'The Milky Way contains an estimated 100–400 billion stars.','Saturn’s average density is less than that of water.','The Andromeda Galaxy is about 2.5 million light-years away.',
 'Voyager 1, launched in 1977, is the most distant human-made object.','Footprints on the Moon can last millions of years because there is no wind.',
 'A year on Mercury lasts just 88 Earth days.','The Moon drifts away from Earth by about 3.8 cm every year.','Venus is the hottest planet, hotter even than Mercury, at about 465 °C.',
 'Neptune takes about 165 Earth years to orbit the Sun once.','Sunlight takes about 5.5 hours to reach Pluto.','A day on Mars, called a sol, lasts about 24 hours and 37 minutes.',
 'Saturn’s rings are made mostly of water ice.','Olympus Mons on Mars is about 2.5 times taller than Mount Everest.',
]
export const topics = [
 { id:'galaxies', title:'Galaxies', blurb:'Giant systems of stars, gas, dust and dark matter held together by gravity.', body:'Our Milky Way is a barred spiral galaxy. Galaxies come as spirals, ellipticals and irregulars, and the Universe contains hundreds of billions of them.', term:['Light-year','The distance light travels in one year, about 9.46 trillion km.'] },
 { id:'stars', title:'Stars', blurb:'Huge balls of hot gas powered by nuclear fusion.', body:'Stars are born in clouds of gas and dust. Massive stars live fast and end as supernovae; Sun-like stars end as white dwarfs.', term:['Fusion','Nuclei joining together and releasing energy, as hydrogen becomes helium in the Sun.'] },
 { id:'blackholes', title:'Black holes', blurb:'Regions where gravity is so strong that not even light can escape.', body:'Many form when massive stars collapse. Supermassive black holes sit at the centres of most large galaxies, including Sagittarius A* in ours. The first image of a black hole’s shadow (M87*) came from the Event Horizon Telescope in 2019.', term:['Event horizon','The boundary around a black hole beyond which nothing can return.'] },
 { id:'nebulae', title:'Nebulae', blurb:'Clouds of gas and dust in space.', body:'Some are stellar nurseries where new stars form, like the Orion Nebula. Others are the glowing remains of dying stars or supernova explosions.', term:['Nebula','Latin for “cloud”.'] },
 { id:'exoplanets', title:'Exoplanets', blurb:'Planets orbiting stars other than our Sun.', body:'Thousands are confirmed (NASA’s Exoplanet Archive keeps the live count). Most are found when a planet dims its star as it passes in front, called the transit method.', term:['Habitable zone','The range of distances from a star where liquid water could exist on a planet’s surface.'] },
]

// ---- Added data -------------------------------------------------------------------------------------------------
// Moon counts change as new moons are confirmed. Jupiter/Saturn follow the Minor Planet Center announcements of
// 16 March 2026; the rest follow NASA (Space Place / Solar System Exploration). Atmosphere: NASA planetary fact sheets.
export const MOONS_AS_OF = 'March 2026'
const EXTRA = {
  sun: { moons: null, atmo: 'Hydrogen (~73%) and helium (~25%) by mass' },
  mercury: { moons: 0, atmo: 'Extremely thin exosphere: oxygen, sodium, hydrogen, helium, potassium' },
  venus: { moons: 0, atmo: 'Carbon dioxide (~96.5%) and nitrogen (~3.5%)' },
  earth: { moons: 1, atmo: 'Nitrogen (~78%) and oxygen (~21%)' },
  mars: { moons: 2, atmo: 'Carbon dioxide (~95%); pressure under 1% of Earth’s' },
  jupiter: { moons: 101, atmo: 'Hydrogen (~90%) and helium (~10%)' },
  saturn: { moons: 285, atmo: 'Hydrogen (~96%) and helium (~3%)' },
  uranus: { moons: 29, atmo: 'Hydrogen (~83%), helium (~15%), methane (~2%)' },
  neptune: { moons: 16, atmo: 'Hydrogen (~80%), helium (~19%), methane (~1.5%)' },
}
bodies.forEach(b => Object.assign(b, EXTRA[b.id]))
export const moon = { name: 'Moon', radius: 1737.4, distKm: 384400 } // mean radius; average distance from Earth (NASA)
// Mission facts checked against NASA mission pages.
export const missions = [
 { id: 'voyager1', name: 'Voyager 1', date: '1977-09-05', dateLabel: 'Launched September 5, 1977', headline: 'The first spacecraft to cross into interstellar space.',
   facts: ['It flew past Jupiter and Saturn after launching just after its twin, Voyager 2.', 'On August 25, 2012 it crossed the heliopause, the edge of the Sun’s wind. Scientists confirmed this in 2013.'], url: 'https://science.nasa.gov/mission/voyager/voyager-1/' },
 { id: 'newhorizons', name: 'New Horizons', date: '2006-01-19', dateLabel: 'Launched January 19, 2006', headline: 'The first spacecraft to fly past Pluto.',
   facts: ['A Jupiter gravity assist on February 28, 2007 sped it on its way.', 'On July 14, 2015 it passed about 12,500 km above Pluto, then flew past the Kuiper Belt object Arrokoth on January 1, 2019.'], url: 'https://science.nasa.gov/mission/new-horizons/' },
 { id: 'perseverance', name: 'Perseverance', date: '2020-07-30', dateLabel: 'Launched July 30, 2020', headline: 'A Mars rover searching for signs of ancient life.',
   facts: ['It landed on February 18, 2021 in Jezero Crater, a crater about 45 km wide that scientists believe once held a lake and river delta.', 'It collects rock and soil core samples that a future mission could bring back to Earth.'], url: 'https://science.nasa.gov/mission/Mars-2020-perseverance/' },
 { id: 'webb', name: 'James Webb Space Telescope', date: '2021-12-25', dateLabel: 'Launched December 25, 2021', headline: 'The largest space telescope, built to see in infrared light.',
   facts: ['Its 6.5 m mirror is made of 18 hexagonal segments and was folded to fit inside the rocket.', 'It orbits the Sun near the Sun–Earth L2 point, about 1.5 million km from Earth.'], url: 'https://science.nasa.gov/missions/webb/nasas-webb-telescope-launches-to-see-first-galaxies-distant-worlds' },
]
