var arr = [{

   user: 'sonu',
    age: 15,
    maried: false,
    istatus:'Stranger',
    Image:'https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D'
},
{
   user: 'gopal',
     age: 20,
     maried: true,
     istatus:'Stranger',
     Image:'https://plus.unsplash.com/premium_photo-1689530775582-83b8abdb5020?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDh8fHxlbnwwfHx8fHw%3D'
}, {
   user: 'monu',
   age: 23,
   maried:false,
   istatus:'Stranger',
   Image:'https://plus.unsplash.com/premium_photo-1689531953275-a5cfcc458931?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDExfHx8ZW58MHx8fHx8'
}, {
   user: 'jon',
   age: 45,
   maried:true,
   istatus:'Stranger',
   Image:'https://plus.unsplash.com/premium_photo-1689977927774-401b12d137d6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE2fHx8ZW58MHx8fHx8'
}, {
   user: 'rohit',
   age: 21,
   maried:false,
   istatus:'Stranger',
   Image:'https://plus.unsplash.com/premium_photo-1705563088246-3673a401ed6a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQwfHx8ZW58MHx8fHx8'
}]


var main = document.querySelector('#main')

function heroFunction(){
     var sum = ''
arr.forEach(function(elem,idx){
    sum = sum + ` <div id="main">
        <div class="card">
            <img src="${elem.Image}"
                alt="">
            <h1>${elem.user}</h1>
            <h5>${elem.age}</h5>
            <h4>Maried :${elem.maried}</h4>
            <h2>${elem.istatus}</h2>
            <button id=${idx}>Add Friend</button>
        </div>
    </div>`
})
main.innerHTML = sum
}

heroFunction()

main.addEventListener('click',function(dets){
   var gold = arr[dets.target.id] 
   if(gold.istatus =='stranger'){
    gold.istatus ='friends'
   }
   else{
    gold.istatus = 'stranger'
   }
    // gold.istatus ='Friends'
    heroFunction()

 
   
})


   




// var sum = ''

// arr.forEach(function(elem){

//     sum = sum + `<div class="card">
//         <img src="${elem.Image}"
//         alt = "">
//         <h1>${elem.user}</h1>
//         <h5>${elem.age}</h5>
//         <h4>Maried: ${elem.maried}</h4>
//         <button>Add Friend</button>
//     </div>`

// })

// var body = document.querySelector('body')
// body.innerHTML = sum









// // console.log(arr[3].user)

// var sum = 0

// arr.forEach(function(elem){
   
//    sum = sum + elem.age
// })
// console.log(sum)


