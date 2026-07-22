/* =================================================
   LOADING SCREEN
================================================= */

const passcodeScreen = document.querySelector("#passcodeScreen");

const plane = document.querySelector(".plane");
const loadingProgress = document.querySelector(".loading-progress");
const loadingBar = document.querySelector(".loading-bar");
const loadingScreen = document.querySelector("#loadingScreen");


let value = 0;


const loading = setInterval(() => {


    value++;


    const barWidth = loadingBar.clientWidth;

    const percent = value / 100;

    const planeX = percent * barWidth;



    // Plane movement

    plane.style.left = `${planeX}px`;



    // Loading progress

    loadingProgress.style.width = `${planeX}px`;




    if(value >= 100){


        clearInterval(loading);


        loadingProgress.style.width = "100%";



        setTimeout(()=>{


            loadingScreen.style.display = "none";


            passcodeScreen.classList.add("active");


        },300);


    }



},35);









/* =================================================
   PASSCODE SYSTEM
================================================= */


let input = "";


const correctPasscode = "2307";


const dots = document.querySelectorAll(".dot");


const keys = document.querySelectorAll(".key");


const deleteBtn = document.querySelector(".delete");


const passcodeMessage = document.querySelector("#passSubtitle");







/*
    INPUT NUMBER
*/


keys.forEach(key=>{


    key.addEventListener("click",()=>{


        if(input.length >= 4) return;



        input += key.dataset.number;


        updateDots();




        if(input.length === 4){


            checkPasscode();


        }


    });



});







/*
    DELETE BUTTON
*/


deleteBtn.addEventListener("click",()=>{


    input = input.slice(0,-1);


    updateDots();



});









/*
    UPDATE DOT
*/


function updateDots(){


    dots.forEach(dot=>{


        dot.classList.remove("active");


    });



    for(let i = 0; i < input.length; i++){


        dots[i].classList.add("active");


    }


}









/*
    CHECK PASSWORD
*/


function checkPasscode(){


    if(input === correctPasscode){


        successPasscode();


    }
    else{


        wrongPasscode();


    }


}









/*
    WRONG PASSWORD
*/


function wrongPasscode(){


    dots.forEach(dot=>{


        dot.classList.add("error");


    });



    passcodeScreen.classList.add("shake");



    passcodeMessage.innerHTML =
    "Udaah cii, pakai tanggal sekarang aja 📅";




    setTimeout(()=>{


        passcodeScreen.classList.remove("shake");


        input = "";



        dots.forEach(dot=>{


            dot.classList.remove("error");

            dot.classList.remove("active");


        });



    },600);



}













/* =================================================
   SCREEN ELEMENTS
================================================= */


const welcomeScreen = document.getElementById("welcomeScreen");

const introScreen = document.getElementById("introScreen");


const heartScreen = document.getElementById("heartScreen");

const heartBtn = document.getElementById("heartBtn");

const flash = document.getElementById("flash");


const musicScreen = document.getElementById("musicScreen");


const nextMusicBtn = document.getElementById("nextMusicBtn");


const beautifulScreen = document.getElementById("beautifulScreen");


const birthdaySong = document.getElementById("birthdaySong");


const continueBtn = document.getElementById("continueBtn");


const messageScreen = document.getElementById("messageScreen");


const voiceOver = document.getElementById("voiceOver");


const messageMusic = document.getElementById("messageMusic");


const voiceOverlay = document.getElementById("voiceOverlay");









/* =================================================
   LETTER TITLE TYPING
================================================= */


const letterTitle = document.getElementById("letterTitle");


const titleText = "For My Favorite Person";


let typing = false;



function typingTitle(){


    if(typing) return;



    typing = true;


    letterTitle.textContent = "";



    let i = 0;



    function type(){


        if(i < titleText.length){


            letterTitle.textContent += titleText.charAt(i);


            i++;


            setTimeout(type,60);


        }
        else{


            typing = false;


        }


    }



    type();


}









/* =================================================
   PASSCODE SUCCESS
================================================= */


function successPasscode(){


    passcodeScreen.classList.remove("active");



    setTimeout(()=>{


        welcomeScreen.classList.add("active");


    },500);





    setTimeout(()=>{


        welcomeScreen.classList.remove("active");


        introScreen.classList.add("active");



    },3500);



}









/* =================================================
   INTRO → HEART
================================================= */


const nextBtn = document.getElementById("nextBtn");



