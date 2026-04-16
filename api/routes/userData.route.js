const express = require('express');
const router = express.Router();
const userDataController = require("../controllers/userData.conroller");
const uploadFiles = require("../../config/multer");


router.patch('/upload-picture', uploadFiles('ProfilePic').single('profileImage'), userDataController.changePicture);
router.patch('/edit-data', userDataController.changeOtherData);
 
router.get('/get-user-data',userDataController.getUser);

router.post('/add-user', userDataController.addUser);
router.delete('/delete-user/:id', userDataController.deleteUser);


module.exports = router;