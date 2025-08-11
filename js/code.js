const inputBox = document.querySelector('.to-doApp_row_input')
const containerList = document.querySelector('.to-doApp_list')
function add() {
    if(!inputBox.value){
        alert('Enter a task')
    }
    else{
        // let li = document.createElement('li')
        // li.innerText = inputBox.value
        // li.classList.add('to-doApp_list_item')
        // containerList.appendChild(li)
        const newTaskPar = 
        `<li class="to-doApp_list_item">
                    <p>${inputBox.value}</p>
                    <button class="to-doApp_list_button">+</button>
                </li>`
        containerList.insertAdjacentHTML('afterbegin', newTaskPar)
        saveData()
    }
}
window.addEventListener('click', (el) => {
    if(el.target.classList == 'to-doApp_list_item' && el.target.classList !== 'checked'){
        el.target.classList.add('checked')
    }
    else if(el.target.classList == 'to-doApp_list_button'){
        el.target.parentElement.remove()
        saveData()
    }
    else if(el.target.classList == 'to-doApp_list_item checked'){
        el.target.classList.remove('checked')
        saveData()
    }
})
function saveData() {
    localStorage.setItem('data', containerList.innerHTML)
}
function showList(){
    containerList.innerHTML = localStorage.getItem('data')
}
showList()