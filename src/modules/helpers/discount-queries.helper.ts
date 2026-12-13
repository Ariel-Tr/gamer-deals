/**
 * @description search game titles case-insensitively
 * @returns {string | null}
 */
export const search=(input: string) =>{
if (!input) return null;//TODO: check later if a '0' is seen as falsey for an int it is
return input.replace(/[A-Z]/g, (match) => `${match.toLowerCase()}`)
}

/**
 * @description filters for games that are on sale
 */
export const getSales=()=>{

}
/**
 * @description calculates discount percentage
 */
export const discountPerc=()=>{

}

/**
 * @description basic check for if a objects values means that they are on sale
 * it's unnecesary and technically slows down the program but makes it slightly more readible
 */
export const onSale=() =>{

}
