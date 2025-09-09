// const maxNumber = prompt("Enter the Maximum number");
// let guess = prompt("Guess the number ")
// while (true) {
//     if (guess < Maxnumber) {
//         guess = prompt("too Low try again")
//         break;
//     }


// }

//hellow


let newEntry = prompt("Please enter what you want to do")
let todoList = []; 



if(newEntry !== 'new' || newEntry !== 'list' || newEntry !== 'delete'){
    newEntry = prompt("please enter the valid option from list ")

while(newEntry !=='quit'){
//    newEntry = prompt("please enter from the list")
   if(newEntry === 'new'){
       newEntry = prompt("please enter the new todolist")
       todoList.push(newEntry)
       console.log(todoList)
       newEntry = prompt("Please enter what you want to do")

   }
   else if(newEntry === 'list'){
       for(let todo of todoList){
           console.log(todo)
           
       }
       newEntry = prompt("Please enter what you want to do")

   }
   else if(newEntry === 'delete'){
       console.log("you are in delete")
       for(let i=0; i<todoList.length; i++){
           console.log(`${i} : ${todoList[i]}`)
       }
       let delTodo = prompt("please tell me the index of the todo to delete")
       todoList.splice(parseInt(delTodo), 1)
       console.log("todo removed successfully")
       for(let todo of todoList){
           console.log(todo)
       }
       newEntry = prompt("Please enter what you want to do")
   }
  
    
}
}

if(newEntry ==='quit'){
    console.log("Hope you like the game")
}


// hello