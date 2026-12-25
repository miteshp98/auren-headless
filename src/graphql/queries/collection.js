export const GET_COLLECTION = `
query GetCollection($handle: String!){
    collection(handle: $handle){
        id
        title
        handle
        image{
            url
            altText
        }
    }
}`