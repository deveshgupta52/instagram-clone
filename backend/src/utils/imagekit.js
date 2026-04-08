const ImageKit = require('@imagekit/nodejs')
const { toFile } = require('@imagekit/nodejs')

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
})

const uploadImage = async (buffer, fileName, folder) => {
  const file = await client.files.upload({
    file: await toFile(Buffer.from(buffer), 'file'),
    fileName,
    folder
  })
  return file.url
}

module.exports = { uploadImage }
