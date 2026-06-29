export const museumTiers = [
  {
    id: 'bare-minimum',
    price: 4.2,
    priceLabel: '$4.20',
    title: 'The Bare Minimum',
    badge: 'Mildly Elevated',
    description: 'For visitors who respect history, but not enough to skip a coffee.',
    praise: 'You are officially more committed than 97% of our original roadmap.',
    roast: 'A tiny purchase for you. A devastating vote of confidence for your financial advisor.',
    accent: '#b7f34a'
  },
  {
    id: 'nice-ish',
    price: 6.9,
    priceLabel: '$6.90',
    title: 'The Nice-ish',
    badge: 'Tastefully Questionable',
    description: 'Not quite nice. Still enough to make the museum security guard nod.',
    praise: 'Your taste is cultured, your timing immaculate, and your browser history probably sealed.',
    roast: 'You saw $6.90 and giggled. Civilization was a bold experiment.',
    accent: '#ffd166'
  },
  {
    id: 'meaning-of-cheeks',
    price: 42,
    priceLabel: '$42.00',
    title: 'The Meaning of Cheeks',
    badge: 'Historically High',
    description: 'The answer to life, the universe, and why this project had tokenomics.',
    praise: 'You have achieved enlightenment without reading a single whitepaper.',
    roast: 'For $42, we would explain the utility—if we had ever found any.',
    accent: '#63e6ff'
  },
  {
    id: 'nice-one',
    price: 69,
    priceLabel: '$69.00',
    title: 'The Nice One',
    badge: 'Museum Certified Nice',
    description: 'A serious contribution selected for deeply unserious reasons.',
    praise: 'Scholars will remember your generosity. Mostly because the number is nice.',
    roast: 'You paid $69 for a historical butt. Honestly, this is our strongest use case.',
    accent: '#ff87d7'
  },
  {
    id: 'full-send',
    price: 420,
    priceLabel: '$420.00',
    title: 'The Full Send',
    badge: 'Terminally Elevated',
    description: 'For patrons who looked at restraint and chose a different tab.',
    praise: 'You are now a High Curator of Digital Regret. Please misuse the title responsibly.',
    roast: 'Your bank flagged this transaction as “extremely on brand.”',
    accent: '#8cff98'
  },
  {
    id: 'hr-violation',
    price: 690,
    priceLabel: '$690.00',
    title: 'The HR Violation',
    badge: 'Unreasonably Nice',
    description: 'A patronage tier best discussed away from coworkers and immediate family.',
    praise: 'Your commitment has exceeded our expectations and several workplace policies.',
    roast: 'At $690, you are no longer supporting the joke. You are part of the evidence.',
    accent: '#ff9f68'
  },
  {
    id: 'benefactor',
    price: 4200,
    priceLabel: '$4,200.00',
    title: 'The Museum Benefactor',
    badge: 'Weaponized Patronage',
    description: 'For people who could have bought furniture but chose cultural preservation.',
    praise: 'A wing of the imaginary StonerVerse has been named after you.',
    roast: 'We promised no utility, yet you still found a way to overachieve.',
    accent: '#c9a7ff'
  },
  {
    id: 'executive-producer',
    price: 6900,
    priceLabel: '$6,900.00',
    title: 'Executive Producer of Bad Decisions',
    badge: 'Too High to Fail',
    description: 'The apex tier. Museums call this patronage. Group chats call it an intervention.',
    praise: 'You did not mint history. You grabbed history by the cheeks and funded the restoration.',
    roast: 'Future archaeologists will assume this was either love, money laundering, or both.',
    accent: '#ff5f8f'
  }
]

export const museumFacts = [
  ['10,000', 'unique butts'],
  ['150+', 'traits nobody requested'],
  ['0', 'working metaverses'],
  ['∞', 'confidence in 2021']
]

export const getMintMessage = (tier) => {
  const bonusMessages = [
    'History may judge you. We already did.',
    'You did not buy utility. You bought closure.',
    'Your wallet is lighter. Your cultural burden is heavier.',
    'The blockchain is forever. Unfortunately, so is this decision.',
    'You are now higher than our original floor-price expectations.',
    'Congratulations. Your risk tolerance has entered the permanent collection.'
  ]

  return {
    headline: tier.praise,
    roast: tier.roast,
    bonus: bonusMessages[Math.floor(Math.random() * bonusMessages.length)]
  }
}
