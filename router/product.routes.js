const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const controller = require("../controler/product.controller");

router.post("/", auth, controller.createProduct);
router.get("/", controller.getProducts);
router.patch("/:id", auth, controller.updateProduct);
router.delete("/:id", auth, controller.deleteProduct);

module.exports = router;