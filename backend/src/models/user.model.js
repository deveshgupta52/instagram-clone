const mongoose=require('mongoose')


const userSchema=new mongoose.Schema({
      username:{
        type:String,
        unique:[true,"username already exist"],
        required:[true,"username is required"]
      },
      email:{
         type:String,
         unique:[true,"user already exist"],
          required:[true,"email is required"]

      },
      password:{
        type:String,
         required:[true,"password is required"],
         select:false
      },
      bio:String,
      profileImage:{
        type:String,
        default:"https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"
      },
      location:{
          type:{
            type:String,
            enum:['Point'],
            default:'Point'
          },
          coordinates: {
      type: [Number], 
      default: [0, 0]
    }
      },
      streakCount:{
        type:Number,
        default:0
      },
      lastPostedAt:{
        type:Date,
        default:null
      }
})
userSchema.index({ location: '2dsphere' })
userSchema.index({ username: "text" })

const userModel=mongoose.model("users",userSchema)


module.exports=userModel