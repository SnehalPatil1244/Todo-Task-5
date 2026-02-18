const cl = console.log;

const TodoForm = document.getElementById('TodoForm')
const TodoItem = document.getElementById('TodoItem')
const TodoContainer = document.getElementById('TodoContainer')
const addtodobtn = document.getElementById('addtodobtn')
const Updatetodobtn = document.getElementById('Updatetodobtn')

function snackbar(msg){
    Swal.fire({
        title : msg,
        icon : 'success',
        timer : 3000
    })
}

let todoarr = [
    {
        todoItem:"Angular",
        todoId:"786",
    },
    {
        todoItem:"Node",
        todoId:"678",
    }
];


//read

function createLists(arr){
    result = ` <ul class="list-group">`
    arr.forEach((ele)=>{
        result += `<li  id="${ele.todoId}" class="list-group-item d-flex justify-content-between align-items-center">
                                    <strong>${ele.todoItem}</strong>
                                    <div>
                                        <i onclick=onEdit(this)
                                        class="fa-solid fa-pen-to-square fa-2x text-success" role="button"></i>
                                        <i  onclick=onRemove(this)
                                        class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
                                    </div>
                                </li>`
    })
    result += `</ul>`
    let TodoContainer = document.getElementById('TodoContainer')
    TodoContainer.innerHTML = result;
}
createLists(todoarr);

//add
function ontodosubmit(eve){
    eve.preventDefault()
    let Todo_Obj = {
        todoItem : TodoItem.value,
        todoId : Date.now().toString()
    }
    todoarr.unshift(Todo_Obj);
    TodoForm.reset()

    let li = document.createElement('li')
    li.id = Todo_Obj.todoId;
    li.className = `list-group-item d-flex justify-content-between align-items-center`
    li.innerHTML = ` <strong>${Todo_Obj.todoItem}</strong>
                                    <div>
                                        <i onclick=onEdit(this)
                                        class="fa-solid fa-pen-to-square fa-2x text-success" role="button"></i>
                                        <i onclick=onRemove(this)
                                        class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
                                    </div>
                                </li>`

                                let ul = document.querySelector('#TodoContainer ul')
                                ul.append(li);
                  snackbar(`New Todo Item is ${Todo_Obj.todoItem} is Added Successfully!!!`)
}


 function onRemove(ele){
    let REMOVE_ID = ele.closest('li').id
    let getconfirm = confirm(`Are You Sure You Want To is ${REMOVE_ID} is Remove Successfully!!`)
    if(getconfirm){
        let getindex = todoarr.findIndex((t)=>{
            return t.todoId === REMOVE_ID
        })
        todoarr.splice(getindex,1)
        ele.closest('li').remove()
    }

 }

let EDIT_ID;
 function onEdit(ele){
    EDIT_ID = ele.closest('li').id
    let EDIT_OBJ = todoarr.find((t)=>{
        return t.todoId === EDIT_ID
    })
    TodoItem.value = EDIT_OBJ.todoItem;
    addtodobtn.classList.add('d-none')
    Updatetodobtn.classList.remove('d-none')


 }

function ontodoupdate(eve){
    let UPDATED_OBJ ={
        todoItem : TodoItem.value,
        todoId : EDIT_ID
    }
    let getindex = todoarr.findIndex((t)=>{
        return t.todoId === EDIT_ID
    })

    todoarr[getindex] = UPDATED_OBJ;
    addtodobtn.classList.remove('d-none')
    Updatetodobtn.classList.add('d-none')

    let li = document.getElementById(EDIT_ID).firstElementChild
    li.innerHTML = UPDATED_OBJ.todoItem;

    snackbar(`Todo Item is ${UPDATED_OBJ.todoItem} is updated successfully!!!`)
}



TodoForm.addEventListener('submit',ontodosubmit)
Updatetodobtn.addEventListener('click',ontodoupdate)



