/* =====================================================
   BIRTHDAY WEBSITE
   ANH ZMZ
===================================================== */


/* =====================================================
   CONFIG
===================================================== */

/*
    Video Happy Birthday từ YouTube.

    Nếu sau này muốn đổi bài,
    chỉ cần đổi VIDEO_ID.
*/

const VIDEO_ID = "_z-1fTlSDF0";


/* =====================================================
   VARIABLES
===================================================== */

let birthdayPlayer = null;

let musicPlaying = false;

let youtubeReady = false;


/* =====================================================
   YOUTUBE API
===================================================== */

/*
    YouTube sẽ tự động gọi hàm này
    sau khi API được tải.
*/

function onYouTubeIframeAPIReady() {

    console.log(
        "YouTube API loaded."
    );


    birthdayPlayer =
        new YT.Player(
            "youtubeMusic",
            {

                width: "200",

                height: "200",

                videoId: VIDEO_ID,

                playerVars: {

                    autoplay: 0,

                    controls: 0,

                    disablekb: 1,

                    fs: 0,

                    loop: 1,

                    playlist: VIDEO_ID,

                    playsinline: 1,

                    rel: 0

                },

                events: {

                    onReady:
                        onMusicReady,

                    onStateChange:
                        onMusicStateChange,

                    onError:
                        onMusicError

                }

            }
        );

}


/* =====================================================
   YOUTUBE READY
===================================================== */

function onMusicReady(event) {

    youtubeReady = true;


    /*
        Volume 70%
    */

    event.target.setVolume(70);


    console.log(
        "🎵 Happy Birthday đã sẵn sàng."
    );

}


/* =====================================================
   MUSIC STATE
===================================================== */

function onMusicStateChange(event) {


    /*
        1 = PLAYING
    */

    if (
        event.data ===
        YT.PlayerState.PLAYING
    ) {

        musicPlaying = true;

        updateMusicButton();

        console.log(
            "🎵 Nhạc đang phát."
        );

    }


    /*
        2 = PAUSED
    */

    if (
        event.data ===
        YT.PlayerState.PAUSED
    ) {

        musicPlaying = false;

        updateMusicButton();

    }


    /*
        0 = ENDED

        Loop lại bài hát.
    */

    if (
        event.data ===
        YT.PlayerState.ENDED
    ) {

        birthdayPlayer.seekTo(
            0,
            true
        );

        birthdayPlayer.playVideo();

    }

}


/* =====================================================
   YOUTUBE ERROR
===================================================== */

function onMusicError(event) {

    console.error(
        "YouTube Music Error:",
        event.data
    );


    musicPlaying = false;


    updateMusicButton();


    /*
        Các mã lỗi phổ biến:

        2   = request không hợp lệ
        5   = HTML5 player error
        100 = video không tồn tại
        101 = không cho embed
        150 = không cho embed
    */

    if (
        event.data === 101 ||
        event.data === 150
    ) {

        console.warn(
            "Video này không cho phép nhúng."
        );

    }

}


/* =====================================================
   PLAY MUSIC
===================================================== */

function playBirthdayMusic() {


    if (
        !birthdayPlayer ||
        !youtubeReady
    ) {

        console.warn(
            "⏳ YouTube player chưa sẵn sàng."
        );

        return;

    }


    /*
        Bật tiếng.
    */

    birthdayPlayer.unMute();


    birthdayPlayer.setVolume(
        70
    );


    /*
        Phát nhạc.
    */

    birthdayPlayer.playVideo();


    musicPlaying = true;


    updateMusicButton();

}


/* =====================================================
   STOP MUSIC
===================================================== */

function stopBirthdayMusic() {


    if (!birthdayPlayer) {

        return;

    }


    birthdayPlayer.pauseVideo();


    musicPlaying = false;


    updateMusicButton();

}


/* =====================================================
   TOGGLE MUSIC
===================================================== */

function toggleMusic() {


    if (musicPlaying) {

        stopBirthdayMusic();

    } else {

        playBirthdayMusic();

    }

}


/* =====================================================
   MUSIC BUTTON
===================================================== */

function updateMusicButton() {


    const button =
        document.getElementById(
            "musicControl"
        );


    if (!button) {

        return;

    }


    if (musicPlaying) {

        button.innerHTML =
            "🎵";

        button.classList.add(
            "playing"
        );

        button.title =
            "Tắt nhạc";

    } else {

        button.innerHTML =
            "🔇";

        button.classList.remove(
            "playing"
        );

        button.title =
            "Bật nhạc";

    }

}


/* =====================================================
   OPEN BIRTHDAY
===================================================== */

function openBirthday() {


    /*
        QUAN TRỌNG:

        Hàm này được gọi trực tiếp
        khi người dùng click nút.

        Vì vậy đây là thời điểm
        thích hợp để gọi playVideo().
    */

    playBirthdayMusic();


    /*
        Confetti
    */

    createConfetti(
        120
    );


    /*
        Cuộn xuống.
    */

    const section =
        document.getElementById(
            "birthdaySection"
        );


    if (section) {

        section.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }

}


/* =====================================================
   OPEN LETTER
===================================================== */

function openLetter() {


    const section =
        document.getElementById(
            "letterSection"
        );


    const letter =
        document.querySelector(
            ".letter"
        );


    /*
        Nếu nhạc đang tắt
        thì bật lại.
    */

    if (!musicPlaying) {

        playBirthdayMusic();

    }


    /*
        Cuộn tới thiệp.
    */

    if (section) {

        section.scrollIntoView({

            behavior: "smooth",

            block: "center"

        });

    }


    /*
        Mở thiệp sau 600ms.
    */

    setTimeout(
        function() {

            if (letter) {

                letter.classList.add(
                    "active"
                );

            }


            createConfetti(
                150
            );

        },
        600
    );

}


