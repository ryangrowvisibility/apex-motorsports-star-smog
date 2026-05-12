export default function Schema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    name: "Apex Motorsports (STAR Certified Smog Station)",
    description:
      "STAR-certified Smog Check station and full-service auto repair shop in south Sacramento. ASE Master technician on staff. Honda, Acura, Lexus, Toyota, Nissan, Infiniti specialty. $40 smog inspection.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "2680 Florin Rd #107",
      addressLocality: "Sacramento",
      addressRegion: "CA",
      postalCode: "95822",
      addressCountry: "US",
    },
    telephone: "+19168589690",
    url: "https://apex-motorsports-star-smog.vercel.app",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "74",
    },
    foundingDate: "2021-05-22",
    founder: { "@type": "Person", name: "Khang", jobTitle: "ASE Master Technician" },
    areaServed: [
      "Sacramento", "South Sacramento", "Florin", "Parkway",
      "Meadowview", "Pocket", "Elk Grove", "Land Park",
    ],
    sameAs: [
      "https://www.instagram.com/apexmotorsports916/",
      "https://www.yelp.com/biz/apex-motorsports-smog-station-sacramento-3",
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
