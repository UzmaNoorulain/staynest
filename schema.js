// schema.js - this is the schema for validating the data sent from the form to the server.
// It is used in app.js to validate the data before saving it to the database.
const joi = require("joi");
module.exports.listingSchema = joi.object({
  listing: joi
    .object({
      title: joi.string().required(),
      description: joi.string().required(),
      price: joi.number().required().min(0),
      location: joi.string().required(),
      country: joi.string().required(),
      // image: joi.string().allow("", null).optional(),
      // image: joi
      //   .object({
      //     filename: joi.string().optional(),
      //     url: joi.string().allow("", null).required(),
      //   })
      //   .required(),
    })
    .required(),
});

// this is the schema for validationg  the data sent from the form to the server.
//
module.exports.reviewSchema = joi.object({
  review: joi
    .object({
      rating: joi.number().required().min(1).max(5),
      comment: joi.string().required(),
    })
    .required(),
});
