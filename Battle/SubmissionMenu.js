class SubmissionMenu {
    constructor({caster, enemy, onComplete}) {
        this.caster = caster;
        this.enemy = enemy;
        this.onComplete = onComplete;
    }

    getPages() {
        const backOption = {
            label: "Go back",
            description: "Return to previous page",
            handler: () => {
                this.keyboardMenu.setOptions(this.getPages().root);
            }
        }
    }

    decide() {
        this.onComplete({
            action: Actions[this.caster.actions[0]],
            target: this.enemy
        })
    }

    init(container) {
        this.decide();
    }
}