export const galleryItemsQuery = `*[_type == "galleryItem"] | order(_createdAt desc){
  _id,
  title,
  "imageUrl": image.asset->url,
  exif,
  caption
}`;

export const blogPostsQuery = `*[_type == "post"] | order(publishedAt desc){
  _id,
  title,
  slug,
  publishedAt,
  excerpt
}`;
