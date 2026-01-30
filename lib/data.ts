import type { CommunityPost, FarmingGuide } from './types';
import { PlaceHolderImages } from './placeholder-images';

const postImage1 = PlaceHolderImages.find(img => img.id === 'postImage1');
const postImage2 = PlaceHolderImages.find(img => img.id === 'postImage2');
const postImage3 = PlaceHolderImages.find(img => img.id === 'postImage3');

// Find images for each cultivation step
const wheatSowing = PlaceHolderImages.find(img => img.id === 'wheatSowing');
const wheatGermination = PlaceHolderImages.find(img => img.id === 'wheatGermination');
const wheatTillering = PlaceHolderImages.find(img => img.id === 'wheatTillering');
const wheatFlowering = PlaceHolderImages.find(img => img.id === 'wheatFlowering');
const wheatHarvest = PlaceHolderImages.find(img => img.id === 'wheatHarvest');

const cornSowing = PlaceHolderImages.find(img => img.id === 'cornSowing');
const cornVE = PlaceHolderImages.find(img => img.id === 'cornVE');
const cornV6 = PlaceHolderImages.find(img => img.id === 'cornV6');
const cornTasseling = PlaceHolderImages.find(img => img.id === 'cornTasseling');
const cornHarvest = PlaceHolderImages.find(img => img.id === 'cornHarvest');

const tomatoSeeds = PlaceHolderImages.find(img => img.id === 'tomatoSeeds');
const tomatoSeedling = PlaceHolderImages.find(img => img.id === 'tomatoSeedling');
const tomatoFlowering = PlaceHolderImages.find(img => img.id === 'tomatoFlowering');
const tomatoFruiting = PlaceHolderImages.find(img => img.id === 'tomatoFruiting');
const tomatoHarvest = PlaceHolderImages.find(img => img.id === 'tomatoHarvest');


export const communityPosts: CommunityPost[] = [
  {
    id: 1,
    author: 'Farmer John',
    avatar: 'https://picsum.photos/seed/fj/100/100',
    time: '2 hours ago',
    content: 'Just finished planting my sunflowers for the season! The soil felt perfect today. Hoping for a great yield this year. Anyone else growing sunflowers?',
    image: postImage1?.imageUrl,
    imageHint: postImage1?.imageHint,
    comments: [
      { author: 'Sally Fields', avatar: 'https://picsum.photos/seed/sf/100/100', comment: 'Looking good, John! We planted ours last week. Make sure to watch out for downy mildew.' },
      { author: 'Old MacDonald', avatar: 'https://picsum.photos/seed/om/100/100', comment: 'I recommend a bit of extra potassium in your fertilizer mix around mid-season. Works wonders for head size.' },
    ],
  },
  {
    id: 2,
    author: 'AgriCorp Inc.',
    avatar: 'https://picsum.photos/seed/ac/100/100',
    time: '5 hours ago',
    content: 'Our new autonomous tractor is putting in the work. Efficiency is up 20% this planting season. The future of farming is now!',
    image: postImage2?.imageUrl,
    imageHint: postImage2?.imageHint,
    comments: [
      { author: 'Techie Tom', avatar: 'https://picsum.photos/seed/tt/100/100', comment: 'Wow, that\'s impressive! What model is that?' },
      { author: 'Farmer John', avatar: 'https://picsum.photos/seed/fj/100/100', comment: 'Still prefer the feel of the old diesel, but you can\'t argue with those numbers.' },
    ],
  },
  {
    id: 3,
    author: 'Jane Doe',
    avatar: 'https://picsum.photos/seed/jd/100/100',
    time: '1 day ago',
    content: 'Corn is looking healthy and green. The recent rains were a blessing. How is everyone else\'s crop doing after the wet weather?',
    image: postImage3?.imageUrl,
    imageHint: postImage3?.imageHint,
    comments: [
      { author: 'Weather Wendy', avatar: 'https://picsum.photos/seed/ww/100/100', comment: 'My fields are a bit waterlogged. Concerned about root rot.' },
      { author: 'Old MacDonald', avatar: 'https://picsum.photos/seed/om/100/100', comment: 'A light application of a nitrogen-rich fertilizer can help it bounce back after the heavy rain.' },
      { author: 'Sally Fields', avatar: 'https://picsum.photos/seed/sf/100/100', comment: 'Agreed with Mac. Also, check for any fungal growth. The humidity is perfect for it.' },
    ],
  },
];

