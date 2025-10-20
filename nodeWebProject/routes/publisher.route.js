const express = require('express');
const router = express.Router();
const publisherController = require("../controllers/publisher.controller")
router.post('/createPublisher', publisherController.createPublisher);
router.get('/getPublishers', publisherController.getPublisher);
router.get('/getPublisherById', publisherController.getPublisherById);
router.put('/updatePublisherById', publisherController.updatePublisherById);
router.delete('/deletePublisherById', publisherController.deletePublisherById);

module.exports = router;
