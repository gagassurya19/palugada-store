export interface Product {
    id: number,
    title: string,
    description: string,
    category: string,
    price: number,
    discountPercentage: number,
    rating: number,
    stock: number,
    tags: string[],
    brand: string,
    sku: string,
    weight: number,
    dimensions: DimensionsType,
    warrantyInformation: string,
    shippingInformation: string,
    availabilityStatus: string,
    reviews: ReviewsType[],
    returnPolicy: string,
    minimumOrderQuantity: 48,
    meta: metaType,
    images: string[],
    thumbnail: string
}

interface DimensionsType {
    width: number,
    height: number,
    depth: number
}

interface ReviewsType {
    rating: number,
    comment: string,
    date: string,
    reviewerName: string,
    reviewerEmail: string
}

interface metaType {
    createdAt: string,
    updatedAt: string,
    qrCode: string
}

export interface ProductResponse {
    products?: Product[],
    total?: number,
    skip?: number,
    limit?: number
}