const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/reviews.js");
const Listing = require("../models/listing.js");
const {
    validateReview,
    isLoggedIn,
    isreviewAuthor
} = require("../middleware.js");

const reviewController = require("../controller/reviews.js");


//Reviews - Post Review Route
router.post(
    "/",
    isLoggedIn,
    validateReview,
    wrapAsync(reviewController.createReview)); 

//Delete Review Route-
router.delete(
    "/:reviewId",
     isLoggedIn,
     isreviewAuthor,
    wrapAsync(reviewController.destroyReview));

    module.exports = router;