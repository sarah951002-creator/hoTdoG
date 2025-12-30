let i = 0,
  imgArr = new Array();
imgArr[0] = "https://i.imgur.com/5hvAEu7.jpeg";
imgArr[1] = "https://i.imgur.com/nU94YaR.jpeg";
imgArr[2] = "https://i.imgur.com/cSARI83.jpeg";

function showImg() {
  document.getElementById("ico").src = imgArr[i];
  i = (i + 1) % 3;
}

function show() {
  setInterval(showImg, 2000);
}