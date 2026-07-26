// const mongoose = require("mongoose");
// const Listing = require("../models/listings.js");
// const initData = require("./data.js");

// const MONGO_URL = "mongodb://127.0.0.1:27017/staynest";

// main()
//   .then(() => {
//     console.log("connected to DB");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// async function main() {
//   await mongoose.connect(MONGO_URL);
// }

// const initDB = async () => {
//   await Listing.deleteMany({});
//   initData.data = initData.data.map((obj) => ({
//     ...obj,
//     owner: "6a5e498a4899464822126f06",
//   }));
//   await Listing.insertMany(initData.data);
//   console.log("data was initialized");
// };

// initDB();

const mongoose = require("mongoose");
const axios = require("axios");
const Listing = require("../models/listings.js");
const initData = require("./data.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/staynest";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});

  let data = initData.data.map((obj) => ({
    ...obj,
    owner: "6a5e498a4899464822126f06",
  }));

  // Add latitude and longitude using OpenStreetMap API
  for (let listing of data) {
    const place = `${listing.location}, ${listing.country}`;

    try {
      const response = await axios.get(
        "https://nominatim.openstreetmap.org/search",
        {
          params: {
            q: place,
            format: "json",
            limit: 1,
          },
          headers: {
            "User-Agent": "StayNest",
          },
        },
      );

      if (response.data.length > 0) {
        const latitude = Number(response.data[0].lat);
        const longitude = Number(response.data[0].lon);

        listing.geometry = {
          type: "Point",
          coordinates: [longitude, latitude],
        };
      }

      // avoid API rate limit
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (err) {
      console.log(`Failed to fetch location for ${place}`, err.message);
    }
  }

  await Listing.insertMany(data);
  console.log("data was initialized");
};

initDB();
