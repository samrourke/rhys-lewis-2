// dummyDates.js
export const dummyDates = [
  {
    id: "100001",
    artist_id: "12345",
    url: "https://www.bandsintown.com/e/100001",
    datetime: "2027-03-04T19:00:00",
    on_sale_datetime: "2027-01-15T10:00:00",
    description: "",
    lineup: ["Artist Name", "Support Act"],
    venue: {
      name: "The Example Rooms",
      city: "Leeds",
      region: "",
      country: "United Kingdom",
      latitude: "53.8008",
      longitude: "-1.5491",
    },
    offers: [
      {
        type: "Tickets",
        url: "https://example.com/tickets",
        status: "available",
      },
    ],
  },
  {
    id: "100002",
    artist_id: "12345",
    url: "https://www.bandsintown.com/e/100001",
    datetime: "2027-03-04T19:00:00",
    on_sale_datetime: "2027-01-15T10:00:00",
    description: "",
    lineup: ["Artist Name", "Support Act"],
    venue: {
      name: "Barrowlands",
      city: "Glasgow",
      region: "",
      country: "United Kingdom",
      latitude: "53.8008",
      longitude: "-1.5491",
    },
    offers: [
      {
        type: "Tickets",
        url: "https://example.com/tickets",
        status: "available",
      },
    ],
  },
  {
    id: "100003",
    artist_id: "12345",
    url: "https://www.bandsintown.com/e/100001",
    datetime: "2027-05-04T19:00:00",
    on_sale_datetime: "2027-01-15T10:00:00",
    description: "",
    lineup: ["Artist Name", "Support Act"],
    venue: {
      name: "The Example Rooms",
      city: "Leeds",
      region: "",
      country: "United Kingdom",
      latitude: "53.8008",
      longitude: "-1.5491",
    },
    offers: [
      {
        type: "Tickets",
        url: "https://example.com/tickets",
        status: "available",
      },
    ],
  },
  {
    // long names, to test wrapping
    id: "100004",
    artist_id: "12345",
    url: "https://www.bandsintown.com/e/100002",
    datetime: "2027-06-06T19:30:00",
    on_sale_datetime: "",
    description: "",
    lineup: ["Artist Name"],
    venue: {
      name: "The Very Long Named Theatre and Assembly Hall (Upstairs)",
      city: "Newcastle upon Tyne",
      region: "",
      country: "United Kingdom",
      latitude: "54.9783",
      longitude: "-1.6178",
    },
    offers: [], // no ticket link
  },
];