export const farmingGuides: FarmingGuide[] = [
  {
    crop: 'Wheat',
    description: 'A comprehensive visual guide to growing healthy wheat, from sowing the seeds to a golden harvest.',
    timeline: [
      { 
        name: 'Sowing (Weeks 1-2, Oct-Dec)', 
        description: 'Prepare a fine, well-drained seedbed. Sow high-quality seeds 1.5 to 2 inches deep. The image shows a tractor with a seed drill creating uniform rows. This ensures good germination and a healthy plant stand. Proper seed treatment is crucial to prevent early diseases.', 
        image: wheatSowing?.imageUrl || '',
        imageHint: wheatSowing?.imageHint || ''
      },
      { 
        name: 'Germination & Crown Root (Weeks 3-4)', 
        description: 'Tiny green shoots will emerge. The first irrigation at the Crown Root Initiation (CRI) stage, around 20-25 days after sowing, is critical. The plant establishes its root system now, which is vital for nutrient uptake. The plant will look like a small tuft of grass.', 
        image: wheatGermination?.imageUrl || '',
        imageHint: wheatGermination?.imageHint || ''
      },
      { 
        name: 'Tillering Stage (Weeks 5-9)', 
        description: 'The plant starts producing multiple stems (tillers) from its base. Apply the first top dressing of nitrogen fertilizer to encourage vigorous tiller growth. A healthy plant will have several strong tillers, as seen in the image, leading to more grain heads.', 
        image: wheatTillering?.imageUrl || '',
        imageHint: wheatTillering?.imageHint || ''
      },
      { 
        name: 'Flowering (Weeks 15-17)', 
        description: 'The wheat heads, or spikes, are fully emerged and begin to flower. This is a sensitive stage where adequate moisture is important for pollination and grain setting. The field will have a distinct look with pollen-shedding anthers visible on the heads.', 
        image: wheatFlowering?.imageUrl || '',
        imageHint: wheatFlowering?.imageHint || ''
      },
      { 
        name: 'Harvesting (Weeks 20-22, Mar-Apr)', 
        description: 'Harvest when the grains are hard, can\'t be dented with a fingernail, and the straw is golden yellow and dry. The moisture content should be around 12-14%. The image shows a combine harvester cutting and threshing the mature wheat.', 
        image: wheatHarvest?.imageUrl || '',
        imageHint: wheatHarvest?.imageHint || ''
      },
    ],
    communityTips: [
      "Try a no-till approach to conserve soil moisture. It's worked wonders for my yields in drier years.",
      "A split application of nitrogen (one at tillering, one at booting) seems to improve protein content.",
      "Planting a cover crop like clover before wheat can naturally boost soil nitrogen.",
      "If you see yellow rust, act immediately. Don't wait for it to spread."
    ]
  },
  {
    crop: 'Corn',
    description: 'Follow the journey of a corn plant from a single kernel to a tall stalk ready for harvest.',
    timeline: [
      { 
        name: 'Planting (Week 1, Apr-May)', 
        description: 'Plant seeds 1.5 to 2 inches deep in warm (above 50°F/10°C), moist soil after the last frost. The image shows precise planting, as uniform spacing is key for avoiding competition and ensuring each plant gets enough sunlight.', 
        image: cornSowing?.imageUrl || '',
        imageHint: cornSowing?.imageHint || ''
      },
      { 
        name: 'Emergence (Weeks 2-3)', 
        description: 'The first pointed leaf, the coleoptile, pushes through the soil. The plant is now in the VE (Vegetative Emergence) stage. It is vulnerable to pests and frost, so monitor the field closely during this time.', 
        image: cornVE?.imageUrl || '',
        imageHint: cornVE?.imageHint || ''
      },
      { 
        name: 'Rapid Growth (Weeks 4-8)', 
        description: 'This is the V6 stage, where the corn plant is about knee-high and growing rapidly. The main stalk is developing, and this is the ideal time to side-dress nitrogen fertilizer to fuel its growth. The number of potential kernels per ear is determined during this period.', 
        image: cornV6?.imageUrl || '',
        imageHint: cornV6?.imageHint || ''
      },
      { 
        name: 'Tasseling & Silking (Weeks 9-12)', 
        description: 'The tassel emerges from the top of the plant (VT stage) and begins to shed pollen. Silks emerge from the ear shoot to catch the pollen. This is the most critical period for water; stress now can severely reduce yield. The field will be a sea of green with golden tassels on top.', 
        image: cornTasseling?.imageUrl || '',
        imageHint: cornTasseling?.imageHint || ''
      },
      { 
        name: 'Harvesting (Weeks 18-24, Sep-Oct)', 
        description: 'Harvest when the silks have dried and the kernels form a "black layer" at their base, indicating physiological maturity. For sweet corn, harvest when kernels are milky. The image shows a mature, dry stalk with full ears ready for the combine.', 
        image: cornHarvest?.imageUrl || '',
        imageHint: cornHarvest?.imageHint || ''
      },
    ],
    communityTips: [
      "Side-dressing nitrogen when the corn is knee-high gives it a great boost.",
      "Don't skimp on potassium. It's crucial for stalk strength and preventing lodging.",
      "I've had success with intercropping corn with climbing beans and squash (the 'Three Sisters' method).",
      "Using a drone to spot pest infestations early has saved me a lot of money on pesticides."
    ]
  },
  {
    crop: 'Tomatoes',
    description: 'Learn how to grow juicy, delicious tomatoes from a tiny seed to a bountiful harvest.',
    timeline: [
        { 
          name: 'Starting Seeds (Indoors, 6-8 weeks pre-frost)', 
          description: 'Sow seeds in trays with a quality seed-starting mix. Keep them warm (70-80°F) and moist. The image shows small seeds being planted in a tray. This controlled start gives them a head start before moving outdoors.', 
          image: tomatoSeeds?.imageUrl || '',
          imageHint: tomatoSeeds?.imageHint || ''
        },
        { 
          name: 'First True Leaves (2-3 weeks after sowing)', 
          description: 'After the initial "cotyledon" leaves, the first "true" leaves will appear, resembling a small version of the adult plant\'s leaves. The seedling in the photo is at this stage. It needs plenty of light now to prevent it from becoming "leggy" or weak.', 
          image: tomatoSeedling?.imageUrl || '',
          imageHint: tomatoSeedling?.imageHint || ''
        },
        { 
          name: 'Flowering (4-6 weeks after transplanting)', 
          description: 'Small yellow flowers will appear on the plant. This is a sign that the plant is mature enough to start producing fruit. Pollination, often aided by wind or bees, is crucial at this stage. Notice the bright yellow, star-shaped flowers.', 
          image: tomatoFlowering?.imageUrl || '',
          imageHint: tomatoFlowering?.imageHint || ''
        },
        { 
          name: 'Fruit Set (5-8 weeks after transplanting)', 
          description: 'After successful pollination, the flowers will drop and tiny green tomatoes will start to form in their place. This is the "fruit set" stage. Consistent watering is critical from this point on to prevent issues like blossom-end rot.', 
          image: tomatoFruiting?.imageUrl || '',
          imageHint: tomatoFruiting?.imageHint || ''
        },
        { 
          name: 'Harvesting (8-12+ weeks after transplanting)', 
          description: 'Harvest when fruits are firm, fully colored, and have a slight give when gently squeezed. The tomato in the image is perfectly ripe. For the best flavor, harvest in the cool of the morning and let them ripen fully on a countertop, not in the fridge.', 
          image: tomatoHarvest?.imageUrl || '',
          imageHint: tomatoHarvest?.imageHint || ''
        },
    ],
    communityTips: [
      "Burying the stem horizontally when transplanting encourages a stronger root system.",
      "Crushed eggshells in the planting hole can help prevent blossom-end rot by providing calcium.",
      "Planting basil nearby seems to repel tomato hornworms.",
      "A layer of mulch helps retain soil moisture and keeps down weeds."
    ]
  },
];
