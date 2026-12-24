export const GET_MENU = `
query getMenu($handle: String!){
    menu(handle: $handle){
        id
        handle
        title
        itemsCount
        items{
            ...MenuItemFields
            items{
                ...MenuItemFields
                items{
                    ...MenuItemFields
                }
            }
        }
    }
}


fragment MenuItemFields on MenuItem {
    id
    title
    type
    url
    resourceId
}`;
