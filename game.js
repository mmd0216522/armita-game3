const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const startButton = document.getElementById("startButton");
const touchHint = document.getElementById("touchHint");


// =====================================================
// شروع
// =====================================================

startButton.addEventListener("click", function () {

    startScreen.style.display = "none";
    gameScreen.style.display = "block";

    createRoom();

});


// =====================================================
// اتاق
// =====================================================

function createRoom() {

    gameScreen.innerHTML = `

        <div class="room">

            <div class="ceiling-light"></div>


            <div
                class="wallSymbol"
                id="wallSymbol"
            >
                <div class="keySymbol">🔑</div>
                <div class="symbolNumber">3</div>
            </div>


            <div class="table">

                <div
                    class="paper"
                    id="paper"
                >
                    <span>?</span>
                </div>


                <div
                    class="lamp"
                    id="lamp"
                ></div>

            </div>


            <div
                class="drawer"
                id="drawer"
            >
                <div class="drawerHandle"></div>
            </div>


            <div
                class="door"
                id="door"
            >
                <div class="door-handle"></div>
            </div>


            <div class="room-text">

                <h2>
                    اتاق
                </h2>

                <p>
                    شاید چیزی اینجا منتظر تو باشد...
                </p>

            </div>


            <!-- نوشته کاغذ -->

            <div
                class="storyOverlay"
                id="storyOverlay"
            >

                <div class="storyBox">

                    <button
                        class="closeStory"
                        id="closeStory"
                    >
                        ×
                    </button>


                    <p>
                        بعضی مسیرها رو آدم فقط برای رسیدن به مقصد نمی‌ره...
                    </p>


                    <button
                        class="continueButton"
                        id="continueButton"
                    >
                        ادامه
                    </button>

                </div>

            </div>


            <!-- کشو -->

            <div
                class="drawerMessage"
                id="drawerMessage"
            >

                <div class="drawerMessageBox">

                    <p>
                        شاید اینجا چیزی پنهان شده باشد...
                    </p>

                    <button id="openDrawerHint">
                        بررسی کشو
                    </button>

                </div>

            </div>


            <!-- کلید -->

            <div
                class="keyMessage"
                id="keyMessage"
            >

                <div class="keyMessageBox">

                    <div class="bigKey">
                        🔑
                    </div>

                    <p>
                        یک کلید پیدا کردی.
                    </p>

                    <button id="takeKey">
                        برداشتن کلید
                    </button>

                </div>

            </div>


            <!-- در -->

            <div
                class="doorMessage"
                id="doorMessage"
            >

                <div class="doorMessageBox">

                    <p id="doorMessageText">
                        در قفل است.
                    </p>

                    <button id="useKey">
                        استفاده از کلید
                    </button>

                </div>

            </div>

        </div>
    `;


    setupRoomInteractions();

}


// =====================================================
// تعاملات اتاق
// =====================================================

