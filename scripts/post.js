let edit=false;
let likes=0;

function editPost(){

const title=document.getElementById("postTitle");
const text=document.getElementById("postText");
const btn=document.getElementById("editBtn");

if(!edit){

title.contentEditable=true;
text.contentEditable=true;

title.style.border="2px solid pink";
text.style.border="2px solid pink";

btn.innerHTML='Save <i class="fa fa-save"></i>';

edit=true;

}else{

title.contentEditable=false;
text.contentEditable=false;

title.style.border="none";
text.style.border="none";

btn.innerHTML='Edit <i class="fa fa-edit"></i>';

edit=false;

}

}

function likePost(){

likes++;

if(likes===1){

document.getElementById("likeText").innerText="1 person likes this!";

document.getElementById("likeBtn").innerText="Liked!";

}else{

document.getElementById("likeText").innerText=
likes+" people like this!";

}

}

function addComment(){

const text=document.getElementById("commentInput").value;

if(text==="") return;

const div=document.createElement("div");

div.className="comment";

div.innerText=text;

const box=document.getElementById("commentsBox");

box.prepend(div);

document.getElementById("commentInput").value="";
}