
var imgs = Array.from(document.querySelectorAll(".col-md-4 img"));
var lightBox = document.querySelector("#light-box");
var mainBox = document.querySelector(".main-box");
var close = document.querySelector(".close");
var right = document.querySelector(".right");
var left = document.querySelector(".left");

var globalIndex;
for (var i = 0; i < imgs.length; i++) {
    imgs[i].addEventListener("click", function (e) {

        var index = imgs.indexOf(e.target);
        globalIndex = index;
        var targetSrc = e.target.getAttribute("src")
        lightBox.classList.replace("d-none", "d-flex");

        mainBox.style.backgroundImage = `url(${targetSrc})`
    })
}

close.addEventListener("click", function () {

    closeSlider()
})

document.addEventListener("keyup", function (e) {
    console.log(e.key);
    if (e.key == "Escape") {
        closeSlider()
    } else if (e.key === "ArrowRight") {
        getNextSlider()
    } else if (e.key === "ArrowLeft") {
        getPrevSlider()
    }

})

document.addEventListener("click", function (e) {
    if (e.target.id === "light-box") {
        closeSlider()
    }

})

function closeSlider() {
    lightBox.classList.replace("d-flex", "d-none");

}

right.addEventListener("click", function () {

    getNextSlider()
})

left.addEventListener("click", function () {

    getPrevSlider()
})
function getNextSlider() {
    globalIndex++;
    if (globalIndex >= imgs.length) {
        globalIndex = 0;
    }
    mainBox.style.backgroundImage = `url(${imgs[globalIndex].getAttribute("src")})`
}


function getPrevSlider() {
    globalIndex--;
    if (globalIndex < 0) {
        globalIndex = imgs.length - 1;
    }
    mainBox.style.backgroundImage = `url(${imgs[globalIndex].getAttribute("src")})`
}