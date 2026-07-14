import {createTracker} from "./tracker.js"

//Task: createTracker() — Milestone 1

// const t = createTracker();

// t.add("taxi",500);
// t.add("coffee",150);
// t.add("lunch",800);

// console.log(t.list());
// // [
// //   { label: 'taxi', amount: 500 },
// //   { label: 'coffee', amount: 150 },
// //   { label: 'lunch', amount: 800 }
// // ]

// console.log(t.total());// 1450
// console.log(t.summary());

// // Isolation check — a second tracker must be completely independent:
// const t2 = createTracker();

// t2.add("book",1200);
// console.log(t2.total()); // 1200
// console.log(t.total()); // still 1450 — t must be untouched
// console.log(t.total());
// console.log(t.expenses);



// Milestone 2 — Make it a real CLI


// const args = process.argv.slice(2);
// console.log(args);

// let command = args[0]
// const t3 = createTracker();


// switch (command){
//     case 'add' : 
//         t3.add(args[1],Number(args[2]));
//         // console.log(t3.list())
//     break;
//     case 'list' :
//         console.log(t3.list());
//     break;
//     case 'total':
//         console.log(t3.total());
//     break;
//     default :
//     console.log("choose between add, list , total for example : npm app.js add 'taxi' 500")
// }


// Milestone 3 — Persistence with fs (the payoff)

const args = process.argv.slice(2);
console.log(args);

let command = args[0]
const t3 = createTracker("expenses.json");


switch (command){
    case 'add' : 
        t3.add(args[1],Number(args[2]));
        //t3.add('Bmw',10000);
        console.log(t3.list())
    break;
    case 'list' :
        console.log(t3.list());
    break;
    case 'total':
        console.log(t3.total());
    break;
    case 'remove':
        console.log(t3.remove())
    break;
    case 'expensesOver':
        console.log(typeof(args[1]))
        console.log(t3.expensesOver(args[1]))
    break;
    case 'labels':
        console.log(t3.labels())
    break;
    case 'totalOver':
        console.log(t3.totalOver(args[1]))
    break;
    default :
    console.log("choose between add, list , total for example : npm app.js add 'taxi' 500")
}


    
