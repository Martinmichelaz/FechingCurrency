let allData= {};

document.querySelector('input.num-dollars').addEventListener('keydown',(event)=>{
 if (event.key === 'Enter') {
    if(document.querySelector('select').value.length!==0){
	result(document.querySelector('input.num-dollars').value,document.querySelector('select').value);
	}
  }
});

document.querySelector('input.num-dollars').addEventListener('change',()=>{
    if(document.querySelector('select').value.length!==0){
	result(document.querySelector('input.num-dollars').value,document.querySelector('select').value);
	}
  
});

window.onload=()=> changingCoins();

document.querySelector('select').addEventListener('change',()=>{
	if(document.querySelector('input.num-dollars').value.length!==0){
	result(document.querySelector('input.num-dollars').value,document.querySelector('select').value);
	}
});
function changingCoins(){
fetch('https://api.currencyfreaks.com/v2.0/rates/latest?apikey=c8677fc45a3a499f9b34147d9f45a526')
.then((response)=>{
	if (!response.ok) {
  throw new Error('API failed');
}
		return response.json();
}).then((data)=>{
	allData=data;
	
  let someCurrncy=Object.keys(data.rates);
  
	someCurrncy.length=100;
	
	someCurrncy.forEach((currncyName)=>{
	let option= document.createElement('option');
	option.append(document.createTextNode(currncyName));
	option.setAttribute('value',currncyName);
	document.querySelector('select').append(option);
	 });
	 document.querySelector('select').value='';
})
	.catch((error)=>{
		console.log(error)
	})
}

function result(howManyDollors,toWhichCoin){

  let text = `
  You changed ${howManyDollors} dollars 
  to ${(howManyDollors * allData.rates[toWhichCoin]).toFixed(2)} 
  ${toWhichCoin}`;

  let message = document.querySelector('.message p');

  message.style.animation = 'none';
  void message.offsetWidth;

  message.textContent = text;

  message.style.animation = 'fadeIn .6s ease';
}
