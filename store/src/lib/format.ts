export function formatPrice(price:number) {
    
return Number.isInteger(price)?`$${price}`:`$${price.toFixed(2)}`


}