nextBtn.addEventListener("click",()=>{


    introScreen.classList.remove("active");



    setTimeout(()=>{


        heartScreen.classList.add("active");



    },500);



});

/* =================================================
   HEART UNLOCK
================================================= */


heartBtn.addEventListener("click",()=>{


    heartBtn.classList.add("unlock");



    setTimeout(()=>{


        flash.classList.add("active");



    },550);





    setTimeout(()=>{


        flash.classList.remove("active");


        heartScreen.classList.remove("active");


        musicScreen.classList.add("active");



    },900);



});









/* =================================================
   PLAYLIST DATA
================================================= */


const playlist = [


    {
        title:"Cry For You",
        artist:"OMAT",
        src:"assets/music/Cry-For-You-OMAT.mp3",
        cover:"assets/images/music cover.png"
    },


    {
        title:"Valhalla",
        artist:"OMAT",
        src:"assets/music/Valhalla-OMAT.mp3",
        cover:"assets/images/music cover.png"
    }


];









/* =================================================
   SPOTIFY MUSIC PLAYER
================================================= */


const coverImage = document.getElementById("coverImage");


const songs = document.querySelectorAll(".song");


const playButtons = document.querySelectorAll(".song-play");


const progressBars = document.querySelectorAll(".song-progress-fill");


const currentTimes = document.querySelectorAll(".current-song-time");



let currentSong = 0;









/*
    LOAD SONG
*/


function loadSong(index){


    currentSong = index;



    birthdaySong.pause();



    birthdaySong.src = playlist[index].src;


    birthdaySong.load();



    coverImage.src = playlist[index].cover;





    songs.forEach(song=>{


        song.classList.remove("active-song");


    });




    playButtons.forEach(btn=>{


        btn.innerHTML = "▶";


    });





    progressBars.forEach(bar=>{


        bar.style.width = "0%";


    });





    currentTimes.forEach(time=>{


        time.innerHTML = "0:00";


    });





    songs[index].classList.add("active-song");



}









loadSong(0);









/*
    PLAY SONG
*/


function playSong(){


    birthdaySong
    .play()
    .catch(err=>console.log(err));



    playButtons[currentSong].innerHTML = "❚❚";



}









/*
    PAUSE SONG
*/


function pauseSong(){


    birthdaySong.pause();



    playButtons[currentSong].innerHTML = "▶";



}









/*
    PLAY BUTTON
*/


playButtons.forEach((button,index)=>{


    button.addEventListener("click",(e)=>{


        e.stopPropagation();




        if(currentSong !== index){



            loadSong(index);


            playSong();


            return;


        }






        if(birthdaySong.paused){


            playSong();



        }
        else{


            pauseSong();



        }



    });



});









/*
    SONG ROW CLICK
*/


songs.forEach(song=>{


    song.addEventListener("click",(e)=>{


        if(
            e.target.closest(".song-progress") ||
            e.target.closest(".song-play")
        ){

            return;

        }





        loadSong(Number(song.dataset.index));



        playSong();



    });



});









/* =================================================
   MUSIC PROGRESS
================================================= */


birthdaySong.addEventListener("timeupdate",()=>{


    if(!birthdaySong.duration) return;





    const percent =
    (birthdaySong.currentTime / birthdaySong.duration) * 100;





    progressBars[currentSong].style.width =
    percent + "%";






    let minute =
    Math.floor(birthdaySong.currentTime / 60);





    let second =
    Math.floor(birthdaySong.currentTime % 60);






    if(second < 10){


        second = "0" + second;


    }





    currentTimes[currentSong].innerHTML =
    `${minute}:${second}`;



});









/* =================================================
   SEEK BAR
================================================= */


const progressContainers =
document.querySelectorAll(".song-progress");



let isSeeking = false;





progressContainers.forEach((progress,index)=>{



    progress.addEventListener("click",(e)=>{


        e.stopPropagation();



        if(index !== currentSong) return;



        updateSeek(e,progress);



    });







    progress.addEventListener("mousedown",(e)=>{


        e.preventDefault();


        e.stopPropagation();




        if(index !== currentSong) return;




        isSeeking = true;



        updateSeek(e,progress);



    });



});









document.addEventListener("mousemove",(e)=>{


    if(!isSeeking) return;



    updateSeek(
        e,
        progressContainers[currentSong]
    );



});









document.addEventListener("mouseup",()=>{


    isSeeking = false;



});









