import placeholderImage from '../assets/300.jpg';
export const getMediaCrop = (Image: string) => {
    if (!Image) return placeholderImage;
    const index = Image.indexOf('media/') + 'media/'.length;
    return Image.slice(0, index) + 'crop/600/400/' + Image.slice(index);
}