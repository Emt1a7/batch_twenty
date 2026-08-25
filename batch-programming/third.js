function arrayReader() {
    const dataFive = ["bruh", 3, "10", ["bruh4", "bruh5", "ostad" ]];
    const lastIndexOfDataFive = dataFive.length - 1;
    const lastArray = dataFive[lastIndexOfDataFive];
    const lastArrayArray = lastArray[lastArray.length -1];
    console.log(lastArrayArray)
}
arrayReader();