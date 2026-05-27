const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingContoller = require("../controller/listings.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });



//Index Route and Create Route
router
.route("/")
.get( wrapAsync(listingContoller.index))
.post(
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingContoller.createListing) 
);


//New Route
router.get("/new", isLoggedIn ,listingContoller.renderNewForm);


//Show Route and Update Route and Delete Route
router
.route("/:id")
.get(
     wrapAsync(listingContoller.showListing))
.put(
    isLoggedIn,
    isOwner, 
    upload.single("listing[image]"),
    validateListing,
    wrapAsync (listingContoller.updateListing)
)
.delete(
     isLoggedIn,
     isOwner,
     wrapAsync (listingContoller.destroyListings)
);


//Edit Route-
router.get(
    "/:id/edit",
     isLoggedIn ,
     isOwner,
     wrapAsync (listingContoller.renderEditForm)
);





// //Index Route-
// router.get("/", wrapAsync(listingContoller.index));


// //Show Route-
// router.get(
//     "/:id",
//      wrapAsync(listingContoller.showListing)
// );


// //Create Route
// router.post(
//     "/", 
//     isLoggedIn,
//     validateListing,
//     wrapAsync(listingContoller.createListing) 
// );

// //Update Route-
// router.put(
//     "/:id",
//     isLoggedIn,
//     isOwner, 
//     validateListing,
//     wrapAsync (listingContoller.updateListing)
// );

// //Delete Route
// router.delete(
//     "/:id",
//      isLoggedIn,
//      isOwner,
//      wrapAsync (listingContoller.destroyListings)
// );

module.exports = router;
