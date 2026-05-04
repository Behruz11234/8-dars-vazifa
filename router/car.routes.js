const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const controller = require("../controler/car.controller");

router.post("/", auth, controller.createCar);
router.get("/", controller.getCars);
router.patch("/:id", auth, controller.updateCar);
router.delete("/:id", auth, controller.deleteCar);

module.exports = router;