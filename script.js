const form=document.querySelector("#clothing-form");
const wardrobeList=document.querySelector("#wardrobe-list");
const message=document.querySelector("#message");

let clothes=JSON.parse(localStorage.getItem("wardrobe")||"[]");
let editingIndex=null;

function saveClothes(){
  try{
    localStorage.setItem("wardrobe", JSON.stringify(clothes));
    return true;
  }catch(error){
    message.textContent="Could not save. Browser storage may be full ";
    return false
  }
}

function displayClothes(){
  wardrobeList.replaceChildren();

  clothes.forEach(function(item,index){
    const card=document.createElement("article");
    card.className="clothing-card";

    const image =document.createElement("img");
    image.src=item.photo
    image.alt=item.name

    const title= document.createElement("h3")
    title.textContent=item.name

    const details=document.createElement("p")
    details.textContent = `${item.catagory} . ${item.color} . ${item.season} `;
    const editButton = document.createElement("button")
    editButton.textContent="Edit";
    editButton.type="button";
    editButton.addEventListener("click",function(){
      editingIndex=index;
      document.querySelector("#item-name").value=item.name;
      document.querySelector("#catagory").value=item.catagory;
      document.querySelector("#color").value=item.color;
      document.querySelector("#season").value=item.season;
      message.textContent="Edit the details and submit to save";
      form.scrollIntoView({behavior:"smooth"});
  });
  const deleteButton= document.createElement("button");
  deleteButton.textContent="Delete";
  deleteButton.type="button";
  deleteButton.addEventListener("click",function(){
    if (!confirm("Delete this item?")) return;

    const previousClothes = [...clothes];
    clothes.splice(index,1);

    if (!saveClothes()){
      clothes=previousClothes;
      return;
    }
    editingIndex=null;
    form.reset();
    displayClothes();
    message.textContent="Item deleted";
  });

  card.append(image,title,details,editButton,deleteButton);
  wardrobeList.append(card);

  });
}

function readPhoto(file){
  return new Promise(function(resolve,reject){
    const reader = new FileReader();
    
    reader.onload=function(){
      resolve(reader.result);
      
    };
    reader.onerror=function(){
      reject(new Error("Couldn't read photo"));
    };

    reader.readAsDataURL(file);
  });
  
}

form.addEventListener("submit",async function (event){
  event.preventDefault();
  const name = document.querySelector("#item-name").value;
  const catagory = document.querySelector("#catagory").value;
  const color = document.querySelector("#color").value;
  const season = document.querySelector("#season").value;
  const file = document.querySelector("#item-photo").files[0];
  
let photo=editingIndex!==null ?clothes[editingIndex].photo:null;
if (file){
  try{
    photo=await readPhoto(file);

  }catch(error){
    message.textContent="Couldn not read the photo Try another file";
    return;
  }
}
if (!photo){
  message.textContent="Please select a photo";
  return

}

const item={name,catagory,color,season,photo};
const previousClothes=[...clothes];

if (editingIndex===null){
  clothes.push(item);

}else{
  clothes[editingIndex]=item;
}
if (!saveClothes()){
  clothes[editingIndex]=item;
}
if (!saveClothes()){
  clothes=previousClothes;
  return;
}
editingIndex=null
form.reset()
displayClothes();
message.textContent=`${name} was added`;
});

displayClothes();