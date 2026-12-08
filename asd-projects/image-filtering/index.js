// This is a small program. There are only two sections. This first section is what runs
// as soon as the page loads.
$(document).ready(function () {
  render($("#display"), image);
  $("#apply").on("click", applyAndRender);
  $("#reset").on("click", resetAndRender);
   $("#reddify").on("click", applyReddify);
  $("#decBlue").on("click", applyDecBlue);
});

/////////////////////////////////////////////////////////
//////// event handler functions are below here /////////
/////////////////////////////////////////////////////////

// this function resets the image to its original value; do not change this function
function resetAndRender() {
  reset();
  render($("#display"), image);
}

// this function applies the filters to the image and is where you should call
// all of your apply functions
function applyAndRender() {
  // Multiple TODOs: Call your apply function(s) here
applyFilter(increaseGreenByBlue);

  // do not change the below line of code
  render($("#display"), image);
}

function applyReddify() {
  // Multiple TODOs: Call your apply function(s) here
applyFilter(reddify);

  // do not change the below line of code
  render($("#display"), image);
}

function applyDecBlue() {
  // Multiple TODOs: Call your apply function(s) here
applyFilter(decreaseBlue);

  // do not change the below line of code
  render($("#display"), image);
}

/////////////////////////////////////////////////////////
// "apply" and "filter" functions should go below here //
/////////////////////////////////////////////////////////

// TODO 1, 2, 3 & 5: Create the applyFilter function here
function applyFilter(filterFunction){
for(var row = 0; row < image.length; row++){
  for(var col = 0; col < image[row].length; col++){
    var pixel = image[row][col];
    var pixelArray = rgbStringToArray(pixel);
    //console.log(pixelArray)
    //Modify array here!!
    filterFunction(pixelArray)
    var updatedPixel = rgbArrayToString(pixelArray);
    //console.log(updatedPixel)
    image[row][col] = updatedPixel;

  }
}
}

// TODO 9 Create the applyFilterNoBackground function
function applyFilter(filterFunction){
    var backgroundColor = image[0][0]
for(var row = 0; row < image.length; row++){
  for(var col = 0; col < image[row].length; col++){
    var pixel = image[row][col];
    if(pixel !== backgroundColor){
    var pixelArray = rgbStringToArray(pixel);
    
    //Modify array here!!
    filterFunction(pixelArray)
    var updatedPixel = rgbArrayToString(pixelArray);
  
    image[row][col] = updatedPixel;
    }
  }
}
}

// TODO 6: Create the keepInBounds function
function keepInBounds(num){
  if(num < 0){
    return 0
  }else if(num > 255){
    return 255
  }else{
    return num
  }
}


// TODO 4: Create reddify filter function
function reddify(pixel){
pixel[RED] = 200
}

// TODO 7 & 8: Create more filter functions
function decreaseBlue(pixel){
pixel[BLUE] -= 50
pixel[BLUE] = keepInBounds(pixel[BLUE])
}

function increaseGreenByBlue(pixel){
pixel[GREEN] += pixel[BLUE]
pixel[GREEN] = keepInBounds(pixel[GREEN])
}

// CHALLENGE code goes below here
