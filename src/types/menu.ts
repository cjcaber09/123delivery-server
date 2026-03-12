export interface StoreParams {
    store_id: number
}
export interface MenuParams {
    menu_id: number
}
export interface CreateMenuItem {
    menu_label: string;
    menu_price: number;
    menu_description: string;
    menu_category: any;
    store_id: number;
    modifiedAt?: Date;
}
