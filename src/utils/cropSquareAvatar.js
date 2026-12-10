const MAX_AVATAR_PX = 512

export const cropSquareAvatar = (file, maxSize = MAX_AVATAR_PX) => {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file)
    const img = new Image()

    img.onload = () => {
      try {
        const minSide = Math.min(img.width, img.height)
        const sx = (img.width - minSide) / 2
        const sy = (img.height - minSide) / 2

        const targetSize = Math.min(minSide, maxSize)
        const canvas = document.createElement('canvas')
        canvas.width = targetSize
        canvas.height = targetSize

        const ctx = canvas.getContext('2d')
        if (!ctx) {
          URL.revokeObjectURL(objectUrl)
          reject(new Error('Could not initialize canvas context'))
          return
        }

        ctx.drawImage(
          img,
          sx,
          sy,
          minSide,
          minSide,
          0,
          0,
          targetSize,
          targetSize
        )

        const mimeType = ['image/jpeg', 'image/png', 'image/webp'].includes(
          file.type
        )
          ? file.type
          : 'image/jpeg'

        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(objectUrl)
            if (!blob) {
              reject(new Error('Could not crop image'))
              return
            }

            const croppedFile = new File([blob], file.name, {
              type: mimeType,
              lastModified: Date.now()
            })
            resolve(croppedFile)
          },
          mimeType,
          0.9
        )
      } catch (err) {
        URL.revokeObjectURL(objectUrl)
        reject(err)
      }
    }

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl)
      reject(new Error('Invalid image file'))
    }

    img.src = objectUrl
  })
}
