import { products } from "@/app/product-data";
import { headers } from "next/headers";

export async function GET(){
    return new Response(JSON.stringify(products), { 
        status: 200, 
        headers: { 'Content-Type': 'application/json' }
    })
};