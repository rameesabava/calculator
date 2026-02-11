// display content in calc screen

const calcDisplay = (content) =>{
    result.value += content
}
const clearCalcScreen = () =>{
    result.placeholder = 0
    result.value = ""
}

// calc output
const calcResult = ()=>{
    try{
        result.value = eval(result.value)
    }catch(err){
        result.value = ""
        result.placeholder = "Invalid Expression"
    }
} 

// delete calcScreen
const delCalcScreen=()=>{
    result.value = result.value.slice(0,-1)
}