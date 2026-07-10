var inputdata = document.getElementById("input-data");
var btnadd = document.getElementById("btnadd");
var todolist = document.getElementById("todolist");
var completed = document.getElementById("completed")
btnadd.addEventListener("click", () => {
  var x = inputdata.value.trim(); 
  if (x != null && x != "") 
  {
    createTask(x); 
     inputdata.value = "";
    }
    else{
        alert("Enter the task")
    }
  
});
function createTask(temp)
{
  var item = document.createElement("li"); 
  item.innerHTML = "<span class='comptask'>" + temp + "</span> <span><button class='delete'>Delete</button> <button class='done'>Done</button></span>";
    todolist.appendChild(item); //
    var btndelete = item.querySelector(".delete");
    var btndone = item.querySelector(".done")
    var comptask = item.querySelector(".comptask");
    btndelete.addEventListener("click", () => {
        item.remove();
    })
    btndone.addEventListener("click", () => {
        comptask.style.textDecoration = "line-through";
        completed.appendChild(item);
        btndone.remove();
    })
}
