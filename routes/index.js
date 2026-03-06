const express = require ('express');
router = express.Router();
const productController = require('../controllers/enrollmentController');


//route to get all users
router.get('/view', productController.getAllRecord);
//Route to serach ID
// router.get('/users/:id', userController.getUserById);
// //Route to search gender
// router.get('/users/:gender', userController.getUserByGender);


//Route to create new user
router.post('/add', productController.addRecord);
// router.put('/users', userController.updateUser);

//router delete user

// router.delete('/users', userController.deleteUser);
module.exports=router;