function setupRoomInteractions() {

    const paper =
        document.getElementById("paper");

    const storyOverlay =
        document.getElementById("storyOverlay");

    const closeStory =
        document.getElementById("closeStory");

    const continueButton =
        document.getElementById("continueButton");

    const lamp =
        document.getElementById("lamp");

    const wallSymbol =
        document.getElementById("wallSymbol");

    const drawer =
        document.getElementById("drawer");

    const drawerMessage =
        document.getElementById("drawerMessage");

    const openDrawerHint =
        document.getElementById("openDrawerHint");

    const keyMessage =
        document.getElementById("keyMessage");

    const takeKey =
        document.getElementById("takeKey");

    const door =
        document.getElementById("door");

    const doorMessage =
        document.getElementById("doorMessage");

    const useKey =
        document.getElementById("useKey");


    let hasKey = false;


    // کاغذ

    paper.addEventListener("click", function () {

        storyOverlay.classList.add("show");

    });


    // بستن

    closeStory.addEventListener("click", function () {

        storyOverlay.classList.remove("show");

    });


    // ادامه

    continueButton.addEventListener("click", function () {

        storyOverlay.classList.remove("show");

        lamp.classList.add("lampOn");

        showRoomClue();


        setTimeout(function () {

            wallSymbol.classList.add("visible");

        }, 700);

    });


    // نماد دیوار

    wallSymbol.addEventListener("click", function () {

        drawerMessage.classList.add("show");

    });


    // کشو

    openDrawerHint.addEventListener("click", function () {

        drawerMessage.classList.remove("show");

        drawer.classList.add("open");


        setTimeout(function () {

            keyMessage.classList.add("show");

        }, 500);

    });


    // کلید

    takeKey.addEventListener("click", function () {

        hasKey = true;

        keyMessage.classList.remove("show");

        showKeyTakenMessage();

    });


    // در

    door.addEventListener("click", function () {

        doorMessage.classList.add("show");


        if (hasKey) {

            document.getElementById(
                "doorMessageText"
            ).textContent =
                "کلید رو داری. می‌تونی در رو باز کنی.";

            useKey.style.display = "block";

        } else {

            document.getElementById(
                "doorMessageText"
            ).textContent =
                "در قفل است. شاید کلیدش جایی نزدیک باشد.";

            useKey.style.display = "none";

        }

    });


    // استفاده از کلید

    useKey.addEventListener("click", function () {

        doorMessage.classList.remove("show");

        openDoor();

    });

}


// =====================================================
// سرنخ اتاق
// =====================================================

function showRoomClue() {

    const clue =
        document.createElement("div");

    clue.className = "clue";

    clue.innerHTML = `

        <div class="clueText">

            چیزی تغییر کرده...
            <br>
            نگاهی به دیوار بنداز.

        </div>

    `;

    gameScreen
        .querySelector(".room")
        .appendChild(clue);


    setTimeout(function () {

        clue.classList.add("show");

    }, 100);

}


// =====================================================
// پیام کلید
// =====================================================

function showKeyTakenMessage() {

    const message =
        document.createElement("div");

    message.className = "keyTaken";

    message.innerHTML = `

        <div>

            کلید رو برداشتی.
            <br>
            شاید وقتشه در رو امتحان کنی.

        </div>

    `;


    gameScreen
        .querySelector(".room")
        .appendChild(message);


    setTimeout(function () {

        message.classList.add("show");

    }, 50);


    setTimeout(function () {

        message.classList.remove("show");

    }, 3000);


    setTimeout(function () {

        message.remove();

    }, 3600);

}


// =====================================================
// در
// =====================================================

function openDoor() {

    const door =
        document.getElementById("door");

    door.classList.add("doorOpen");


    setTimeout(function () {

        createNightScene();

    }, 950);

}


// =====================================================
// مسیر شبانه
// =====================================================

let pathPosition = 0;

let nightSceneElement = null;

let touchStartY = 0;

let firstLampTriggered = false;
let secondLampTriggered = false;
let thirdLampTriggered = false;

let nightPaused = false;

let finishTriggered = false;


// =====================================================
// ساخت مسیر
// =====================================================

function createNightScene() {

    pathPosition = 0;

    firstLampTriggered = false;
    secondLampTriggered = false;
    thirdLampTriggered = false;

    nightPaused = false;

    finishTriggered = false;


    if (touchHint) {
        touchHint.style.display = "flex";
    }


    gameScreen.innerHTML = `

        <div
            class="nightScene"
            id="nightScene"
        >


            <div class="stars"></div>

            <div class="moon"></div>

            <div class="mountain mountain1"></div>

            <div class="mountain mountain2"></div>


            <div
                class="nightWorld"
                id="nightWorld"
            >

                <div class="path"></div>


                <div
                    class="lampPost lampPost1"
                    id="firstLamp"
                ></div>


                <div
                    class="lampPost lampPost2"
                    id="secondLamp"
                ></div>


                <div
                    class="lampPost lampPost3"
                    id="thirdLamp"
                ></div>

            </div>


            <div
                class="nightText"
                id="nightText"
            >

                <h2>
                    مسیر ادامه دارد...
                </h2>

                <p>
                    با کشیدن انگشت به بالا جلو برو.
                </p>

            </div>


            <div
                class="nightStory"
                id="nightStory"
            >

                <div class="nightStoryBox">

                    <p id="nightStoryText"></p>

                    <button id="nightContinue">
                        ادامه
                    </button>

                </div>

            </div>

        </div>
    `;


    nightSceneElement =
        document.getElementById("nightWorld");


    setupNightMovement();

}


