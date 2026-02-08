const display= document.getElementById("screen")

function displayToAppend(input)
{
    display.value +=input
}

function clearAll()
{
    display.value=""
}

function calculate()
{
    if(display.value=="") return;

    try{
        display.value=eval(display.value)
    }
    catch{
        display.value="Error"
    }
}

function percentage()
{
    if(display.value=="") return;
    display.value=parseFloat(display.value)/100;
}

function toggleSign()
{
    if(display.value==="") return;
    if(display.value.startsWith("-"))
    {
        display.value=display.value.slice(1);
    }
    else{
        display.value="-"+display.value
    }
}
function backSpace()
{
    display.value=display.value.slice(0,-1);
}