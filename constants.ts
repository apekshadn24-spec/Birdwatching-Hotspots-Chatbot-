import { Hotspot } from './types';

export const HOTSPOTS: Hotspot[] = [
  {
    id: 1,
    name: { en: 'Everglades National Park', ka: 'ಎವರ್‌ಗ್ಲೇಡ್ಸ್ ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನವನ' },
    location: { en: 'Florida, USA', ka: 'ಫ್ಲೋರಿಡಾ, ಯುಎಸ್ಎ' },
    image: 'https://picsum.photos/seed/everglades/600/400',
    description: { en: 'A unique ecosystem of wetlands and forests, teeming with avian life.', ka: 'ಜೌಗು ಪ್ರದೇಶಗಳು ಮತ್ತು ಕಾಡುಗಳ ಒಂದು ವಿಶಿಷ್ಟ ಪರಿಸರ ವ್ಯವಸ್ಥೆ, ಪಕ್ಷಿ ಜೀವನದಿಂದ ತುಂಬಿದೆ.' },
    habitat: { en: 'Wetlands, mangrove forests, sawgrass marshes', ka: 'ಜೌಗು ಪ್ರದೇಶಗಳು, ಮ್ಯಾಂಗ್ರೋವ್ ಕಾಡುಗಳು, ಸಾಗ್ರಾಸ್ ಜವುಗುಗಳು' },
    notableBirds: [
      { en: 'Roseate Spoonbill', ka: 'ರೋಸಿಯೇಟ್ ಸ್ಪೂನ್‌ಬಿಲ್' },
      { en: 'Anhinga', ka: 'ಅನ್ಹಿಂಗಾ' },
      { en: 'Snail Kite', ka: 'ಸ್ನೇಲ್ ಕೈಟ್' },
      { en: 'Wood Stork', ka: 'ವುಡ್ ಸ್ಟಾರ್ಕ್' }
    ],
    bestTimes: { en: 'December to April', ka: 'ಡಿಸೆಂಬರ್ ನಿಂದ ಏಪ್ರಿಲ್' },
    season: 'Winter',
  },
  {
    id: 2,
    name: { en: 'Magee Marsh Wildlife Area', ka: 'ಮ್ಯಾಗೀ ಮಾರ್ಷ್ ವನ್ಯಜೀವಿ ಪ್ರದೇಶ' },
    location: { en: 'Ohio, USA', ka: 'ಓಹಿಯೋ, ಯುಎಸ್ಎ' },
    image: 'https://picsum.photos/seed/magee/600/400',
    description: { en: 'Famous for its incredible spring migration of warblers.', ka: 'ವಾರ್ಬ್ಲರ್‌ಗಳ ಅದ್ಭುತ ವಸಂತ ವಲಸೆಗಾಗಿ ಪ್ರಸಿದ್ಧವಾಗಿದೆ.' },
    habitat: { en: 'Coastal marshland, deciduous forest', ka: 'ಕರಾವಳಿ ಜವುಗು ಪ್ರದೇಶ, ಪತನಶೀಲ ಅರಣ್ಯ' },
    notableBirds: [
      { en: 'Blackburnian Warbler', ka: 'ಬ್ಲ್ಯಾಕ್‌ಬರ್ನಿಯನ್ ವಾರ್ಬ್ಲರ್' },
      { en: 'Magnolia Warbler', ka: 'ಮ್ಯಾಗ್ನೋಲಿಯಾ ವಾರ್ಬ್ಲರ್' },
      { en: 'Prothonotary Warbler', ka: 'ಪ್ರೊಥೊನೊಟರಿ ವಾರ್ಬ್ಲರ್' },
      { en: 'Baltimore Oriole', ka: 'ಬಾಲ್ಟಿಮೋರ್ ಓರಿಯೋಲ್' }
    ],
    bestTimes: { en: 'Late April to late May', ka: 'ಏಪ್ರಿಲ್ ಕೊನೆಯಿಂದ ಮೇ ಕೊನೆಯವರೆಗೆ' },
    season: 'Spring',
  },
  {
    id: 3,
    name: { en: 'Pantanal Conservation Area', ka: 'ಪಂತನಾಲ್ ಸಂರಕ್ಷಣಾ ಪ್ರದೇಶ' },
    location: { en: 'Mato Grosso, Brazil', ka: 'ಮಾಟೊ ಗ್ರೊಸೊ, ಬ್ರೆಜಿಲ್' },
    image: 'https://picsum.photos/seed/pantanal/600/400',
    description: { en: "The world's largest tropical wetland area, a paradise for birdwatchers.", ka: 'ವಿಶ್ವದ ಅತಿದೊಡ್ಡ ಉಷ್ಣವಲಯದ ಜೌಗು ಪ್ರದೇಶ, ಪಕ್ಷಿವೀಕ್ಷಕರಿಗೆ ಸ್ವರ್ಗ.' },
    habitat: { en: 'Wetlands, grasslands, river corridors', ka: 'ಜೌಗು ಪ್ರದೇಶಗಳು, ಹುಲ್ಲುಗಾವಲುಗಳು, ನದಿ ಕಾರಿಡಾರ್‌ಗಳು' },
    notableBirds: [
      { en: 'Hyacinth Macaw', ka: 'ಹಯಸಿಂತ್ ಮಕಾವ್' },
      { en: 'Jabiru', ka: 'ಜಬೀರು' },
      { en: 'Toco Toucan', ka: 'ಟೊಕೊ ಟೂಕನ್' },
      { en: 'Southern Screamer', ka: 'ಸದರ್ನ್ ಸ್ಕ್ರೀಮರ್' }
    ],
    bestTimes: { en: 'July to October', ka: 'ಜುಲೈನಿಂದ ಅಕ್ಟೋಬರ್' },
    season: 'Summer',
  },
  {
    id: 4,
    name: { en: 'Keoladeo National Park', ka: 'ಕಿಯೋಲಾಡಿಯೋ ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನವನ' },
    location: { en: 'Rajasthan, India', ka: 'ರಾಜಸ್ಥಾನ, ಭಾರತ' },
    image: 'https://picsum.photos/seed/keoladeo/600/400',
    description: { en: 'A man-made wetland and a major wintering area for migratory birds.', ka: 'ಮಾನವ ನಿರ್ಮಿತ ಜೌಗು ಪ್ರದೇಶ ಮತ್ತು ವಲಸೆ ಹಕ್ಕಿಗಳಿಗೆ ಪ್ರಮುಖ ಚಳಿಗಾಲದ ಪ್ರದೇಶ.' },
    habitat: { en: 'Freshwater swamps, woodlands, grasslands', ka: 'ಸಿಹಿನೀರಿನ ಜೌಗು ಪ್ರದೇಶಗಳು, ಕಾಡುಪ್ರದೇಶಗಳು, ಹುಲ್ಲುಗಾವಲುಗಳು' },
    notableBirds: [
      { en: 'Siberian Crane', ka: 'ಸೈಬೀರಿಯನ್ ಕ್ರೇನ್' },
      { en: 'Painted Stork', ka: 'ಬಣ್ಣದ ಕೊಕ್ಕರೆ' },
      { en: 'Sarus Crane', ka: 'ಸಾರಸ್ ಕ್ರೇನ್' },
      { en: 'Indian Courser', ka: 'ಇಂಡಿಯನ್ ಕೋರ್ಸರ್' }
    ],
    bestTimes: { en: 'October to March', ka: 'ಅಕ್ಟೋಬರ್ ನಿಂದ ಮಾರ್ಚ್' },
    season: 'Winter',
  },
  {
    id: 5,
    name: { en: 'RSPB Minsmere', ka: 'ಆರ್‌ಎಸ್‌ಪಿಬಿ ಮಿನ್ಸ್‌ಮೆರೆ' },
    location: { en: 'Suffolk, UK', ka: 'ಸಫೊಲ್ಕ್, ಯುಕೆ' },
    image: 'https://picsum.photos/seed/minsmere/600/400',
    description: { en: 'A diverse mix of habitats on the Suffolk coast, home to iconic species.', ka: 'ಸಫೊಲ್ಕ್ ಕರಾವಳಿಯಲ್ಲಿನ ವೈವಿಧ್ಯಮಯ ಆವಾಸಸ್ಥಾನಗಳ ಮಿಶ್ರಣ, ಸಾಂಪ್ರದಾಯಿಕ ಪ್ರಭೇದಗಳಿಗೆ ನೆಲೆಯಾಗಿದೆ.' },
    habitat: { en: 'Coastal lagoons, reedbeds, heathland, woodland', ka: 'ಕರಾವಳಿ ಲಗೂನ್‌ಗಳು, ರೀಡ್‌ಬೆಡ್‌ಗಳು, ಹೀತ್‌ಲ್ಯಾಂಡ್, ವುಡ್‌ಲ್ಯಾಂಡ್' },
    notableBirds: [
      { en: 'Avocet', ka: 'ಅವೊಸೆಟ್' },
      { en: 'Bittern', ka: 'ಬಿಟರ್ನ್' },
      { en: 'Marsh Harrier', ka: 'ಮಾರ್ಷ್ ಹ್ಯಾರಿಯರ್' },
      { en: 'Nightingale', ka: 'ನೈಟಿಂಗೇಲ್' }
    ],
    bestTimes: { en: 'Year-round, with spring and autumn migration peaks', ka: 'ವರ್ಷಪೂರ್ತಿ, ವಸಂತ ಮತ್ತು ಶರತ್ಕಾಲದ ವಲಸೆಯ ಗರಿಷ್ಠ ಮಟ್ಟಗಳೊಂದಿಗೆ' },
    season: 'Year-round',
  },
  {
    id: 6,
    name: { en: 'Cape May', ka: 'ಕೇಪ್ ಮೇ' },
    location: { en: 'New Jersey, USA', ka: 'ನ್ಯೂಜೆರ್ಸಿ, ಯುಎಸ್ಎ' },
    image: 'https://picsum.photos/seed/capemay/600/400',
    description: { en: 'A critical stopover point for birds during fall migration.', ka: 'ಶರತ್ಕಾಲದ ವಲಸೆಯ ಸಮಯದಲ್ಲಿ ಪಕ್ಷಿಗಳಿಗೆ ಒಂದು ನಿರ್ಣಾಯಕ ನಿಲುಗಡೆ ಸ್ಥಳ.' },
    habitat: { en: 'Coastal beaches, salt marshes, forests', ka: 'ಕರಾವಳಿ ಕಡಲತೀರಗಳು, ಉಪ್ಪು ಜವುಗುಗಳು, ಕಾಡುಗಳು' },
    notableBirds: [
      { en: 'Peregrine Falcon', ka: 'ಪೆರೆಗ್ರಿನ್ ಫಾಲ್ಕನ್' },
      { en: 'Northern Gannet', ka: 'ನಾರ್ದರ್ನ್ ಗ್ಯಾನೆಟ್' },
      { en: 'Various warblers', ka: 'ವಿವಿಧ ವಾರ್ಬ್ಲರ್‌ಗಳು' },
      { en: 'Shorebirds', ka: 'ಶೋರ್‌ಬರ್ಡ್ಸ್' }
    ],
    bestTimes: { en: 'September to November', ka: 'ಸೆಪ್ಟೆಂಬರ್ ನಿಂದ ನವೆಂಬರ್' },
    season: 'Autumn',
  },
  {
    id: 7,
    name: { en: 'Ranganathittu Bird Sanctuary', ka: 'ರಂಗನತಿಟ್ಟು ಪಕ್ಷಿಧಾಮ' },
    location: { en: 'Near Srirangapatna, Karnataka, India', ka: 'ಶ್ರೀರಂಗಪಟ್ಟಣದ ಹತ್ತಿರ, ಕರ್ನಾಟಕ, ಭಾರತ' },
    image: 'https://picsum.photos/seed/ranganathittu/600/400',
    description: { en: 'The largest bird sanctuary in Karnataka, comprising six islets on the banks of the Kaveri river.', ka: 'ಕರ್ನಾಟಕದ ಅತಿದೊಡ್ಡ ಪಕ್ಷಿಧಾಮ, ಕಾವೇರಿ ನದಿಯ ದಡದಲ್ಲಿ ಆರು ಕಿರುದ್ವೀಪಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.' },
    habitat: { en: 'Riverine islets, bamboo groves', ka: 'ನದಿ ದ್ವೀಪಗಳು, ಬಿದಿರು ತೋಪುಗಳು' },
    notableBirds: [
      { en: 'Painted Stork', ka: 'ಬಣ್ಣದ ಕೊಕ್ಕರೆ' },
      { en: 'Asian Openbill', ka: 'ಏಷ್ಯನ್ ಓಪನ್‌ಬಿಲ್' },
      { en: 'Common Spoonbill', ka: 'ಕಾಮನ್ ಸ್ಪೂನ್‌ಬಿಲ್' },
      { en: 'Black-headed Ibis', ka: 'ಕಪ್ಪು-ತಲೆಯ ಐಬಿಸ್' }
    ],
    bestTimes: { en: 'June to November', ka: 'ಜೂನ್ ನಿಂದ ನವೆಂಬರ್' },
    season: 'Year-round',
  },
  {
    id: 8,
    name: { en: 'Kokkarebellur Pelicanry', ka: 'ಕೊಕ್ಕರೆಬೆಳ್ಳೂರು ಪೆಲಿಕನ್ರಿ' },
    location: { en: 'Mandya District, Karnataka, India', ka: 'ಮಂಡ್ಯ ಜಿಲ್ಲೆ, ಕರ್ನಾಟಕ, ಭಾರತ' },
    image: 'https://picsum.photos/seed/kokkarebellur/600/400',
    description: { en: 'A unique village where Spot-billed Pelicans and Painted Storks nest in trees within the village, living in harmony with the locals.', ka: 'ಸ್ಥಳೀಯರೊಂದಿಗೆ ಸಾಮರಸ್ಯದಿಂದ ವಾಸಿಸುವ, ಗ್ರಾಮದೊಳಗಿನ ಮರಗಳಲ್ಲಿ ಸ್ಪಾಟ್-ಬಿಲ್ಡ್ ಪೆಲಿಕಾನ್‌ಗಳು ಮತ್ತು ಪೇಂಟೆಡ್ ಕೊಕ್ಕರೆಗಳು ಗೂಡುಕಟ್ಟುವ ಒಂದು ವಿಶಿಷ್ಟ ಗ್ರಾಮ.' },
    habitat: { en: 'Rural village with large trees, wetlands', ka: 'ದೊಡ್ಡ ಮರಗಳನ್ನು ಹೊಂದಿರುವ ಗ್ರಾಮೀಣ ಗ್ರಾಮ, ಜೌಗು ಪ್ರದೇಶಗಳು' },
    notableBirds: [
      { en: 'Spot-billed Pelican', ka: 'ಸ್ಪಾಟ್-ಬಿಲ್ಡ್ ಪೆಲಿಕನ್' },
      { en: 'Painted Stork', ka: 'ಬಣ್ಣದ ಕೊಕ್ಕರೆ' },
    ],
    bestTimes: { en: 'November to May', ka: 'ನವೆಂಬರ್ ನಿಂದ ಮೇ' },
    season: 'Winter',
  },
  {
    id: 9,
    name: { en: 'Dandeli Wildlife Sanctuary', ka: 'ದಾಂಡೇಲಿ ವನ್ಯಜೀವಿ ಅಭಯಾರಣ್ಯ' },
    location: { en: 'Uttara Kannada, Karnataka, India', ka: 'ಉತ್ತರ ಕನ್ನಡ, ಕರ್ನಾಟಕ, ಭಾರತ' },
    image: 'https://picsum.photos/seed/dandeli/600/400',
    description: { en: 'A vast protected forest, part of the Kali Tiger Reserve, known for its biodiversity and hornbills.', ka: 'ಕಾಳಿ ಹುಲಿ ಸಂರಕ್ಷಿತ ಪ್ರದೇಶದ ಒಂದು ಭಾಗ, ಇದು ತನ್ನ ಜೀವವೈವಿಧ್ಯ ಮತ್ತು ಹಾರ್ನ್‌ಬಿಲ್‌ಗಳಿಗೆ ಹೆಸರುವಾಸಿಯಾಗಿದೆ.' },
    habitat: { en: 'Moist deciduous and semi-evergreen forests', ka: 'ತೇವಾಂಶವುಳ್ಳ ಎಲೆ ಉದುರುವ ಮತ್ತು ಅರೆ ನಿತ್ಯಹರಿದ್ವರ್ಣ ಕಾಡುಗಳು' },
    notableBirds: [
      { en: 'Malabar Pied Hornbill', ka: 'ಮಲಬಾರ್ ಪೈಡ್ ಹಾರ್ನ್‌ಬಿಲ್' },
      { en: 'Great Hornbill', ka: 'ಗ್ರೇಟ್ ಹಾರ್ನ್‌ಬಿಲ್' },
      { en: 'Malabar Trogon', ka: 'ಮಲಬಾರ್ ಟ್ರೋಗನ್' }
    ],
    bestTimes: { en: 'October to March', ka: 'ಅಕ್ಟೋಬರ್ ನಿಂದ ಮಾರ್ಚ್' },
    season: 'Winter',
  },
];