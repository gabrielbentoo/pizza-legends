window.PizzaTypes = {
    normal: "normal",
    spicy: "spicy",
    veggie: "veggie",
    fungi: "fungi",
    chill: "chill"
}

window.Pizzas = {
    "s001": {
        name: "Slice Samurai",
        description: "Spicy, bold, and forged in the feudal era",
        type: PizzaTypes.spicy,
        src: "/images/characters/pizzas/s001.png",
        icon: "/images/icons/spicy.png",
        actions: ["saucyStatus", "clumsyStatus", "damage1"]
    },
    "s002": {
        name: "Bacon Brigade",
        description: "A salty warrior who fears nothing",
        type: PizzaTypes.spicy,
        src: "/images/characters/pizzas/s002.png",
        icon: "/images/icons/spicy.png",
        actions: ["damage1", "saucyStatus", "clumsyStatus"]
    },
    "v001": {
        name: "Call Me Kale",
        description: "A fresh, green vegan pizza packed with flavor",
        type: PizzaTypes.veggie,
        src: "/images/characters/pizzas/v001.png",
        icon: "/images/icons/veggie.png",
        actions: ["damage1"]
    },
    "f001": {
        name: "Portobello Express",
        description: "Loaded with roasted portobello mushrooms, ready to roll",
        type: PizzaTypes.fungi,
        src: "/images/characters/pizzas/f001.png",
        icon: "/images/icons/fungi.png",
        actions: ["damage1"]
    }

}