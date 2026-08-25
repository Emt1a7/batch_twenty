// we use while loop when we are having to go through multiple condiotons 
// whereas we use for loop when we are going through a small list of data or table


// == defines that the value are same whereas
// === defines that both the value and the type of data are the same

// while loop, for, for=>, foreach, for of, for in 
// step 1 => initialization
// step 2 => condition check
// step 3 => activity
// step 4 => inc/dec

const arrayData = [1, "data_2", "hello", "hello2", "ostad", 3 ];

let i = 0;
while (i < arrayData.length) {
    console.log(`current data: ${arrayData[i]}`);
    i++;
}

