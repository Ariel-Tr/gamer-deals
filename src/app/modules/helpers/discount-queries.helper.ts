import { IGame } from "../data/test.data";
import { Game } from "../models/game.model";

/**
 * @description search games titles case-insensitively
 * @returns {string | null}
 */
export const searchClean=(input: string, games:Game[]):Game[] =>{
if (!input && input!=='0') return games;//TODO: check later if a '0' is seen as falsey for an int it is

const lowerCase =input.toLowerCase();
return games.filter ((game) => game.title.toLowerCase().includes(lowerCase));
}

/**
 * @description filters for games that are on sale
 * @deprecated moved to a class structure which has a getter from which one can
 */
export const getSales=(games:IGame[])=>{
  return games.filter((game)=>onSale(game.normalPrice,game.salePrice) );
}
/**
 * @description calculates discount percentage
 */
export const discountPerc=(normalPrice:number,salePrice:number)=>{
return salePrice/normalPrice*100;
}

/**
 * @description basic check for if a objects values means that they are on sale
 * it's unnecesary and technically slows down the program but makes it slightly more readible
 */
export const onSale=(normalPrice:number,salePrice:number) =>{
  return normalPrice > salePrice
}
