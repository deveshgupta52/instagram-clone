import { useState, useRef } from 'react'
import { usePost } from '../hooks/usePost'
import { useNavigate } from 'react-router'
import { ImagePlus, X, ArrowLeft } from 'lucide-react'
import Sidebar from '../../shared/components/Sidebar'

const CreatePost = () => {
  const [caption, setCaption] = useState('')
  const [imagePreview, setImagePreview] = useState(null)
  const postImageInputFieldRef = useRef()
  const navigate = useNavigate()
  const { loading, handleCreatePost } = usePost()

  function handleImageChange(e) {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => setImagePreview(reader.result)
      reader.readAsDataURL(file)
    }
  }

  function removeImage() {
    setImagePreview(null)
    postImageInputFieldRef.current.value = ''
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const file = postImageInputFieldRef.current.files[0]
    if (!file) return
    await handleCreatePost(file, caption)
    navigate('/')
  }

  return (
    <div className="flex min-h-screen bg-black overflow-x-hidden">
      <Sidebar />
      <main className="flex-1 ml-[72px] flex items-center justify-center p-8 text-white">
        <div className="w-full max-w-lg">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-neutral-800 rounded-full transition-colors"
            >
              <ArrowLeft size={22} />
            </button>
            <h1 className="text-xl font-bold">Create new post</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Image Upload Area */}
            <div
              onClick={() => !imagePreview && postImageInputFieldRef.current.click()}
              className={`relative rounded-xl border-2 border-dashed transition-all duration-300 ${
                imagePreview
                  ? 'border-neutral-700 bg-neutral-900/50'
                  : 'border-neutral-700 bg-neutral-900/30 hover:border-neutral-500 hover:bg-neutral-900/60 cursor-pointer'
              } flex items-center justify-center overflow-hidden`}
              style={{ minHeight: imagePreview ? 'auto' : '220px' }}
            >
              <input
                hidden
                type="file"
                accept="image/*"
                name="postImage"
                id="postImage"
                ref={postImageInputFieldRef}
                onChange={handleImageChange}
              />

              {imagePreview ? (
                <div className="relative w-full p-4">
                  <div className="relative w-48 h-48 mx-auto rounded-lg overflow-hidden bg-neutral-800">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                    {/* Remove Button */}
                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm p-1 rounded-full hover:bg-black transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => postImageInputFieldRef.current.click()}
                    className="block mx-auto mt-3 text-xs text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Change image
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 py-4">
                  <div className="w-16 h-16 rounded-full bg-neutral-800 flex items-center justify-center">
                    <ImagePlus size={28} className="text-neutral-500" />
                  </div>
                  <p className="text-sm text-neutral-400">Click to upload an image</p>
                  <p className="text-xs text-neutral-600">JPG, PNG, WEBP</p>
                </div>
              )}
            </div>

            {/* Caption Input */}
            <div>
              <label htmlFor="caption" className="block text-sm font-medium text-neutral-400 mb-2">
                Caption
              </label>
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                name="caption"
                id="caption"
                placeholder="Write a caption..."
                rows={3}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-neutral-600 focus:outline-none resize-none transition-colors"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || !imagePreview}
              className={`w-full rounded-xl py-3 font-semibold text-sm transition-all ${
                loading || !imagePreview
                  ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                  : 'bg-white text-black hover:bg-neutral-200'
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-neutral-600 border-t-white rounded-full animate-spin" />
                  Posting...
                </span>
              ) : (
                'Share'
              )}
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}

export default CreatePost
