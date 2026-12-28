
function addPost(e) {
    e.preventDefault();
   let titleValue=document.getElementById("text").value;
   let bodyValue=document.getElementById("body").value;

   fetch("https://jsonplaceholder.typicode.com/posts" , {
    method:"POST",
    headers:{
        accept: "application/json , /*/ , text/plain" ,
        "content-Type": "application/json",
    },
    body: JSON.stringify({title:titleValue , body:bodyValue}),
   }).then((res) => res.json())
   .then((json) =>console.log(json));

}

document.getElementById("addPost").addEventListener("submit", addPost);