// // setTimeout(()=>{
// //     console.log("run after 2s");
// // },2000);
// // ___________________________________________________
// // let a=true;
// // setTimeout(()=>{
// //     let count=0;
// //     while(a)
// //     {
// //         count++;
// //         console.log(count);

// //     }

// // },0)
// // a=!a;
// // __________________________________________________________________

// // function sayhello()
// // {
// //     console.log("hello");

// // }
// // sayhello();

// // ______________________________________________________________________
// // function add(a,b)
// // {
// //     return a+b;
// // }
// // console.log(add(2,4));
// // console.log(add('a','b'));
// // ______________________________________________________________________________-
// // function product(a,b)
// // {
// //     return a*b;
// // }
// // let product1=(a,b)=>a*b;
// // console.log(product(2,4));
// // console.log(product(12,45));
// // console.log(product(24,36));  
// // _________________________________________________________        
// // function a(d)
// // {
// //     d();
// //     console.log("inside a");
// // }
// // function b()
// // {
// //     console.log("inside b");

// // }
// // a(b);
// // ____________________________________________________________________
// function outer()
// {
//     let count=0;
//     function inner()
//     {
//         count++;
//         console.log(count);
//     }
//     return inner;
// }
// let res=outer();
// res();
// res();