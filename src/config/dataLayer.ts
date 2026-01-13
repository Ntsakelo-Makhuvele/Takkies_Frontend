

interface Item{
    item_id: string,
    item_name:string,
    item_brand: string,
    item_category: string,
    item_variant?:string,
    item_size?:number,
    price:number,
    quantity?: number,

}

interface EcommercePayLoad{
    currency?: string,
    value?: number,
    items: Item[]
}

export interface EcommerceEvent{
    event: string,
    ecommerce: EcommercePayLoad    
}

declare global{
    interface Window{
        dataLayer: EcommerceEvent | {};
    }
}





