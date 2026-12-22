class Security {

    constructor(){
        this.access1 = createInput("")
        this.access1.position(100,90);

        this.button1 = createButton('Check');
        this.button1.position(100,120);

        this.access2 = createInput("")
        this.access2.position(700,190);

        this.button2 = createButton('Check');
        this.button2.position(700,220);

        this.access3 = createInput("")
        this.access3.position(100,290);

        this.button3 = createButton('Check');
        this.button3.position(100,320);

        this.button1.mousePressed(() => this.check(accessCode1, this.access1, this.button1));
        this.button2.mousePressed(() => this.check(accessCode2, this.access2, this.button2));
        this.button3.mousePressed(() => this.check(accessCode3, this.access3, this.button3));
    }

    check(code, box, button){
        if(system.authenticate(code, box.value())){
            box.hide();
            button.hide();
            score++;
            message = "";
        } else {
            message = "Please Try Again!";
        }
    }
}