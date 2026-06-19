let size = document.getElementById('size').valueAsNumber;
let maxNumber = document.getElementById('maxNumber').valueAsNumber;
let delayTime = document.getElementById('delay').valueAsNumber;

document.getElementById('size').onchange = () => {
    size = document.getElementById('size').valueAsNumber;
}
document.getElementById('maxNumber').onchange = () => {
    maxNumber = document.getElementById('maxNumber').valueAsNumber;
}
document.getElementById('delay').onchange = () => {
    delayTime = document.getElementById('delay').valueAsNumber;
}

let numbers = [];
let bars = [];

document.getElementById('algorithm').onchange = function(event){
    let sortButton = document.getElementById('sortButton');

    switch(this.value){
        case 'insertion':
            sortButton.addEventListener('click', insertionSort);
            sortButton.removeEventListener('click', selectionSort);
            break;
        case 'selection':
            sortButton.addEventListener('click', selectionSort);
            sortButton.removeEventListener('click', insertionSort);
            break;
        default:
            sortButton.removeEventListener('click', insertionSort);
            sortButton.removeEventListener('click', selectionSort);
            break;
    }
}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function generate(){

    let previousBars = Array.from(document.getElementsByClassName('bar'));
    previousBars.forEach(bar =>
        bar.remove()
    )

    numbers = [];
    bars = [];
    for (let i = 0; i <  size; i ++ ){
        numbers.push(Math.floor(Math.random()*maxNumber));
    }


    for(let i = 0; i <  size; i ++){
        number = numbers[i];
        let div = document.createElement('div');
        
        let height =  Math.sqrt(numbers[i]);
        let maxHeight =  Math.sqrt(maxNumber);
        
        div.classList.add('bar');
        
        div.style.height = height+'px';
        div.style.top = maxHeight + 50-height+'px';

        div.style.left = (i*25)+ 'px';
        
        div.style.backgroundColor = getColor(numbers[i]);
        let bar = {
            number : numbers[i],
            element : div,
        };
        bars.push(bar);
        
        document.getElementById('bar-section').appendChild(div);
        // document.body.appendChild(div);
    }
} 

function updateTime(start, finish){
    let timer = document.getElementById('time');
    timer.textContent = (finish - start)/1000 + 's';
}

async function selectionSort(){
    let start = new Date();

    for(let i = 0; i < size; i++){
        let min = i;
        for(let j = i + 1; j < size; j++){
            if(bars[j].number < bars[min].number)
                min = j;
        }

        if(min != i){
            if(delayTime > 0)
                await delay(delayTime);
            swap(bars, i, min);
        }
    }

    let finish = new Date();
    updateTime(start, finish);
}

async function insertionSort(){
    let start = new Date();

    for(let i = 1; i < size; i++){
        for(let j = i; j > 0 && bars[j].number < bars[j-1].number; j--){
                if(delayTime > 0)
                    await delay(delayTime);
                swap(bars,j,j-1);
        }
    }

    let finish = new Date();
    updateTime(start, finish);
}

async function shellSort() {
    //TODO implement shell sort
}

function swap(array, i, j){
    let temp = array[i];
    array[i] = array[j];
    array[j] = temp;

    let bar1 = array[i].element;
    let bar2 = array[j].element;
    let note1 = array[i].note;
    let note2 = array[j].note;
    
    let bar1Coordinate = getCoords(bar1);
    let bar2Coordinate = getCoords(bar2);
    bar1.style.left = bar2Coordinate.left + 'px';
    bar2.style.left = bar1Coordinate.left + 'px';   
    
}

function getColor(number){
    let red, green, blue;
    let minColor = 0;
    let maxColor = 255;

    let divider = maxNumber / 6;
    let category = Math.floor(number / divider);
    let increasingChange = (number - divider * category) / ( divider / 255);
    let decreasingChange = 255 - increasingChange;

    switch(category){
        case 1:
            red = maxColor;
            green = increasingChange;
            blue = minColor;
            break;
        case 2:
            red = decreasingChange;
            green = maxColor;
            blue = minColor;
            break;
        case 3:
            red = minColor;
            green = maxColor;
            blue = increasingChange;
            break;
        case 4:
            red = minColor;
            green = decreasingChange;
            blue = maxColor;
            break;
        case 5:
            red = increasingChange;
            green = minColor;
            blue = maxColor;
            break;
        default:
            red = maxColor;
            green = minColor;
            blue = decreasingChange;
            break;
    }

    let color = '#' + getColorCode(red) + getColorCode(green) + getColorCode(blue);
    return color;
}

function getColorCode(number){
    number = Math.floor(number);
    let hex = number.toString(16);
    if(hex.length < 2)
        hex = '0'+hex;
    return hex
}

function getCoords(elem) {
  let box = elem.getBoundingClientRect();

  return {
    top: box.top + window.pageYOffset,
    right: box.right + window.pageXOffset,
    bottom: box.bottom + window.pageYOffset,
    left: box.left + window.pageXOffset
  };
}

function getBaseLog(x, y) {
  return Math.log(y) / Math.log(x);
}