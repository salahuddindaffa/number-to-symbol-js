let numbers = "213411";

// code here


// if(typeof numbers !== "number"){
// //     console.log("Input bukanlah angka")

/* pakai (numbers.length === 0 || isNaN(numbers)) abiar angka 0 termasuk ke false */
if(numbers.length === 0 || isNaN(numbers)){
    console.log(`Input bukanlah angka`)
}
// }
// if (!Number(numbers)){
//     console.log('input juga bukan angka');
// }


// // console.log(numbers === "")
// // console.log(numbers.length === 0)

else{
    for(let i = 0; i <= numbers.length -1 ; i++){
        let numbers2 =Number(numbers[i])
        let result ="";
       
        if(numbers2 % 2 === 0){
            for(let j = 0; j < numbers2; j++){
            result += "@";
        }

        }else{
            for(let j = 0; j < numbers2;j++){
            result += "#";
        }
        } if(i > 0){
            let back = Number(numbers[i-1]);
            if(numbers2 + back >= 5 ){
            result += "$";}

    }   console.log(result);
    }
}


      