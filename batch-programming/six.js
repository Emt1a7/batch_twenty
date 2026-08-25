function evenOdd(data) {
    if(data %2 == 0) {
        console.log(`${data} is an Even Number`)
    }
    else if(data %2 == 1) {
        console.log(`${data} is an Odd number`)
    } 
    else(
        console.log("Please enter a valid data")
    )
}

evenOdd(4)
evenOdd(3)
evenOdd('not a number')