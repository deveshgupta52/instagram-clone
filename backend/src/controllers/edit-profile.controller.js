const userModel = require('../models/user.model')
const { uploadImage } = require('../utils/imagekit')

const editProfileController = async (req, res) => {
    try {
        const { username, bio, removeProfileImage } = req.body

        const user = await userModel.findById(req.user.id)

        if (removeProfileImage === 'true') {
            user.profileImage = "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"
        } else if (req.file) {
            const imgUrl = await uploadImage(req.file.buffer, 'profile-image', 'insta-clone')
            user.profileImage = imgUrl
        }

        if (username) user.username = username
        if (bio !== undefined) user.bio = bio

        await user.save()


        return res.status(200).json({
            message: "Profile updated successfully",
            user
        })

    } catch (err) {
        return res.status(500).json({
            message: "Internal server error"
        })
    }
}

module.exports = { editProfileController }