// =====================================================
// کنترل لمس
// =====================================================

function setupNightMovement() {

    const nightScene =
        document.getElementById("nightScene");


    nightScene.addEventListener(
        "touchstart",
        function (event) {

            if (nightPaused) {
                return;
            }


            touchStartY =
                event.changedTouches[0].screenY;

        },
        {
            passive: true
        }
    );


    nightScene.addEventListener(
        "touchend",
        function (event) {

            if (nightPaused) {
                return;
            }


            const touchEndY =
                event.changedTouches[0].screenY;


            const distance =
                touchStartY - touchEndY;


            const minimumSwipe = 40;


            if (distance > minimumSwipe) {

                moveForward();

            }


            if (distance < -minimumSwipe) {

                moveBackward();

            }

        },
        {
            passive: true
        }
    );


    window.addEventListener(
        "keydown",
        handleKeyboard
    );


    const nightContinue =
        document.getElementById("nightContinue");


    nightContinue.addEventListener(
        "click",
        closeNightStory
    );

}


// =====================================================
// کیبورد
// =====================================================

function handleKeyboard(event) {

    if (nightPaused) {
        return;
    }


    if (
        event.key === "ArrowUp" ||
        event.key.toLowerCase() === "w"
    ) {

        moveForward();

    }


    if (
        event.key === "ArrowDown" ||
        event.key.toLowerCase() === "s"
    ) {

        moveBackward();

    }

}


// =====================================================
// جلو
// =====================================================

function moveForward() {

    if (nightPaused || finishTriggered) {
        return;
    }


    pathPosition += 70;


    if (pathPosition > 700) {
        pathPosition = 700;
    }


    updateNightWorld();

    checkNightEvents();

}


// =====================================================
// عقب
// =====================================================

function moveBackward() {

    if (nightPaused || finishTriggered) {
        return;
    }


    pathPosition -= 70;


    if (pathPosition < 0) {
        pathPosition = 0;
    }


    updateNightWorld();

}


// =====================================================
// حرکت دنیا
// =====================================================

function updateNightWorld() {

    if (!nightSceneElement) {
        return;
    }


    nightSceneElement.style.transform =
        `translateY(${pathPosition}px)`;

}


// =====================================================
// بررسی اتفاقات
// =====================================================

function checkNightEvents() {

    // چراغ اول

    if (
        pathPosition >= 140 &&
        !firstLampTriggered
    ) {

        firstLampTriggered = true;


        triggerLamp(
            "firstLamp",
            "بعضی چیزها وقتی از کنارت می‌رن، تازه می‌فهمی چقدر برات مهم بودن."
        );


        return;

    }


    // چراغ دوم

    if (
        pathPosition >= 320 &&
        !secondLampTriggered
    ) {

        secondLampTriggered = true;


        triggerLamp(
            "secondLamp",
            "بعضی حرف‌ها هیچ‌وقت گفته نمی‌شن؛ شاید چون زمانِ گفتنشون از دست می‌ره."
        );


        return;

    }


    // چراغ سوم

    if (
        pathPosition >= 520 &&
        !thirdLampTriggered
    ) {

        thirdLampTriggered = true;


        triggerLamp(
            "thirdLamp",
            "بعضی پایان‌ها، شاید واقعاً پایان نباشند."
        );


        return;

    }


    // پایان مسیر

    if (
        pathPosition >= 650 &&
        !finishTriggered
    ) {

        finishTriggered = true;

        setTimeout(function () {

            createBranchScene();

        }, 400);

    }

}


