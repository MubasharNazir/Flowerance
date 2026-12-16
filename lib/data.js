export const wa = (text = "Hello Flowerance, I have a question.") =>
  `https://wa.me/971564599291?text=${encodeURIComponent(text)}`;

export const aed = (n) => `AED ${n}`;

// Prices are in AED. Change a number here and it updates everywhere on the site.
export const perfumes = [
  { slug: "de-platinum", name: "De Platinum", price: 149, tag: "Signature", line: "A bold black bull on a clean silver label.", mood: "Confident, strong and made to be noticed." },
  { slug: "above-the-sky", name: "Above the Sky", price: 99, tag: "Evening", line: "A twilight horizon in deep blue.", mood: "Calm, open and easy to wear after dark." },
  { slug: "7-oclock", name: "7 O'Clock", price: 59, tag: "Everyday", line: "A clock-face label in crisp black and white.", mood: "Clean and sharp for the hour the day turns." },
  { slug: "chase-me", name: "Chase Me", price: 99, tag: "Playful", line: "A frosted bottle with a monochrome skyline.", mood: "Light-footed, cool and a little flirtatious." },
  { slug: "involve", name: "Involve", price: 59, tag: "Everyday", line: "Vivid teal and crimson artwork.", mood: "Bright, expressive and full of colour." },
  { slug: "mysterious", name: "Mysterious", price: 99, tag: "Evening", line: "Spread wings on a quiet silver label.", mood: "Quiet, elegant and hard to forget." },
  { slug: "scentiment", name: "Scentiment", price: 149, tag: "Signature", line: "Pop-art colour in orange and blue.", mood: "Loud in the best way, a true statement piece." },
];

export const prices = [59, 99, 149];
