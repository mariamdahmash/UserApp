const express = require("express")
const {
    creatUser,
    getAllUser,
    getUserById,
    updateUser,
    deleteUser
} = require("../controller/userController")
const router = express.Router()

router.post("/user",creatUser)
router.get("/allusers",getAllUser)
router.get("/user/:id",getUserById)
router.put("/update/user/:id", updateUser)
router.delete("/delete/user/:id",deleteUser)

module.exports = router