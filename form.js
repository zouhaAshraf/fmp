function signup(){
var email = document.getElementById("signupEmail").value;
var password = document.getElementById("signupPassword").value;

firebase.auth().createUserWithEmailAndPassword(email, password)
    .then(function(){
        alert("You are singned in")
        window.location.href = "quiz.html";
    })

    .catch(function(error){
        alert(error.message);
    })
}



function login(){
    var email = document.getElementById("loginEmail").value;
    var password = document.getElementById("loginPassword").value;
    
    firebase.auth().signInWithEmailAndPassword(email, password)

    .then(function(){
        alert("You are logged in");
        window.location.href= "quiz.html"
    })

    .catch(function(error){
        alert("Wrong email or password");
    })
}