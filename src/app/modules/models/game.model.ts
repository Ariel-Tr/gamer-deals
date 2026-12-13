import { IGame } from "../data/test.data";
import { discountPerc, onSale } from "../helpers/discount-queries.helper";

export class Game implements IGame {
   #id !:number;
   #title!:string;
   #normalPrice!: number;
   #salePrice!:number;
   #store!:string;

  constructor(game:IGame){
  Object.assign(this,game);
  this.errorCheck();
  }

  get id():number{
    return this.#id;
  }

  get title ():string{
    return this.#title;
  }

   get normalPrice():number{
    return this.#normalPrice;
  }

  get salePrice():number{
    return this.#salePrice;
  }

  get store():string{
    return this.#store;
  }

  get onSale(){
    return onSale(this.normalPrice,this.salePrice);
  }

  get discountPerc(){
    return discountPerc(this.normalPrice,this.salePrice);
  }

  set id (id:number){
    this.#id =id;
  }

  set title(title:string){
    this.#title =title;
  };

  set normalPrice(normalPrice:number){
    this.#normalPrice =normalPrice;
  }

  set salePrice (salePrice:number){
    this.#salePrice =salePrice;
  }

  set store(store:string){
    this.#store =store;
  }

errorCheck(){
  for (const [key, value] of Object.entries(this)) {
    if (value ===undefined || value ===null) throw new Error(`${key} of Game with id:${this.id??this.title} is the undefined field`);
}

}

}