// =====================================================
// فعال کردن چراغ
// =====================================================

function triggerLamp(
    lampId,
    text
) {

    nightPaused = true;


    const lamp =
        document.getElementById(lampId);


    if (lamp) {
        lamp.classList.add("lampReached");
    }


    setTimeout(function () {

        showNightStory(text);

    }, 650);

}


// =====================================================
// نمایش متن چراغ
// =====================================================

function showNightStory(text) {

    const nightStory =
        document.getElementById("nightStory");

    const nightStoryText =
        document.getElementById("nightStoryText");

    const nightText =
        document.getElementById("nightText");


    nightText.classList.add("hide");


    nightStoryText.textContent =
        text;


    nightStory.classList.add("show");

}


// =====================================================
// ادامه مسیر
// =====================================================

function closeNightStory() {

    const nightStory =
        document.getElementById("nightStory");

    const nightText =
        document.getElementById("nightText");


    nightStory.classList.remove("show");

    nightText.classList.remove("hide");


    setTimeout(function () {

        nightPaused = false;

    }, 450);

}


// =====================================================
// دوراهی
// =====================================================

function createBranchScene() {

    if (touchHint) {
        touchHint.style.display = "none";
    }


    gameScreen.innerHTML = `

        <div class="branchScene">

            <div class="branchStars"></div>


            <div class="branchTitle">

                <h2>
                    دوراهی
                </h2>

                <p>
                    بعضی راه‌ها کوتاه‌ترند...
                    <br>
                    بعضی راه‌ها ارزش رفتن دارند.
                </p>

            </div>


            <div class="branchRoad left"></div>

            <div class="branchRoad right"></div>


            <button
                class="branchChoice left"
                id="leftPath"
            >
                راه کوتاه
            </button>


            <button
                class="branchChoice right"
                id="rightPath"
            >
                راهی که ارزش رفتن دارد
            </button>

        </div>
    `;


    document
        .getElementById("leftPath")
        .addEventListener(
            "click",
            function () {

                createEndPath(
                    "گاهی کوتاه‌ترین راه، ساده‌ترین راه نیست."
                );

            }
        );


    document
        .getElementById("rightPath")
        .addEventListener(
            "click",
            function () {

                createEndPath(
                    "بعضی مسیرها رو فقط برای رسیدن نمی‌ریم."
                );

            }
        );

}


// =====================================================
// مسیر پایانی
// =====================================================

function createEndPath(pathMessage) {

    gameScreen.innerHTML = `

        <div class="endScene">

            <div class="endStars"></div>

            <div class="endMoon"></div>

            <div class="endGround"></div>

            <div class="bench"></div>


            <div class="endNote">

                <p>
                    ${pathMessage}
                </p>

            </div>

        </div>
    `;


    setTimeout(function () {

        showFinalMessage();

    }, 4800);

}


// =====================================================
// پایان اصلی
// =====================================================

function showFinalMessage() {

    const finalScreen =
        document.createElement("div");


    finalScreen.className =
        "finalScreen";


    finalScreen.innerHTML = `

        <div class="finalText">

            من از خیلی از اون روزهایی که باهات حرف می‌زدم،
            واقعاً لذت بردم.

            <br><br>

            امیدوارم یک روز دوباره بتونم باهات حرف بزنم.

            <br><br>

            و اگه توی این مدت کاری کردم که ناراحتت کردم،
            امیدوارم منو ببخشی.

            <br><br>

            بهترین‌ها رو برات می‌خوام.

        </div>

    `;


    gameScreen.appendChild(
        finalScreen
    );

}