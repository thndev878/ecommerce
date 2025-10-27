'use client'

import { useState } from "react";
import { products } from "../product-data";
import Link from "next/link";
import Image from "next/image";


export default function CartPage() {
  const [cartIds, setCartIds] = useState(['123', '345']);
  const cartProducts = cartIds.map(id => products.find(p => p.id === id)!);
  return (
    <>
    <h1>Shopping Cart!</h1>
    {cartProducts.map(product => (
      <Link key={product.id} href={"/products/" + product.id}>
        <Image src={'/' + product.imageUrl} alt="{product.name}" width={150} height={150} />
        <h3>{product.name}</h3>
        <p>${product.price}</p>
        <hr />
      </Link>
    ))}
    </>
  );
}

