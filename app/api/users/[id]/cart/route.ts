import { products } from "@/app/product-data";
import { NextRequest } from "next/server";

type ShoppingChart = Record<string, string[]>;

const carts: ShoppingChart = {
    '1': ['123', '234'],
    '2': ['345', '456'],
    '3': ['234'],
}

type CartBody = {
    productId: string;
}
type Params = {
    id: string;
}

export async function GET(request: NextRequest, {params }: {params : Params}){
    const userId = params.id;
    const productIds = carts[userId];

    if(productIds === undefined){
        return new Response(JSON.stringify([]),{
            status: 200,
            headers: {
                'Content-Type': 'application/json'
            }
        })
    }

    const cartProducts = productIds.map(id => products.find(p => p.id === id))
    return new Response(JSON.stringify(cartProducts), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    })
}


export async function POST(request: NextRequest, {params }: {params : Params}){
    const userId = params.id;
    const body: CartBody = await request.json();
    const productId = body.productId;
    carts[userId] = carts[userId] ? carts[userId].concat(productId) : [productId];

    const cartProducts = carts[userId].map(id => products.find(p => p.id === id))

    return new Response(JSON.stringify(cartProducts), {
        status: 201,
        headers: {
            'Content-Type': 'application/json'
        }
    })

}

export async function DELETE(request: NextRequest, {params }: {params : Params}){
    const userId = params.id;
    const body: CartBody = await request.json();
    const productId = body.productId;

    carts[userId] = carts[userId] ? carts[userId].filter(pid => pid !== productId) : [];
    const cartsProducts = carts[userId].map(id => products.find(p => p.id === id));


    return new Response(JSON.stringify(cartsProducts), {
        status: 202,
        headers: {
            'Content-Type': 'application/json'
        }
    })
}