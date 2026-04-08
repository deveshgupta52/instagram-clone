import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import Sidebar from '../../shared/components/Sidebar'
import { ArrowLeft, Pencil, Loader2, Check } from 'lucide-react'
import axios from 'axios'
import { useProfile } from '../hooks/useprofile'



const EditProfile = () => {
  const loggedInUser = useSelector((state) => state.auth.user)
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [bio, setBio] = useState('')
  const [profileImage, setProfileImage] = useState('')
  const [previewImage, setPreviewImage] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const {handleEditProfile}=useProfile()

  const defaultAvatar = "https://ik.imagekit.io/yhpyhjdvf/auth/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.avif"

  useEffect(() => {
    if (loggedInUser) {
      setUsername(loggedInUser.username || '')
      setBio(loggedInUser.bio || '')
      setProfileImage(loggedInUser.profileImage || defaultAvatar)
      setPreviewImage(loggedInUser.profileImage || defaultAvatar)
    }
  }, [loggedInUser])

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setSelectedFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviewImage(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setSaved(false)

    const formData = new FormData()
    formData.append('username', username)
    formData.append('bio', bio)
    if (selectedFile) {
      formData.append('profileImage', selectedFile)
    }

    try {
      await handleEditProfile(formData)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
      navigate(`/profile/${loggedInUser.username}`)
    } catch (error) {
      console.error("Failed to update profile:", error)
    } finally {
      setSaving(false)
    }
  }

  const handleRemovePhoto = async () => {
    setSaving(true)
    const formData = new FormData()
    formData.append('removeProfileImage', 'true')
    
    try {
      await handleEditProfile(formData)
      setPreviewImage(defaultAvatar)
      setSelectedFile(null)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch (error) {
      console.error("Failed to remove photo:", error)
    } finally {
      setSaving(false)
    }
  }


  return (
    <div className='flex min-h-screen bg-black text-white'>
      <Sidebar />

      <main className='flex-1 ml-[72px] flex flex-col items-center py-10 px-4 md:px-10 overflow-y-auto'>
        <div className="max-w-2xl w-full">

          {/* Header */}
          <div className="flex items-center gap-4 mb-10">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-neutral-800 rounded-full transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-2xl font-bold">Edit profile</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">

            {/* Profile Photo Section */}
            <div className="bg-neutral-900 rounded-2xl p-6 flex items-center gap-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-neutral-700">
                  <img
                    src={previewImage}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Pen icon at bottom-right */}
                <label className="absolute bottom-0 right-0 w-7 h-7 bg-blue-500 hover:bg-blue-600 rounded-full flex items-center justify-center cursor-pointer transition-colors border-2 border-black">
                  <Pencil size={13} className="text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              </div>
              <div className="flex-1">
                <p className="font-bold text-lg">{loggedInUser?.username}</p>
                <div className="flex items-center gap-2">
                  <label className="text-sm text-blue-500 font-semibold cursor-pointer hover:text-blue-400 transition-colors">
                    Change photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                  <span className="text-neutral-500 text-xs">•</span>
                  <button 
                    type="button"
                    onClick={handleRemovePhoto}
                    className="text-sm text-red-500 font-semibold hover:text-red-400 transition-colors"
                  >
                    Remove photo
                  </button>
                </div>
              </div>
            </div>

            {/* Username Field */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-neutral-400">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-neutral-600 outline-none transition-all placeholder:text-neutral-600"
              />
              <p className="text-xs text-neutral-500">
                You can only change your username once every 14 days.
              </p>
            </div>

            {/* Bio Field */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-neutral-400">Bio</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Write something about yourself..."
                rows={4}
                maxLength={150}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-neutral-600 outline-none resize-none transition-all placeholder:text-neutral-600"
              />
              <p className="text-xs text-neutral-500 text-right">
                {bio.length}/150
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-4">
              <button
                type="submit"
                disabled={saving}
                className="px-8 py-2.5 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/50 rounded-xl text-sm font-bold transition-all flex items-center gap-2"
              >
                {saving ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Saving...
                  </>
                ) : saved ? (
                  <>
                    <Check size={16} />
                    Saved!
                  </>
                ) : (
                  'Submit'
                )}
              </button>
            </div>
          </form>

        </div>
      </main>
    </div>
  )
}

export default EditProfile
