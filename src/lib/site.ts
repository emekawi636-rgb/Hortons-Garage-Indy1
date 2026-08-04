export const site = {
  name: "Horton's Garage Indy",
  legalName: "Horton's Garage Indy, LLC",
  tagline: "Precision Auto Repair & Tire Service",
  phone: "+13176903494",
  phoneDisplay: "(317) 690-3494",
  email: "hortonsgarageindy1@gmail.com",
  address: {
    street: "1111 Nelson Avenue",
    city: "Indianapolis",
    state: "IN",
    zip: "46203",
    country: "United States",
  },
  mapsUrl:
    "https://www.google.com/maps/place/Hortons+Garage+Indy,+LLC/@39.7282585,-86.4440152,11z/data=!3m1!4b1!4m5!3m4!1s0x886b517ebc9e74e3:0xe7b5004d3387c925!8m2!3d39.7282585!4d-86.1391446",
  facebook: "https://www.facebook.com/HortonsGarageIndyLLC/",
  googleRating: 4.9,
  reviewCount: 230,
  hours: [
    { day: "Monday", value: "8:00 AM – 6:00 PM" },
    { day: "Tuesday", value: "8:00 AM – 6:00 PM" },
    { day: "Wednesday", value: "8:00 AM – 6:00 PM" },
    { day: "Thursday", value: "8:00 AM – 6:00 PM" },
    { day: "Friday", value: "8:00 AM – 6:00 PM" },
    { day: "Saturday", value: "Closed" },
    { day: "Sunday", value: "Closed" },
  ],
  geo: { lat: 39.7282585, lng: -86.1391446 },
  makes: ["BMW", "Chevrolet", "Ford", "Honda", "Toyota", "Ram", "Dodge", "Kia", "Nissan", "Hyundai", "Jeep", "GMC"],
  founded: 2019,
  napaAutoCare: true,
} as const;

export const url = (path = "/") => `https://hortonsgarageindy.com${path}`;
