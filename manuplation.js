let Input=document.querySelector("input")
function addvalue(val){
    Input.value+=val

}
function clear1(){
    Input.value=" "

}
function delete1(){
    Input.value=Input.value.slice(0,Input.value.length-1)
}
function evalute(){
    Input.value=eval(Input.value)
}