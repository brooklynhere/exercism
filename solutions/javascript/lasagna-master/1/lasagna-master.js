/// <reference path="./global.d.ts" />


export function cookingStatus(remainingTime){
    if (remainingTime===0){
        return "Lasagna is done.";
    } else if (remainingTime!==0&&remainingTime!==undefined){
        return "Not done, please wait.";

    } else {
        return "You forgot to set the timer."
    }
}


export function preparationTime(layers, avgPrepTime=2){
    return (layers.length)*avgPrepTime;
}

export function quantities(layers){

let noodleCount = 0;
let sauceCount = 0;

    for (const layer of layers) {
        if (layer==="noodles") {
            noodleCount++;
        }
        if (layer==="sauce") {
            sauceCount++;
        }    
    }
    return {
        noodles: noodleCount*50, sauce: sauceCount*0.2,
    }
}


export function addSecretIngredient(friendsList, myList){
    myList.push(friendsList.at(-1));
}


export function scaleRecipe(recipe, number){

    const scaled = {};

    for (const ingredient in recipe){
        scaled[ingredient] = recipe[ingredient]*(number/2)
    }

    return scaled;
}