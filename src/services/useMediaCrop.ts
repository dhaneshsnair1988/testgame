 export const getMediaCrop = (Image: string) => {
    const index = Image.indexOf('media/') + 'media/'.length;
    return Image.slice(0, index) + 'crop/600/400/' + Image.slice(index);
}