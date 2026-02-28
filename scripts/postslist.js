let deleteTarget=null;

const samplePosts=[
{user:"Srishti",title:"Hello World",text:"This is my first blog"},
{user:"John",title:"Coding",text:"Coding is fun"},
{user:"Anna",title:"Travel",text:"I love mountains"},
{user:"Sam",title:"Food",text:"Pizza forever"},
{user:"Tom",title:"Tech",text:"JavaScript everywhere"}
];

function renderPosts(){

const container=document.getElementById("posts");

container.innerHTML="";

samplePosts.forEach((post,i)=>{

const card=document.createElement("div");

card.className="post-card";

card.innerHTML=`
<i class="fa fa-trash trash" onclick="openDelete(${i})"></i>
<h4>${post.user}</h4>
<h3>${post.title}</h3>
<p>${post.text}</p>
<i class="fa fa-ellipsis-h more" onclick="openPost()"></i>
`;

container.appendChild(card);

});

}

function openDelete(i){
deleteTarget=i;
document.getElementById("deleteModal").style.display="block";
}

function closeDelete(){
document.getElementById("deleteModal").style.display="none";
}

function confirmDelete(){
samplePosts.splice(deleteTarget,1);
closeDelete();
renderPosts();
}

function openPost(){
window.location.href="post.html";
}

renderPosts();