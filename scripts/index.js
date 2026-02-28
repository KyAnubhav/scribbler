function openSignUp(){
document.getElementById("signupModal").style.display="block";
}

function closeSignUp(){
document.getElementById("signupModal").style.display="none";
}

function openSignIn(){
document.getElementById("signinModal").style.display="block";
}

function closeSignIn(){
document.getElementById("signinModal").style.display="none";
}

function switchToSignUp(){
closeSignIn();
openSignUp();
}

function openCreatePost(){
document.getElementById("createPostModal").style.display="block";
}

function closeCreatePost(){
document.getElementById("createPostModal").style.display="none";
}

function goPosts(){
window.location.href="html/postslist.html";
}