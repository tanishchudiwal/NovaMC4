export type Field = 'product' | 'quantity' | 'use' | 'name' | 'city';
export type Enquiry = Record<Field, string>;

/** The greeting, then one "Label: value" line per answered field. */
export const enquiryText = (greeting: string, enquiry: Enquiry, labels: Enquiry) =>
  [
    greeting,
    ...(Object.keys(labels) as Field[])
      .filter((key) => enquiry[key].trim())
      .map((key) => `${labels[key]}: ${enquiry[key].trim()}`),
  ].join('\n');

export const whatsappUrl = (number: string, text: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
