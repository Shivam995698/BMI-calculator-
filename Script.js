const form = document.querySelector('form');

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const height =  parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const result = document.querySelector('#results');
    if(height=='' || height==NaN || height<0)
    {
        result.innerHTML = `Please give me valid height ${height}`
    }
    else if(weight=='' || weight==NaN || weight<0)
    {
        result.innerHTML = `Please give me valid height ${weight}`
    }
    else{
        const ans = (weight / ((height * height)/10000)).toFixed(2);
        //show the result 
        // result.innerHTML =`<span></span>`;`
        if(ans<18.6)
        {
            result.innerHTML = `<span>${ans} underweight</span>`
        }
        else if(ans>18.6 && ans<24.6){
            result.innerHTML = `<span>${ans} Normal range</span>`
        }
        else{
            result.innerHTML = `<span>${ans} Overweight</span>`
        }
        
    }


})
