// ------------- working with BOM
window.console.log("Hello BOM!");

// --------- window
console.log(window);
console.log(`Window size: ${window.innerHeight}x${window.innerWidth}`);

window.addEventListener("beforeunload", (event) => {
    console.log("Goodbye!");
    // працює, як і повернення з window.onbeforeunload
    // event.returnValue = "Є незбережені зміни. Піти зі сторінки?";
});

// --------- history
console.log(window.history);

// history.back();
// history.forward();
//history.go(-3);   // go back 3 pages
//history.go(3);    // go forward 3 pages

backBtn.onclick = () => history.back();
forwardBtn.onclick = () => history.forward();

// --------- screen
console.log(window.screen);
const title = document.querySelector('h1');

screen.orientation.onchange = () => {
    if (screen.orientation.type === 'landscape-primary')
        title.style.backgroundColor = 'lightblue';
    else
        title.style.backgroundColor = 'darkblue';
}

// --------- location
console.log(location);

w3schoolBtn.onclick = () => {
    location.assign("https://w3schools.com");     // save history
    // location.replace("https://w3schools.com"); // remove history
}

openWindow.onclick = () => {
    window.open("https://w3schools.com", "_blank");
}

// --------- navigator
console.log(navigator);

// --------- geolocation
function askForGeo() {
    console.log(navigator.geolocation);
    
    navigator.geolocation.getCurrentPosition(
        (result) => {
            console.log(`My location: ${result.coords.latitude} : ${result.coords.longitude}`);
        }, 
        () => console.warn("Cannot get your location!"));
}
