var sitename=document.getElementById('sitename')
var siteurl=document.getElementById('siteurl')
var alertbox =document.getElementById('alertBox')
var rowdata=document.getElementById('rowdata')
var sitelist=[];

if(localStorage.getItem('sites') !== null){
     sitelist = JSON.parse(localStorage.getItem('sites'))
    displaysite()
}

function validation(){
if(sitename.value.trim().length>=3 && validateURL(siteurl.value)){
return true;
}
else{
       alertbox.classList.remove('d-none');
    alertbox.classList.add('d-block')
}
}

function validateURL(url){
    try{
        new URL(url);
        return true;
    }catch{
        return false;
    }
}
function closeAlert(){
    alertbox.classList.remove('d-block');
    alertbox.classList.add('d-none');
}
function addsite(){
    if(validation()){
    var site={
        name:sitename.value,
        url:siteurl.value
    };
    sitelist.push(site)
}
    localStorage.setItem('sites',JSON.stringify(sitelist))
displaysite()
clear()
}
function displaysite(){
var cartoona='';
for(var i=0;i<sitelist.length;i++){
    cartoona +=`   <tr class=" py-1">
        <td> ${i+1}</td>
        <td >`+sitelist[i].name+`</td>
        <td> <a href=${sitelist[i].url}><button  type="button" class="visit px-3 py-2 rounded-1" ><i class="fa-solid fa-eye"></i> visit</button>
</a></td>
        <td><button onclick="deletee(${i})"  type="button" class="bg-danger px-3 py-2 rounded-1 border-0" ><i class="fa-solid fa-trash"></i> Delete</button></td>
    </tr>
    `
}
rowdata.innerHTML = cartoona;
}

function deletee(deleteindex){
    sitelist.splice(deleteindex,1)
     localStorage.setItem('sites', JSON.stringify(sitelist));
    displaysite();
}
function clear(){
    sitename.value='';
    siteurl.value='';
}