const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");
const ListController = require("../controllers/list.controller");

router.use(authMiddleware);

router.post("/", ListController.create);
router.get("/", ListController.findAll);
router.post("/:listId/share", ListController.share);


module.exports = router;
