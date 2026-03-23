require('dotenv').config();
const connectDB = require('../config/database');
const { Category } = require('../models/index');
const User = require('../models/User');
const Content = require('../models/Content');

const PHOTOS = {
  anastasia: [
    'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=80',
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80',
    'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&q=80',
    'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=600&q=80',
    'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=80',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80',
    'https://images.unsplash.com/photo-1519456264917-42d0aa2e0625?w=600&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=80',
  ],
  luna: [
    'https://images.unsplash.com/photo-1526510747491-58f928ec870f?w=600&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&q=80',
    'https://images.unsplash.com/photo-1485178575877-1a13bf489dfe?w=600&q=80',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80',
    'https://images.unsplash.com/photo-1496440737103-cd596325d314?w=600&q=80',
  ],
  sofia: [
    'https://images.unsplash.com/photo-1523264939339-c89f9dadde2e?w=600&q=80',
    'https://images.unsplash.com/photo-1504703395950-b89145a5425b?w=600&q=80',
    'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=600&q=80',
    'https://images.unsplash.com/photo-1514315384763-ba401779410f?w=600&q=80',
    'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=600&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80',
  ],
  natasha: [
    'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=600&q=80',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80',
    'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&q=80',
    'https://images.unsplash.com/photo-1548142813-c348350df52b?w=600&q=80',
    'https://images.unsplash.com/photo-1546961342-ea5f73581922?w=600&q=80',
    'https://images.unsplash.com/photo-1564564244660-5d73c057f2d2?w=600&q=80',
    'https://images.unsplash.com/photo-1463453091185-61582044d556?w=600&q=80',
  ],
  mia: [
    'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=600&q=80',
    'https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=600&q=80',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    'https://images.unsplash.com/photo-1516802273409-68526ee1bdd6?w=600&q=80',
    'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=600&q=80',
    'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&q=80',
    'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=600&q=80',
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80',
  ],
  isabella: [
    'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&q=80',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80',
    'https://images.unsplash.com/photo-1592621385612-4d7129426394?w=600&q=80',
    'https://images.unsplash.com/photo-1601412436009-d964bd02edbc?w=600&q=80',
    'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&q=80',
    'https://images.unsplash.com/photo-1596215143422-f4e22a3eecea?w=600&q=80',
    'https://images.unsplash.com/photo-1597586124394-fbd6ef244026?w=600&q=80',
  ],
};

const VIDEOS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
];

function ph(urls, free) {
  return urls.map((url, i) => ({
    originalUrl: url, blurredUrl: url,
    thumbnailUrl: url.replace('w=600','w=150'),
    width:600, height:800, isPremium: i >= free
  }));
}
function da(n) { return new Date(Date.now()-n*86400000); }