/* =====================================================
   CONFETTI
===================================================== */

function createConfetti(
    amount = 100
) {


    const container =
        document.getElementById(
            "confetti-container"
        );


    if (!container) {

        return;

    }


    const symbols = [

        "★",
        "✦",
        "♥",
        "●",
        "■",
        "🎉",
        "🎂"

    ];


    for (
        let i = 0;
        i < amount;
        i++
    ) {


        const confetti =
            document.createElement(
                "div"
            );


        confetti.classList.add(
            "confetti"
        );


        /*
            Random symbol
        */

        confetti.innerHTML =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        /*
            Random position
        */

        confetti.style.left =
            Math.random() *
            100 +
            "%";


        /*
            Random size
        */

        confetti.style.fontSize =
            (
                Math.random() *
                12 +
                8
            ) +
            "px";


        /*
            Random duration
        */

        confetti.style.animationDuration =
            (
                Math.random() *
                3 +
                3
            ) +
            "s";


        /*
            Random delay
        */

        confetti.style.animationDelay =
            Math.random() *
            1.5 +
            "s";


        /*
            Random rotation
        */

        confetti.style.transform =
            `rotate(${
                Math.random() *
                360
            }deg)`;


        container.appendChild(
            confetti
        );


        /*
            Xóa sau animation.
        */

        setTimeout(
            function() {

                confetti.remove();

            },
            7000
        );

    }

}


/* =====================================================
   BIG CELEBRATION
===================================================== */

function celebrate() {


    /*
        Bật nhạc.
    */

    if (!musicPlaying) {

        playBirthdayMusic();

    }


    /*
        Confetti lớn.
    */

    createConfetti(
        300
    );


    /*
        Tạo nhiều đợt confetti.
    */

    let count = 0;


    const fireworks =
        setInterval(
            function() {


                createConfetti(
                    80
                );


                count++;


                if (count >= 7) {

                    clearInterval(
                        fireworks
                    );

                }

            },
            600
        );

}


/* =====================================================
   TYPING EFFECT
===================================================== */

const typingElement =
    document.getElementById(
        "typingText"
    );


const typingMessage =
    "Một ngày đặc biệt dành cho một người anh đặc biệt – anh ZMZ. ❤️";


let typingIndex = 0;


function typeMessage() {


    if (!typingElement) {

        return;

    }


    if (
        typingIndex <
        typingMessage.length
    ) {


        typingElement.innerHTML +=
            typingMessage.charAt(
                typingIndex
            );


        typingIndex++;


        setTimeout(
            typeMessage,
            55
        );

    }

}


setTimeout(
    typeMessage,
    1000
);


/* =====================================================
   CREATE STARS
===================================================== */

function createStars() {


    const stars =
        document.querySelector(
            ".stars"
        );


    if (!stars) {

        return;

    }


    for (
        let i = 0;
        i < 60;
        i++
    ) {


        const star =
            document.createElement(
                "span"
            );


        star.innerHTML =
            "✦";


        star.style.position =
            "fixed";


        star.style.left =
            Math.random() *
            100 +
            "%";


        star.style.top =
            Math.random() *
            100 +
            "%";


        star.style.fontSize =
            (
                Math.random() *
                8 +
                4
            ) +
            "px";


        star.style.color =
            "rgba(255,214,0," +
            (
                Math.random() *
                0.4 +
                0.1
            ) +
            ")";


        star.style.pointerEvents =
            "none";


        star.style.animation =
            `twinkle ${
                Math.random() *
                3 +
                2
            }s infinite`;


        star.style.animationDelay =
            Math.random() *
            2 +
            "s";


        stars.appendChild(
            star
        );

    }

}


createStars();


/* =====================================================
   CLICK HEART
===================================================== */

document.addEventListener(
    "click",
    function(event) {


        /*
            Không tạo tim khi click
            nút nhạc.
        */

        if (
            event.target.closest(
                ".music-control"
            )
        ) {

            return;

        }


        /*
            Tạo trái tim.
        */

        const heart =
            document.createElement(
                "div"
            );


        heart.innerHTML =
            "❤️";


        heart.style.position =
            "fixed";


        heart.style.left =
            event.clientX +
            "px";


        heart.style.top =
            event.clientY +
            "px";


        heart.style.pointerEvents =
            "none";


        heart.style.zIndex =
            "10000";


        heart.style.fontSize =
            "20px";


        heart.style.animation =
            "heartFloat 1s ease forwards";


        document.body.appendChild(
            heart
        );


        setTimeout(
            function() {

                heart.remove();

            },
            1000
        );

    }
);


/* =====================================================
   SPACE = MUSIC
===================================================== */

document.addEventListener(
    "keydown",
    function(event) {


        if (
            event.code ===
            "Space"
        ) {


            /*
                Không kích hoạt khi
                đang nhập input.
            */

            if (
                event.target.tagName ===
                "INPUT"
            ) {

                return;

            }


            event.preventDefault();


            toggleMusic();

        }

    }
);


/* =====================================================
   PAGE LOADED
===================================================== */

window.addEventListener(
    "load",
    function() {

        console.log(
            "🎂 Birthday website loaded!"
        );

        console.log(
            "🎵 Waiting for YouTube player..."
        );

    }
);