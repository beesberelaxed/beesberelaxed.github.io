
import React from 'react';

export const SchemaMarkup: React.FC = () => {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FencingContractor",
    "name": "Oxshott Fencing Specialists",
    "image": "https://oxshottfencing.co.uk/wp-content/uploads/2023/04/OF-Logo-This-one.jpg", 
    "@id": "https://oxshottfencing.co.uk",
    "url": "https://oxshottfencing.co.uk",
    "telephone": "+44 1372 803159", 
    "priceRange": "££-£££",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Blundel Lane",
      "addressLocality": "Oxshott",
      "addressRegion": "Surrey",
      "postalCode": "KT11 2SU",
      "addressCountry": "UK"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 51.3468,
      "longitude": -0.3603
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
      ],
      "opens": "08:00",
      "closes": "18:00"
    },
    "areaServed": [
      { "@type": "City", "name": "Oxshott" },
      { "@type": "City", "name": "Cobham" },
      { "@type": "City", "name": "Esher" },
      { "@type": "City", "name": "Leatherhead" },
      { "@type": "City", "name": "Claygate" },
      { "@type": "City", "name": "Weybridge" }
    ],
    "description": "Family-run fencing specialists in Oxshott providing bespoke timber fencing, garden gates, and decking. Over 15 years of experience. Trustworthy, insured, and highly valued local contractors.",
    "sameAs": [
      "https://www.facebook.com/oxshottfencing",
      "https://www.instagram.com/oxshottfencing"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Fencing, Gates & Decking Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Fence Installation",
            "description": "Professional installation of all types of garden fencing."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Gate Repair",
            "description": "Expert repair services for garden and driveway gates."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Decking Maintenance",
            "description": "Cleaning, staining, and repair services for timber and composite decking."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Fence Repair",
            "description": "Expert repair services for all types of fencing, including storm damage and rot replacement."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Decking Installation",
            "description": "Professional installation of timber and composite decking for outdoor living spaces."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Gate Installation",
            "description": "Professional installation of all types of garden and driveway gates."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Closeboard Fencing",
            "description": "Durable and private closeboard fencing, expertly installed."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Panel Fencing",
            "description": "A wide range of decorative and sturdy panel fencing options."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Picket Fencing",
            "description": "Classic and charming picket fencing for a traditional look."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Garden Gates",
            "description": "Bespoke wooden gates to complement your fencing and enhance security."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Driveway Gates",
            "description": "Secure and stylish driveway gates, available in various designs."
          }
        },
        {
          "@type": 'Offer',
          "itemOffered": {
            "@type": "Service",
            "name": "Timber Decking",
            "description": "High-quality timber decking to create beautiful and functional outdoor spaces."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Fencing Repairs",
            "description": "Expert repairs for all types of fencing, including storm damage."
          }
        }
      ]
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
};
