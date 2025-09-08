function verifyProperty(arrayDest: any, arraySource: any, property:string) {
  switch (property) {
    case 'photos':
      if (Object.hasOwn(arraySource, property)) {
        arraySource.photos[0].Photos.forEach((photo:string) => {
          arrayDest.photos.push(photo)
        })
      }
    case 'Description':
      if (Object.hasOwn(arraySource, property))
        arrayDest.description = arraySource.Description[0]
    case 'Comments':
      if (Object.hasOwn(arraySource, property))
        arrayDest.comments = arraySource.Comments[0]
  }
}

const transferHelpers = {
  verifyProperty
}

export default transferHelpers