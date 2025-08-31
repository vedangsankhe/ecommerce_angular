export interface signUp {
    name: string,
    password: string,
    email: string,
}

export interface login {
    password: string,
    email: string,
}

export interface product {
    name: string,
    price: number,
    category: string,
    color: string,
    description: string,
    image: string,
    id: string,
    quantity: undefined | number,
    productId: undefined | number | string
}

export interface cart {
    name: string,
    price: number,
    category: string,
    color: string,
    description: string,
    image: string,
    id: string | undefined,
    quantity: undefined | number,
    userId: number,
    productId: string,
}