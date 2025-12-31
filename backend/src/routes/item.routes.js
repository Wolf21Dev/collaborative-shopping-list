const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");
const ItemController = require("../controllers/item.controller");

router.use(authMiddleware);

router.post("/:listId", ItemController.create);
router.get("/:listId", ItemController.findAll);
router.patch("/:itemId", ItemController.togglePurchased);
router.delete("/:itemId", ItemController.remove);

module.exports = router;
