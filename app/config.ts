export const wedding = {
  couple: { groom: 'Akshay Sreeraj', bride: 'Dr. Athira Soman', displayGroom: 'AKSHAY', displayBride: 'ATHIRA' },
  parents: {
    groom: ['Prof. M. Rajendran', 'Smt. C. Sreeja Rajendran'],
    bride: ['Dr. Soman', 'Dr. Jessy Soman'],
  },
  ceremony: {
    date: 'Sunday, 24 January 2027', dateCompact: '24 · JANUARY · 2027', time: 'Between 10:30 AM and 11:30 AM',
    countdownAt: '2027-01-24T10:30:00+05:30',
    venue: 'S.B. Convention Centre',
    address: 'R.B.M. Arcade, Mullan Bazar, Sree Narayanapuram, Kodungallur.',
    maps: 'https://www.google.com/maps/search/?api=1&query=S.B.%20Convention%20Centre%2C%20R.B.M.%20Arcade%2C%20Mullan%20Bazar%2C%20Sree%20Narayanapuram%2C%20Kodungallur',
  },
  reception: {
    date: 'Saturday, 30 January 2027', time: '5:00 PM to 9:00 PM',
    venue: 'Kottayil Convention Centre', address: 'Edathara, Parli, Palakkad.',
    maps: 'https://g.co/kgs/ss2A2v',
  },
  wording: {
    invitation: 'With the blessings of our families, we warmly invite you to join us as we celebrate the beginning of our new journey together.',
    reception: 'We cordially invite you and your family to grace the occasion.',
    closing: 'Your presence is our greatest gift.',
  },
  images: {
    hero: '/assets/hero/couple-hero.jpg',
    couple: ['1787896154400-1IJIAI.jpeg','1787896183627-BFAXAW.jpeg','1787896199866-H6AP2V.jpeg','1787896393439-JE12I5.jpeg','1787896429851-YYLKVI.jpeg','1787896549423-GQVWG5.jpeg'].map(n => `/assets/couple/${n}`),
    engagement: ['1787895945112-M8B0MU.jpeg','1787895966582-WKPEDV.jpeg','1787895988038-6JO4OP.jpeg','1787896043619-Z0HYDJ.jpeg','1787896057600-31J3PG.jpeg'].map(n => `/assets/engagement/${n}`),
    invitation: [1,2,3,4].map(n => `/assets/invitation/AKSHAY%20WEDS%20ATHIRA-${n}.jpg`),
  },
  music: '/assets/music/sita-kalyanam.mp3',
  website: 'https://akshay-athira.frameadsphotography.com',
}
