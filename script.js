const form=document.querySelector("#clothing-form");
const wardrobeList=document.querySelector("#wardrobe-list");
const message=document.querySelector("#message");

form.addEventListener("submit", function(event){
  event.preventDefault();
  
  const name = document.querySelector("#item-name").value;
  const catagory = document.querySelector("#catagory").value;
  const color = document.querySelector("#color").value;
  const season = document.querySelector("#season").value;
  const photo = document.querySelector("#item-photo").files[0];

  const card =document.createElement("article");
  card.className="clothing-card";

  const image=document.createElement("img");
  image.src=URL.createObjectURL(photo);
  image.alt=name;

  const title=document.createElement("h3");
  title.textContent=name;

  const details =document.createElement("p");
  details.textContent =`${catagory} . ${color} . ${season}`;

  card.append(image, title,details);
  wardrobeList.append(card);

  message.textContent=`${name} was added to your wardrobe`;
  form.reset();



});

