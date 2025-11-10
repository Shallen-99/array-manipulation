let shoppingList = []

const input = document.getElementById("itemInput")
const list = document.getElementById("shoppingList")
const add = document.getElementById("add")
const  remove = document.getElementById("remove")

// shoppingList.forEach(item => {
//     const li = document.createElement("li")
//     li.textContent = item
//     list.appendChild(li)
// })

function addItem(item){
    if(shoppingList.includes(item)){
        return "Item has already been added"
    } 
    shoppingList.push(item)
    return `${item} added to list`
}

function removeLastItem(){
    let remove = shoppingList.pop()
    return `${remove} removed from list`
}

function displayList(){
    list.innerHTML = ""

    shoppingList.forEach(item => {
        const li = document.createElement("li")
        li.textContent = item
        list.appendChild(li)
    })
}

function filterItems(items){
    let search = shoppingList.filter((i) =>{
        if (i == items){
            return i
        }
    })
    return search
}
console.log(filterItems("Bread"))

//filter arrays
//include strings