async function seed() {
  await connectDB();
  console.log('\n🌱 ParagonX — Full Seed\n');

  await Category.deleteMany({});
  const cats = await Category.insertMany([
    {name:'Fashion',   slug:'fashion',   color:'#7B4A6B',isNewCategory:true, isPremium:true, order:1},
    {name:'Boudoir',   slug:'boudoir',   color:'#6B2A4A',isNewCategory:false,isPremium:true, order:2},
    {name:'Dark',      slug:'dark',      color:'#2A2A3A',isNewCategory:true, isPremium:true, order:3},
    {name:'Vintage',   slug:'vintage',   color:'#8B7355',isNewCategory:false,isPremium:false,order:4},
    {name:'Nature',    slug:'nature',    color:'#4A7B5A',isNewCategory:true, isPremium:false,order:5},
    {name:'Beach',     slug:'beach',     color:'#2A6B8B',isNewCategory:false,isPremium:false,order:6},
    {name:'Outdoor',   slug:'outdoor',   color:'#3A6B4A',isNewCategory:false,isPremium:false,order:7},
    {name:'Nostalgia', slug:'nostalgia', color:'#7B6B8A',isNewCategory:false,isPremium:false,order:8},
    {name:'Fantasy',   slug:'fantasy',   color:'#4A2A6B',isNewCategory:true, isPremium:true, order:9},
    {name:'Cosplay',   slug:'cosplay',   color:'#6B4A2A',isNewCategory:true, isPremium:false,order:10},
    {name:'Arts',      slug:'arts',      color:'#8B6914',isNewCategory:true, isPremium:false,order:11},
    {name:'Live',      slug:'live',      color:'#F44336',isNewCategory:true, isPremium:true, order:12},
  ]);
  const C = {};
  cats.forEach(c => C[c.slug] = c._id);
  console.log(`✅ ${cats.length} categories`);

  await User.deleteMany({});
  const users = [];
  const usersData = [
    {username:'admin',        email:'admin@exclusivr.com',   password:'admin123',   displayName:'Admin',           role:'admin',   isPremium:true},
    {username:'john_doe',     email:'john@test.com',         password:'test123',    displayName:'John Doe',        role:'user',    isPremium:false},
    {username:'alice_vip',    email:'alice@test.com',        password:'test123',    displayName:'Alice Premium',   role:'user',    isPremium:true, premiumExpiresAt:new Date('2026-12-31')},
    {username:'bob_gold',     email:'bob@test.com',          password:'test123',    displayName:'Bob Gold',        role:'user',    isPremium:true, premiumExpiresAt:new Date('2026-12-31')},
    {username:'sarah_free',   email:'sarah@test.com',        password:'test123',    displayName:'Sarah Smith',     role:'user',    isPremium:false},
    {username:'anastasia_m',  email:'anastasia@exclusivr.com',password:'creator123',displayName:'Anastasia Mihaylova',role:'creator',isPremium:true,bio:'Fine art photographer · Prague',avatar:PHOTOS.anastasia[0]},
    {username:'luna_artiste', email:'luna@exclusivr.com',    password:'creator123', displayName:'Luna Artiste',    role:'creator', isPremium:true,bio:'Dark conceptual · Paris',avatar:PHOTOS.luna[0]},
    {username:'sofia_v',      email:'sofia@exclusivr.com',   password:'creator123', displayName:'Sofia Valentina', role:'creator', isPremium:true,bio:'Fashion & editorial · Milan',avatar:PHOTOS.sofia[0]},
    {username:'natasha_k',    email:'natasha@exclusivr.com', password:'creator123', displayName:'Natasha Kowalski',role:'creator', isPremium:true,bio:'Boudoir & editorial · Warsaw',avatar:PHOTOS.natasha[0]},
    {username:'mia_chen',     email:'mia@exclusivr.com',     password:'creator123', displayName:'Mia Chen',        role:'creator', isPremium:true,bio:'Minimalist photography · Tokyo',avatar:PHOTOS.mia[0]},
    {username:'isabella_r',   email:'isabella@exclusivr.com',password:'creator123', displayName:'Isabella Rossi',  role:'creator', isPremium:true,bio:'Vintage & retro · Milan',avatar:PHOTOS.isabella[0]},
  ];
  for (const u of usersData) { users.push(await User.create(u)); }
  const U = {};
  users.forEach(u => U[u.username] = u);
  console.log(`✅ ${users.length} users`);

  await Content.deleteMany({});
  const docs = [
    // Anastasia — 6 series
    {title:'Emerald Isle',    creator:U.anastasia_m, creatorName:'Anastasia Mihaylova',creatorAvatar:PHOTOS.anastasia[0],type:'photo_series',photos:ph(PHOTOS.anastasia,4),coverImage:PHOTOS.anastasia[0],isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:1842,views:12430,createdAt:da(3), categories:[C.nature,C.outdoor],tags:['portrait','nature'],isPublished:true},
    {title:'Morning Light',   creator:U.anastasia_m, creatorName:'Anastasia Mihaylova',creatorAvatar:PHOTOS.anastasia[0],type:'photo_series',photos:ph([...PHOTOS.anastasia].reverse(),8),coverImage:PHOTOS.anastasia[7],isFree:true, freePhotoCount:8,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:true, likes:2103,views:18920,createdAt:da(10),categories:[C.nature],tags:['morning'],isPublished:true},
    {title:'Midsummer Dream', creator:U.anastasia_m, creatorName:'Anastasia Mihaylova',creatorAvatar:PHOTOS.anastasia[0],type:'photo_series',photos:ph(PHOTOS.anastasia,3),coverImage:PHOTOS.anastasia[1],isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:3241,views:28100,createdAt:da(21),categories:[C.fantasy],tags:['floral'],isPublished:true},
    {title:'Golden Hour',     creator:U.anastasia_m, creatorName:'Anastasia Mihaylova',creatorAvatar:PHOTOS.anastasia[0],type:'photo_series',photos:ph(PHOTOS.anastasia.slice(1),3),coverImage:PHOTOS.anastasia[2],isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:false,likes:890, views:5200, createdAt:da(2), categories:[C.outdoor],tags:['golden'],isPublished:true},
    {title:'Autumn Whisper',  creator:U.anastasia_m, creatorName:'Anastasia Mihaylova',creatorAvatar:PHOTOS.anastasia[0],type:'photo_series',photos:ph(PHOTOS.anastasia.slice(2),2),coverImage:PHOTOS.anastasia[3],isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:false,isFeatured:false,isTopRated:false,likes:1100,views:8400, createdAt:da(45),categories:[C.nostalgia],tags:['autumn'],isPublished:true},
    {title:'Bohemian Soul',   creator:U.anastasia_m, creatorName:'Anastasia Mihaylova',creatorAvatar:PHOTOS.anastasia[0],type:'photo_series',photos:ph(PHOTOS.anastasia.slice(3),4),coverImage:PHOTOS.anastasia[4],isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:true, isFeatured:false,isTopRated:true, likes:2200,views:15000,createdAt:da(1), categories:[C.outdoor],tags:['bohemian'],isPublished:true},

    // Luna — 6 series
    {title:'Dark Isle',       creator:U.luna_artiste,creatorName:'Luna Artiste',       creatorAvatar:PHOTOS.luna[0],   type:'photo_series',photos:ph(PHOTOS.luna,2),coverImage:PHOTOS.luna[0],isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:false,likes:776, views:4100, createdAt:da(0), categories:[C.dark],tags:['dark'],isPublished:true},
    {title:'Midnight Bloom',  creator:U.luna_artiste,creatorName:'Luna Artiste',       creatorAvatar:PHOTOS.luna[0],   type:'photo_series',photos:ph([...PHOTOS.luna].reverse(),4),coverImage:PHOTOS.luna[1],isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:false,isTopRated:true, likes:1234,views:8900, createdAt:da(7), categories:[C.dark,C.fantasy],tags:['midnight'],isPublished:true},
    {title:'Shadow Portraits',creator:U.luna_artiste,creatorName:'Luna Artiste',       creatorAvatar:PHOTOS.luna[0],   type:'photo_series',photos:ph(PHOTOS.luna.slice(1),3),coverImage:PHOTOS.luna[2],isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:false,isFeatured:false,isTopRated:false,likes:567, views:3200, createdAt:da(14),categories:[C.dark,C.boudoir],tags:['shadow'],isPublished:true},
    {title:'Eclipse',         creator:U.luna_artiste,creatorName:'Luna Artiste',       creatorAvatar:PHOTOS.luna[0],   type:'photo_series',photos:ph(PHOTOS.luna.slice(2),2),coverImage:PHOTOS.luna[3],isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:false,likes:445, views:2800, createdAt:da(2), categories:[C.dark,C.fashion],tags:['eclipse'],isPublished:true},
    {title:'Neon Ghost',      creator:U.luna_artiste,creatorName:'Luna Artiste',       creatorAvatar:PHOTOS.luna[0],   type:'photo_series',photos:ph(PHOTOS.luna.slice(3),4),coverImage:PHOTOS.luna[4],isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:false,isTopRated:false,likes:890, views:6100, createdAt:da(30),categories:[C.dark],tags:['neon'],isPublished:true},
    {title:'Obsidian Dreams', creator:U.luna_artiste,creatorName:'Luna Artiste',       creatorAvatar:PHOTOS.luna[0],   type:'photo_series',photos:ph(PHOTOS.luna.slice(0,6),3),coverImage:PHOTOS.luna[5],isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:true, likes:1800,views:13000,createdAt:da(4), categories:[C.dark,C.boudoir],tags:['obsidian'],isPublished:true},

    // Sofia — 6 series
    {title:'La Dolce Vita',   creator:U.sofia_v,     creatorName:'Sofia Valentina',    creatorAvatar:PHOTOS.sofia[0],  type:'photo_series',photos:ph(PHOTOS.sofia,4),coverImage:PHOTOS.sofia[0],isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:4521,views:32000,createdAt:da(5), categories:[C.fashion,C.outdoor],tags:['italy'],isPublished:true},
    {title:'Riviera',         creator:U.sofia_v,     creatorName:'Sofia Valentina',    creatorAvatar:PHOTOS.sofia[0],  type:'photo_series',photos:ph([...PHOTOS.sofia].reverse(),3),coverImage:PHOTOS.sofia[1],isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:true, likes:5210,views:41000,createdAt:da(4), categories:[C.beach,C.fashion],tags:['riviera'],isPublished:true},
    {title:'Garden of Eden',  creator:U.sofia_v,     creatorName:'Sofia Valentina',    creatorAvatar:PHOTOS.sofia[0],  type:'photo_series',photos:ph(PHOTOS.sofia.slice(2),8),coverImage:PHOTOS.sofia[2],isFree:true, freePhotoCount:8,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:false,likes:3100,views:22000,createdAt:da(30),categories:[C.outdoor],tags:['garden'],isPublished:true},
    {title:'Venetian Nights', creator:U.sofia_v,     creatorName:'Sofia Valentina',    creatorAvatar:PHOTOS.sofia[0],  type:'photo_series',photos:ph(PHOTOS.sofia.slice(1),4),coverImage:PHOTOS.sofia[3],isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:false,isTopRated:true, likes:2890,views:19200,createdAt:da(12),categories:[C.nostalgia,C.fashion],tags:['venice'],isPublished:true},
    {title:'Amalfi Coast',    creator:U.sofia_v,     creatorName:'Sofia Valentina',    creatorAvatar:PHOTOS.sofia[0],  type:'photo_series',photos:ph(PHOTOS.sofia.slice(3),3),coverImage:PHOTOS.sofia[4],isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:false,isFeatured:false,isTopRated:true, likes:3400,views:25000,createdAt:da(18),categories:[C.beach],tags:['amalfi'],isPublished:true},
    {title:'Sicilian Summer', creator:U.sofia_v,     creatorName:'Sofia Valentina',    creatorAvatar:PHOTOS.sofia[0],  type:'photo_series',photos:ph(PHOTOS.sofia.slice(0,6),4),coverImage:PHOTOS.sofia[5],isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:false,likes:1500,views:9000, createdAt:da(1), categories:[C.beach,C.outdoor],tags:['sicily'],isPublished:true},

    // Natasha — 7 series
    {title:'Velvet Room',     creator:U.natasha_k,   creatorName:'Natasha Kowalski',   creatorAvatar:PHOTOS.natasha[0],type:'photo_series',photos:ph(PHOTOS.natasha,2),coverImage:PHOTOS.natasha[0],isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:6100,views:48000,createdAt:da(6), categories:[C.boudoir,C.dark],tags:['boudoir'],isPublished:true},
    {title:'Red Silk',        creator:U.natasha_k,   creatorName:'Natasha Kowalski',   creatorAvatar:PHOTOS.natasha[0],type:'photo_series',photos:ph([...PHOTOS.natasha].reverse(),2),coverImage:PHOTOS.natasha[1],isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:7300,views:55000,createdAt:da(15),categories:[C.boudoir,C.fashion],tags:['red','silk'],isPublished:true},
    {title:'Obsidian',        creator:U.natasha_k,   creatorName:'Natasha Kowalski',   creatorAvatar:PHOTOS.natasha[0],type:'photo_series',photos:ph(PHOTOS.natasha.slice(1),1),coverImage:PHOTOS.natasha[2],isFree:false,freePhotoCount:1,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:true, likes:4400,views:35000,createdAt:da(3), categories:[C.dark,C.boudoir],tags:['obsidian'],isPublished:true},
    {title:'Free Spirit',     creator:U.natasha_k,   creatorName:'Natasha Kowalski',   creatorAvatar:PHOTOS.natasha[0],type:'photo_series',photos:ph(PHOTOS.natasha.slice(2),8),coverImage:PHOTOS.natasha[3],isFree:true, freePhotoCount:8,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:false,likes:2400,views:19800,createdAt:da(40),categories:[C.outdoor],tags:['free'],isPublished:true},
    {title:'White Noise',     creator:U.natasha_k,   creatorName:'Natasha Kowalski',   creatorAvatar:PHOTOS.natasha[0],type:'photo_series',photos:ph(PHOTOS.natasha.slice(0,6),3),coverImage:PHOTOS.natasha[4],isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:true, isFeatured:false,isTopRated:false,likes:1800,views:12300,createdAt:da(1), categories:[C.boudoir],tags:['minimal'],isPublished:true},
    {title:'Satin Dreams',    creator:U.natasha_k,   creatorName:'Natasha Kowalski',   creatorAvatar:PHOTOS.natasha[0],type:'photo_series',photos:ph(PHOTOS.natasha.slice(3),3),coverImage:PHOTOS.natasha[5],isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:false,isFeatured:false,isTopRated:true, likes:3100,views:23000,createdAt:da(28),categories:[C.boudoir,C.fashion],tags:['satin'],isPublished:true},
    {title:'Warsaw Winter',   creator:U.natasha_k,   creatorName:'Natasha Kowalski',   creatorAvatar:PHOTOS.natasha[0],type:'photo_series',photos:ph(PHOTOS.natasha,4),coverImage:PHOTOS.natasha[6],isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:4800,views:36000,createdAt:da(20),categories:[C.fashion],tags:['winter'],isPublished:true},

    // Mia — 5 series
    {title:'Zen Garden',      creator:U.mia_chen,    creatorName:'Mia Chen',           creatorAvatar:PHOTOS.mia[0],    type:'photo_series',photos:ph(PHOTOS.mia,8),coverImage:PHOTOS.mia[0],isFree:true, freePhotoCount:8,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:true, likes:1500,views:12000,createdAt:da(20),categories:[C.nature],tags:['zen'],isPublished:true},
    {title:'Cherry Blossom',  creator:U.mia_chen,    creatorName:'Mia Chen',           creatorAvatar:PHOTOS.mia[0],    type:'photo_series',photos:ph([...PHOTOS.mia].reverse(),3),coverImage:PHOTOS.mia[1],isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:3800,views:27000,createdAt:da(8), categories:[C.nature,C.nostalgia],tags:['sakura'],isPublished:true},
    {title:'Porcelain',       creator:U.mia_chen,    creatorName:'Mia Chen',           creatorAvatar:PHOTOS.mia[0],    type:'photo_series',photos:ph(PHOTOS.mia.slice(1),2),coverImage:PHOTOS.mia[2],isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:true, isFeatured:false,isTopRated:false,likes:890, views:6200, createdAt:da(2), categories:[C.arts],tags:['pottery'],isPublished:true},
    {title:'Bamboo Forest',   creator:U.mia_chen,    creatorName:'Mia Chen',           creatorAvatar:PHOTOS.mia[0],    type:'photo_series',photos:ph(PHOTOS.mia.slice(2),3),coverImage:PHOTOS.mia[3],isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:false,isFeatured:false,isTopRated:false,likes:1800,views:13000,createdAt:da(40),categories:[C.outdoor],tags:['japan'],isPublished:true},
    {title:'Tokyo Dawn',      creator:U.mia_chen,    creatorName:'Mia Chen',           creatorAvatar:PHOTOS.mia[0],    type:'photo_series',photos:ph(PHOTOS.mia.slice(0,6),4),coverImage:PHOTOS.mia[4],isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:true, likes:4200,views:31000,createdAt:da(3), categories:[C.fashion,C.outdoor],tags:['tokyo'],isPublished:true},

    // Isabella — 5 series
    {title:'Milano Vintage',  creator:U.isabella_r,  creatorName:'Isabella Rossi',     creatorAvatar:PHOTOS.isabella[0],type:'photo_series',photos:ph(PHOTOS.isabella,4),coverImage:PHOTOS.isabella[0],isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:false,isFeatured:true, isTopRated:true, likes:2700,views:18500,createdAt:da(9), categories:[C.vintage,C.fashion],tags:['milan'],isPublished:true},
    {title:'Roman Holiday',   creator:U.isabella_r,  creatorName:'Isabella Rossi',     creatorAvatar:PHOTOS.isabella[0],type:'photo_series',photos:ph([...PHOTOS.isabella].reverse(),8),coverImage:PHOTOS.isabella[1],isFree:true, freePhotoCount:8,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:false,likes:2100,views:16000,createdAt:da(35),categories:[C.nostalgia,C.outdoor],tags:['rome'],isPublished:true},
    {title:'1970s Reborn',    creator:U.isabella_r,  creatorName:'Isabella Rossi',     creatorAvatar:PHOTOS.isabella[0],type:'photo_series',photos:ph(PHOTOS.isabella.slice(2),2),coverImage:PHOTOS.isabella[2],isFree:false,freePhotoCount:2,isPremiumSeries:true, isNewRelease:false,isFeatured:false,isTopRated:true, likes:1900,views:14200,createdAt:da(18),categories:[C.vintage,C.fashion],tags:['retro'],isPublished:true},
    {title:'Palazzo Dreams',  creator:U.isabella_r,  creatorName:'Isabella Rossi',     creatorAvatar:PHOTOS.isabella[0],type:'photo_series',photos:ph(PHOTOS.isabella.slice(1),3),coverImage:PHOTOS.isabella[3],isFree:false,freePhotoCount:3,isPremiumSeries:true, isNewRelease:false,isFeatured:false,isTopRated:false,likes:1200,views:8800, createdAt:da(50),categories:[C.nostalgia],tags:['palazzo'],isPublished:true},
    {title:'Florentine Grace',creator:U.isabella_r,  creatorName:'Isabella Rossi',     creatorAvatar:PHOTOS.isabella[0],type:'photo_series',photos:ph(PHOTOS.isabella.slice(0,6),4),coverImage:PHOTOS.isabella[4],isFree:false,freePhotoCount:4,isPremiumSeries:true, isNewRelease:true, isFeatured:true, isTopRated:true, likes:3300,views:24000,createdAt:da(5), categories:[C.vintage,C.fashion],tags:['florence'],isPublished:true},

    // Videos
    {title:'Behind Emerald Isle',creator:U.anastasia_m,creatorName:'Anastasia Mihaylova',creatorAvatar:PHOTOS.anastasia[0],type:'video',photos:[],videoUrl:VIDEOS[0],videoThumbnail:PHOTOS.anastasia[0],videoDuration:'01:22',coverImage:PHOTOS.anastasia[0],isFree:false,freePhotoCount:0,isPremiumSeries:true,isNewRelease:true,isFeatured:true,isTopRated:false,likes:892,views:7200,createdAt:da(2),categories:[C.outdoor],isPublished:true},
    {title:'Dark Forest BTS',    creator:U.luna_artiste,creatorName:'Luna Artiste',      creatorAvatar:PHOTOS.luna[0],   type:'video',photos:[],videoUrl:VIDEOS[1],videoThumbnail:PHOTOS.luna[0],  videoDuration:'02:15',coverImage:PHOTOS.luna[0],   isFree:false,freePhotoCount:0,isPremiumSeries:true,isNewRelease:true,isFeatured:false,isTopRated:false,likes:445,views:3100,createdAt:da(1),categories:[C.dark],isPublished:true},
    {title:'Warsaw Studio',      creator:U.natasha_k,   creatorName:'Natasha Kowalski',  creatorAvatar:PHOTOS.natasha[0],type:'video',photos:[],videoUrl:VIDEOS[4],videoThumbnail:PHOTOS.natasha[0],videoDuration:'03:30',coverImage:PHOTOS.natasha[0],isFree:false,freePhotoCount:0,isPremiumSeries:true,isNewRelease:false,isFeatured:true,isTopRated:true,likes:3400,views:24000,createdAt:da(8),categories:[C.boudoir],isPublished:true},
    {title:'Tokyo Morning Walk',  creator:U.mia_chen,    creatorName:'Mia Chen',          creatorAvatar:PHOTOS.mia[0],    type:'video',photos:[],videoUrl:VIDEOS[3],videoThumbnail:PHOTOS.mia[0],   videoDuration:'05:00',coverImage:PHOTOS.mia[0],    isFree:true, freePhotoCount:0,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:true,likes:2100,views:16000,createdAt:da(12),categories:[C.nature],isPublished:true},
    {title:'Milan Streets',       creator:U.isabella_r,  creatorName:'Isabella Rossi',    creatorAvatar:PHOTOS.isabella[0],type:'video',photos:[],videoUrl:VIDEOS[2],videoThumbnail:PHOTOS.isabella[0],videoDuration:'04:12',coverImage:PHOTOS.isabella[0],isFree:true,freePhotoCount:0,isPremiumSeries:false,isNewRelease:false,isFeatured:false,isTopRated:false,likes:1800,views:13000,createdAt:da(20),categories:[C.fashion],isPublished:true},

    // Narratives
    {title:'Praline',      creator:U.sofia_v,    creatorName:'Sofia Valentina',   creatorAvatar:PHOTOS.sofia[0],   type:'narrative',photos:[],coverImage:PHOTOS.sofia[0],   narrativeSubtitle:'SOMETIMES A LITTLE BIT GOES A LONG WAY',narrativeText:`She walked into the patisserie like she owned it...\n\nHe wrapped it slowly. Too slowly.\n\n"The pralines are good," she said.\n\nSometimes a little bit goes a long way.`,isLastRelease:true,isFree:false,freePhotoCount:0,isPremiumSeries:false,isNewRelease:true,isFeatured:true,isTopRated:true,likes:3200,views:21000,createdAt:da(1),categories:[C.nostalgia],isPublished:true},
    {title:'Twist',        creator:U.luna_artiste,creatorName:'Luna Artiste',      creatorAvatar:PHOTOS.luna[0],    type:'narrative',photos:[],coverImage:PHOTOS.luna[1],    narrativeSubtitle:'RISK EVERYTHING FOR A GREATER REWARD',narrativeText:`The bar was closing. He was still there.\n\n"Wait," he said.\n\nShe turned. "I've been trying to forget you for six months."\n\nShe smiled. "Then stop trying."`,isFree:false,freePhotoCount:0,isPremiumSeries:true,isNewRelease:false,isFeatured:false,isTopRated:true,likes:2800,views:18000,createdAt:da(7),categories:[C.dark],isPublished:true},
    {title:'Fragrance',    creator:U.anastasia_m, creatorName:'Anastasia Mihaylova',creatorAvatar:PHOTOS.anastasia[0],type:'narrative',photos:[],coverImage:PHOTOS.anastasia[2],narrativeSubtitle:'SOME THINGS ARE BETTER LEFT UNEXPLAINED',narrativeText:`She found the bottle in her grandmother's drawer.\n\nIt smelled like 1962. Like a summer that ended too fast.\n\nSome things you carry with you not because you understand them, but because they understand you.`,isFree:true,freePhotoCount:0,isPremiumSeries:false,isNewRelease:false,isFeatured:true,isTopRated:false,likes:1400,views:9800,createdAt:da(14),categories:[C.nostalgia],isPublished:true},
  ];

  const created = await Content.insertMany(docs);
  console.log(`✅ ${created.length} content items`);
  console.log(`   📸 ${created.filter(c=>c.type==='photo_series').length} photo series`);
  console.log(`   🎥 ${created.filter(c=>c.type==='video').length} videos`);
  console.log(`   📖 ${created.filter(c=>c.type==='narrative').length} narratives`);

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('✨  PARAGON X SEED COMPLETE');
  console.log('   Free:    john@test.com / test123');
  console.log('   Premium: alice@test.com / test123');
  console.log('   Creator: natasha@exclusivr.com / creator123');
  console.log('   Admin:   admin@exclusivr.com / admin123');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  process.exit(0);
}

seed().catch(err => { console.error('❌ Seed failed:', err.message); process.exit(1); });
