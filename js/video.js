// Define Video
var video;

// Page Load
window.addEventListener("load", function() {	
	console.log("Good job opening the window")

	video = this.document.querySelector("#player1")
	
	video.autoplay = false;
	console.log("auto play is set to " + video.autoplay)

	video.loop = false;
	console.log("auto play is set to " + video.loop)
});

// Play Button & Volume Info
document.querySelector("#play").addEventListener("click", function() {
	video.play();
	console.log("Play Video");

	document.querySelector("#volume").innerHTML = (video.volume * 100) + "%";
	console.log("Play Video - Volume Updated: " + (video.volume * 100) + "%");
});

// Pause Button
document.querySelector("#pause").addEventListener("click", function() {
	video.pause();
	console.log("Pause Video");
});

// Slow Down
document.querySelector("#slower").addEventListener("click", function() {
	console.log("Slower");

	video.playbackRate *= 0.9;
	console.log("New Speed: " + video.playbackRate);
});

// Speed Up
document.querySelector("#faster").addEventListener("click", function() {
	console.log("Faster");

	video.playbackRate /= 0.9;
	console.log("New Speed: " + video.playbackRate);
});

// Skip Ahead
document.querySelector("#skip").addEventListener("click", function() {
	console.log("Skip");

	if (video.currentTime < video.duration){
		video.currentTime += 10;
		console.log("Current Location of the Video:" + video.currentTime);
	}
	else{
		video.currentTime = 0;
		console.log("Current Location of the Video: " + video.currentTime);
	}
});

// Mute & Unmute
document.querySelector("#mute").addEventListener("click", function() {
	if (video.muted == false){
		console.log("It is muted now");
        video.muted = true;
		document.querySelector("#mute").innerHTML = "Unmute";
    }
    else if (video.muted == true){
		console.log("It is unmuted now");
        video.muted = false;
		document.querySelector("#mute").innerHTML = "Mute";
    }
});

// Define Slider
var slider = document.querySelector("#slider")
// Volume Slider
document.querySelector("#slider").addEventListener("input", function() {
	video.volume = (slider.value / 100);
	document.querySelector("#volume").innerHTML = slider.value + "%";
	console.log("Slider - Volume Updated: " + slider.value + "%");
});

// Old School
document.querySelector("#vintage").addEventListener("click", function() {
	video.classList.add('oldSchool');
	console.log("Changed the style using the oldSchool class");
});

// Original
document.querySelector("#orig").addEventListener("click", function() {
	video.classList.remove('oldSchool');
	console.log("Changed the style to the original");
});