function updateSeek(e,progress){


    if(!birthdaySong.duration) return;





    const rect =
    progress.getBoundingClientRect();





    let percent =
    (e.clientX - rect.left) / rect.width;





    percent =
    Math.max(0,Math.min(percent,1));





    birthdaySong.currentTime =
    percent * birthdaySong.duration;



}

/* =================================================
   SPOTIFY -> BEAUTIFUL SCREEN
================================================= */


nextMusicBtn.addEventListener("click",()=>{


    birthdaySong.pause();



    musicScreen.classList.remove("active");



    setTimeout(()=>{


        beautifulScreen.classList.add("active");



    },400);



});









/* =================================================
   BEAUTIFUL -> MESSAGE
================================================= */


continueBtn.addEventListener("click",async()=>{


    beautifulScreen.classList.remove("active");



    setTimeout(async()=>{


        messageScreen.classList.add("active");



        typingTitle();





        voiceOverlay.classList.remove("hide");





        voiceOver.currentTime = 0;

        messageMusic.currentTime = 0;





        voiceOver.volume = 1;

        messageMusic.volume = 1;







        messageMusic
        .play()
        .then(()=>{

            console.log("BGM jalan");

        })
        .catch(err=>{

            console.error("BGM Error:",err);

        });







        voiceOver
        .play()
        .then(()=>{


            console.log("Voice jalan");


        })
        .catch(err=>{


            console.error("Voice Error:",err);


        });



    },500);



});









/* =================================================
   ENVELOPE SYSTEM
================================================= */


const envelopeScreen =
document.getElementById("envelopeScreen");



const envelope =
document.querySelector(".envelope");



const messageWrapper =
document.querySelector(".message-wrapper");









voiceOver.addEventListener("ended",()=>{


    voiceOverlay.classList.add("hide");



    envelopeScreen.classList.add("active");



});









if(envelope){


    envelope.addEventListener("click",()=>{


        envelopeScreen.classList.remove("active");



        setTimeout(()=>{


            messageWrapper.classList.add("show");



        },300);



    });


}









/* =================================================
   LETTER -> GALLERY
================================================= */


const nextLetterBtn =
document.getElementById("nextLetterBtn");





if(nextLetterBtn){



    nextLetterBtn.addEventListener("click",()=>{



        voiceOver.pause();

        messageMusic.pause();





        messageWrapper.classList.remove("show");



        messageScreen.classList.remove("active");







        setTimeout(()=>{


            startGallery();



        },500);



    });



}









/* =================================================
   PHOTO GALLERY
================================================= */


const galleryScreen =
document.getElementById("galleryScreen");



const galleryMusic =
document.getElementById("galleryMusic");



const finishGalleryBtn =
document.getElementById("finishGalleryBtn");



const finalScreen =
document.getElementById("finalScreen");



const nextFinalBtn =
document.getElementById("nextFinalBtn");









function startGallery(){



    galleryScreen.classList.add("active");





    galleryMusic.currentTime = 0;



    galleryMusic.volume = 0.25;







    galleryMusic
    .play()
    .catch(err=>{


        console.log(err);


    });









    const photos =
    document.querySelectorAll(".photo-item");







    photos.forEach((photo,index)=>{



        photo.style.opacity = "0";



        photo.style.transform =
        "translateY(40px) scale(.95)";







        setTimeout(()=>{



            photo.style.opacity = "1";



            photo.style.transform =
            "translateY(0) scale(1)";



        },index * 120);



    });









    // sembunyikan tombol dahulu

    nextFinalBtn.classList.remove("show");







    // tampilkan setelah semua foto muncul

    setTimeout(()=>{


        nextFinalBtn.classList.add("show");



    },photos.length * 120);



}













/* =================================================
   GALLERY -> FINAL
================================================= */


if(nextFinalBtn){



    nextFinalBtn.addEventListener("click",()=>{



        galleryScreen.classList.remove("active");



        finalScreen.classList.add("active");



    });



}









/* =================================================
   OPEN GALLERY BUTTON
================================================= */


const openGalleryBtn =
document.getElementById("openGalleryBtn");





if(openGalleryBtn){



    openGalleryBtn.addEventListener("click",()=>{



        voiceOver.pause();



        messageMusic.pause();





        messageScreen.classList.remove("active");







        setTimeout(()=>{


            startGallery();



        },500);



    });



}

/* =================================================
   DEBUG
================================================= */


console.log("SCRIPT BERJALAN");


console.log(
    "nextMusicBtn:",
    nextMusicBtn
);


console.log(
    "continueBtn:",
    continueBtn
);