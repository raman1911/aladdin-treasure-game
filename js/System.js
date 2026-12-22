class System{

    authenticate(actualCode,enteredCode){
        return actualCode === enteredCode.trim().toUpperCase();
    }
}          
