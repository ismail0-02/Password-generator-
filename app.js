


function generateNumber(){

    let password = "abcdefghijklmnopqrstuvwxyz1234567890!@#$%^&*()"
    let pass = ""

 
    for (let i = 0;i<12;i++){

       pass += password[Math.floor(Math.random() * password.length)]

        
    }
    let para = document.getElementById("pass")

   para.innerText = `The pasword is ===> ${pass}  and the lenth is ${pass.length}`

 console.log("Password ===>",pass);
 
    
} 
 



