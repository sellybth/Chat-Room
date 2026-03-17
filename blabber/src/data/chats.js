export const chats = [
  {
    id: 1,
    type: 'group',
    name: 'Java',
    initials: 'JV',
    color: 'linear-gradient(135deg,#441142,#862249)',
    members: ['ST','AM','KM'],
  },
  {
    id: 2,
    type: 'group',
    name: 'DBMS',
    initials: 'DB',
    color: 'linear-gradient(135deg,#862249,#C6855A)',
    members: ['ST','AM','KM'],
  },
  {
    id: 3,
    type: 'direct',
    name: 'Selly Thakkar',
    initials: 'ST',
    color: 'linear-gradient(135deg,#862249,#B44054)',
    status: 'online',
  },
  {
    id: 4,
    type: 'direct',
    name: 'Aditri Mehta',
    initials: 'AM',
    color: 'linear-gradient(135deg,#441142,#C6855A)',
    status: 'busy',
  },
  {
    id: 5,
    type: 'direct',
    name: 'Khushi Maru',
    initials: 'KM',
    color: 'linear-gradient(135deg,#1B1921,#441142)',
    status: 'offline',
  },
];

export const messages = {
  1: [
    { id:1, from:'them', sender:'Aditri',   initials:'AM', color:'linear-gradient(135deg,#441142,#C6855A)', type:'text',  text:'Hey guys, what does the fox say?',                      time:'09:22 AM', reactions:[] },
    { id:2, from:'me',                                                                                    type:'text',  text:'What? I have no idea… Mario?',                         time:'09:24 AM', reactions:[], status:'seen' },
    { id:3, from:'them', sender:'Selly', initials:'ST', color:'linear-gradient(135deg,#862249,#B44054)', type:'voice', duration:'0:18',                                              time:'09:29 AM', reactions:[] },
    { id:4, from:'me',                                                                                    type:'text',  text:"Lol wtf?\nThis is the dumbest thing I've ever heard!", time:'09:26 AM', reactions:[{emoji:'😂',count:2},{emoji:'💀',count:1}], status:'seen' },
    { id:5, from:'them', sender:'Aditri',   initials:'AM', color:'linear-gradient(135deg,#441142,#C6855A)', type:'text',  text:'Whaat?? This is not how foxes sound like 😭',           time:'09:31 AM', reactions:[] },
    { id:6, from:'me',                                                                                    type:'text',  text:'Who made this song?\nCan you send me the link?',       time:'09:33 AM', reactions:[], status:'delivered' },
  ],
  2: [
    { id:1, from:'them', sender:'Selly',  initials:'ST', color:'linear-gradient(135deg,#862249,#B44054)', type:'text', text:'Pushed the new PR for review 👀', time:'11:00 AM', reactions:[{emoji:'👍',count:2}] },
    { id:2, from:'me',                                                                                     type:'text', text:'On it, will check now',           time:'11:03 AM', reactions:[], status:'seen' },
    { id:3, from:'them', sender:'Khushi', initials:'KM', color:'linear-gradient(135deg,#1B1921,#441142)', type:'text', text:'📎 design-final-v3.fig',            time:'11:15 AM', reactions:[] },
  ],
  3: [
    { id:1, from:'them', sender:'Selly', initials:'ST', color:'linear-gradient(135deg,#862249,#B44054)', type:'text', text:'Hey! you free tomorrow for standup?', time:'Yesterday', reactions:[] },
    { id:2, from:'me',                                                                                    type:'text', text:'Yeah should be good, 10am?',          time:'Yesterday', reactions:[], status:'seen' },
    { id:3, from:'them', sender:'Selly', initials:'ST', color:'linear-gradient(135deg,#862249,#B44054)', type:'text', text:'Perfect 🙌',                           time:'09:00 AM', reactions:[] },
  ],
  4: [
    { id:1, from:'them', sender:'Aditri', initials:'AM', color:'linear-gradient(135deg,#441142,#C6855A)', type:'text', text:'Did you see the new Figma update?', time:'12:20 PM', reactions:[] },
    { id:2, from:'me',                                                                                   type:'text', text:'Not yet, what changed?',           time:'12:22 PM', reactions:[], status:'seen' },
    { id:3, from:'them', sender:'Aditri', initials:'AM', color:'linear-gradient(135deg,#441142,#C6855A)', type:'text', text:'Dev mode is actually insane now. No need for that extra plugin anymore', time:'12:35 PM', reactions:[{emoji:'🔥',count:1}] },
  ],
  5: [
    { id:1, from:'them', sender:'Khushi', initials:'KM', color:'linear-gradient(135deg,#1B1921,#441142)', type:'text',   text:'Can we hop on a quick call?', time:'11:40 AM', reactions:[] },
    { id:2, from:'me',                                                                                     type:'text',   text:'Sure, calling now',            time:'11:45 AM', reactions:[], status:'seen' },
    { id:3, from:'them', sender:'Khushi', initials:'KM', color:'linear-gradient(135deg,#1B1921,#441142)', type:'system', text:'📹 Video call ended · 3 min',  time:'11:48 AM' },
  ],
  
};
