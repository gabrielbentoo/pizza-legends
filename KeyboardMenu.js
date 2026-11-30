class KeyboardMenu{
    constructor() {
        this.options = [];
        this.up = null;
        this.down = null;
        this.prevFocus = null;
    }

    setOptions(options) {
        this.options = options;
        this.element.innerHTML = this.options.map((options, index) => {
            const disableAttr = option.disabled ? "disabled" : "";
            return (`
                <div class="option">
                    <button ${disabledAttr} data-button="${index}" data-description="${option.description}">
                        ${option.label}
                    </button>
                    <span class="right"> ${option.right ? option.right() : ""} </span>
                </div>    
            `)
        }).join("");

        this.element.querySelectorAll("button").forEach(button => {
            button.addEventListener("click", () => {
                const chosenOption = this.options[Number(button.dataset.button)];
                chosenOption.handler();
            })
        });
    }
}