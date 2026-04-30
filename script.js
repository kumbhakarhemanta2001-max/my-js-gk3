 var qData = [
    { q: "‘পিটস ইন্ডিয়া অ্যাক্ট’ কত সালে পাশ হয়েছিল?", a: "১৭৮৪", opts: ["১৭৭৩", "১৭৮৪", "১৭৯৩", "১৮১৩"] },
    { q: "কোন গুপ্ত সম্রাট ‘বিক্রমাদিত্য’ উপাধি গ্রহণ করেছিলেন?", a: "দ্বিতীয় চন্দ্রগুপ্ত", opts: ["সমুদ্রগুপ্ত", "প্রথম কুমারগুপ্ত", "দ্বিতীয় চন্দ্রগুপ্ত", "স্কন্দগুপ্ত"] },
    { q: "‘তবকাত-ই-নাসিরি’ গ্রন্থের রচয়িতা কে?", a: "মিনহাজ-উস-সিরাজ", opts: ["মিনহাজ-উস-সিরাজ", "আবুল ফজল", "জিয়াউদ্দিন বারানি", "ইবন বতুতা"] },
    { q: "শিবাজীর প্রশাসনে ‘অমাত্য’ কোন বিভাগের প্রধান ছিলেন?", a: "অর্থ বিভাগ", opts: ["সামরিক বিভাগ", "বিচার বিভাগ", "পররাষ্ট্র বিভাগ", "অর্থ বিভাগ"] },
    { q: "‘স্বরাজ আমার জন্মগত অধিকার’ — উক্তিটি কার?", a: "বাল গঙ্গাধর তিলক", opts: ["লালা লাজপত রায়", "বিপিনচন্দ্র পাল", "বাল গঙ্গাধর তিলক", "গোপাল কৃষ্ণ গোখলে"] },
    { q: "ভারতের সংবিধানের কোন অনুচ্ছেদে রাষ্ট্রপতির অভিশংসনের কথা বলা হয়েছে?", a: "অনুচ্ছেদ ৬১", opts: ["অনুচ্ছেদ ৫২", "অনুচ্ছেদ ৬১", "অনুচ্ছেদ ৭২", "অনুচ্ছেদ ৭৬"] },
    { q: "লোকসভার প্রথম স্পিকার কে ছিলেন?", a: "জি.ভি. মাভলঙ্কর", opts: ["জি.ভি. মাভলঙ্কর", "হুকুম সিং", "নীলাম সঞ্জীব রেড্ডি", "বলরাম জাখড়"] },
    { q: "ভারতের কোন রাজ্যে ‘Silent Valley National Park’ অবস্থিত?", a: "কেরল", opts: ["কর্ণাটক", "তামিলনাড়ু", "কেরল", "অন্ধ্রপ্রদেশ"] },
    { q: "‘রেগুর মাটি’ প্রধানত কোন ফসল চাষের জন্য উপযোগী?", a: "তুলা", opts: ["গম", "চা", "পাট", "তুলা"] },
    { q: "কোন নদীকে ‘বিহারের শোক’ বলা হয়?", a: "কোশি", opts: ["গণ্ডক", "কোশি", "দামোদর", "সোন"] },
    { q: "ভারতের প্রথম জিওথার্মাল বিদ্যুৎ প্রকল্প কোথায় স্থাপিত হওয়ার পরিকল্পনা হয়েছে?", a: "পুগা ভ্যালি", opts: ["পুগা ভ্যালি", "নাথুলা", "শ্রীনগর", "মানালি"] },
    { q: "‘ডানকেল প্রস্তাব’ কোন সংস্থার সঙ্গে সম্পর্কিত?", a: "GATT", opts: ["IMF", "WTO", "GATT", "World Bank"] },
    { q: "‘ভারতীয় রিজার্ভ ব্যাঙ্ক’-এর জাতীয়করণ কবে হয়?", a: "১৯৪৯", opts: ["১৯৩৫", "১৯৪৯", "১৯৪৭", "১৯৫১"] },
    { q: "‘মুদ্রাস্ফীতি’ পরিমাপের জন্য ভারতে প্রধানত কোন সূচক ব্যবহৃত হয়?", a: "CPI", opts: ["IIP", "WPI", "CPI", "NDP"] },
    { q: "‘নাবার্ড’ (NABARD)-এর সদর দপ্তর কোথায়?", a: "মুম্বাই", opts: ["নয়াদিল্লি", "কলকাতা", "চেন্নাই", "মুম্বাই"] },
    { q: "মানবদেহের বৃহত্তম অন্তঃক্ষরা গ্রন্থি কোনটি?", a: "থাইরয়েড", opts: ["পিটুইটারি", "অ্যাড্রিনাল", "থাইরয়েড", "অগ্ন্যাশয়"] },
    { q: "‘রক্তচাপ’ মাপার যন্ত্রের নাম কী?", a: "স্ফিগমোম্যানোমিটার", opts: ["ব্যারোমিটার", "স্ফিগমোম্যানোমিটার", "ল্যাক্টোমিটার", "অ্যানিমোমিটার"] },
    { q: "DNA-এর পূর্ণরূপ কী?", a: "Deoxyribonucleic Acid", opts: ["Dinucleic Acid", "Ribonucleic Acid", "Deoxy Acid", "Deoxyribonucleic Acid"] },
    { q: "‘ব্ল্যাক হোল’ ধারণাটি প্রথম কে প্রদান করেন?", a: "জন মিশেল", opts: ["আইনস্টাইন", "স্টিফেন হকিং", "জন মিশেল", "চন্দ্রশেখর"] },
    { q: "আলোর গতি প্রথম কে নির্ণয় করেন?", a: "রোমার", opts: ["নিউটন", "আইনস্টাইন", "গ্যালিলিও", "রোমার"] },
    { q: "‘ক্লোরোফ্লুরোকার্বন’ কোন স্তরের ক্ষতি করে?", a: "ওজোন স্তর", opts: ["ট্রপোস্ফিয়ার", "মেসোস্ফিয়ার", "ওজোন স্তর", "আয়নোস্ফিয়ার"] },
    { q: "‘ম্যালাকাইট’ কোন ধাতুর আকরিক?", a: "তামা", opts: ["লোহা", "তামা", "দস্তা", "অ্যালুমিনিয়াম"] },
    { q: "ভারতের প্রথম মহিলা গভর্নর কে ছিলেন?", a: "সরোজিনী নাইডু", opts: ["সরোজিনী নাইডু", "ইন্দিরা গান্ধী", "বিজয়লক্ষ্মী পণ্ডিত", "সুচেতা কৃপালনী"] },
    { q: "‘ভারতরত্ন’ প্রথম কবে প্রদান করা হয়?", a: "১৯৫৪", opts: ["১৯৫০", "১৯৫২", "১৯৫৪", "১৯৫৬"] },
    { q: "‘মাউন্ট এভারেস্ট’ প্রথম জয় করেন কারা?", a: "তেনজিং নোরগে ও এডমুন্ড হিলারি", opts: ["রাইনহোল্ড মেসনার ও হ্যাবেলার", "তেনজিং নোরগে ও এডমুন্ড হিলারি", "বাছেন্দ্রী পাল ও প্রেমলতা", "জুনকো তাবেই ও আং রিটা"] },
    { q: "‘পৃথিবীর ছাদ’ নামে পরিচিত কোন মালভূমি?", a: "পামির মালভূমি", opts: ["তিব্বত মালভূমি", "ডেকান মালভূমি", "পামির মালভূমি", "আনাতোলিয়া"] },
    { q: "‘জাতিসংঘ’-এর বর্তমান সদর দপ্তর কোথায়?", a: "নিউ ইয়র্ক", opts: ["নিউ ইয়র্ক", "প্যারিস", "জেনেভা", "ভিয়েনা"] },
    { q: "ভারতের কোন রাজ্যে সর্বাধিক বনভূমি রয়েছে?", a: "মধ্যপ্রদেশ", opts: ["অরুণাচল প্রদেশ", "ছত্তিশগড়", "মধ্যপ্রদেশ", "ওড়িশা"] },
    { q: "‘চিপকো আন্দোলন’-এর নেতা কে ছিলেন?", a: "সুন্দরলাল বহুগুণা", opts: ["মেধা পাটকর", "সুন্দরলাল বহুগুণা", "বন্দনা শিবা", "অন্না হাজারে"] },
    { q: "ভারতের কোন রাজ্যে ‘হর্নবিল উৎসব’ পালিত হয়?", a: "নাগাল্যান্ড", opts: ["অসম", "মণিপুর", "মিজোরাম", "নাগাল্যান্ড"] },
    { q: "‘গীতাঞ্জলি’ কাব্যের জন্য রবীন্দ্রনাথ ঠাকুর কত সালে নোবেল পান?", a: "১৯১৩", opts: ["১৯০৫", "১৯১১", "১৯১৩", "১৯২১"] },
    { q: "‘পঞ্চতন্ত্র’-এর রচয়িতা কে?", a: "বিষ্ণুশর্মা", opts: ["কালিদাস", "বাণভট্ট", "পতঞ্জলি", "বিষ্ণুশর্মা"] },
    { q: "‘নাট্যশাস্ত্র’-এর রচয়িতা কে?", a: "ভরত মুনি", opts: ["পাণিনি", "ভরত মুনি", "কালিদাস", "চরক"] },
    { q: "কোন মৌলকে ‘ভবিষ্যতের জ্বালানি’ বলা হয়?", a: "হাইড্রোজেন", opts: ["হাইড্রোজেন", "অক্সিজেন", "হিলিয়াম", "নাইট্রোজেন"] },
    { q: "ভারতের প্রথম কৃত্রিম উপগ্রহের নাম কী?", a: "আর্যভট্ট", opts: ["ভাস্কর", "রোহিণী", "আর্যভট্ট", "ইনস্যাট"] },
    { q: "‘ISRO’-এর সদর দপ্তর কোথায়?", a: "বেঙ্গালুরু", opts: ["শ্রীহরিকোটা", "বেঙ্গালুরু", "হায়দ্রাবাদ", "চেন্নাই"] },
    { q: "‘বন্দে মাতরম্’ গানটি কোন উপন্যাস থেকে নেওয়া হয়েছে?", a: "আনন্দমঠ", opts: ["দেবী চৌধুরাণী", "রাজসিংহ", "কপালকুণ্ডলা", "আনন্দমঠ"] },
    { q: "‘গোদান’ উপন্যাসের লেখক কে?", a: "মুন্সি প্রেমচাঁদ", opts: ["রবীন্দ্রনাথ ঠাকুর", "শরৎচন্দ্র চট্টোপাধ্যায়", "মুন্সি প্রেমচাঁদ", "বিভূতিভূষণ বন্দ্যোপাধ্যায়"] },
    { q: "‘ফিফা’ (FIFA)-এর সদর দপ্তর কোথায়?", a: "জুরিখ", opts: ["লন্ডন", "প্যারিস", "জেনেভা", "জুরিখ"] },
    { q: "ভারতের প্রথম মহিলা IPS অফিসার কে ছিলেন?", a: "কিরণ বেদী", opts: ["অন্না রাজম মালহোত্রা", "কিরণ বেদী", "পদ্মাবতী বন্দ্যোপাধ্যায়", "ফাতিমা বিবি"] }
];

var curQ = 0, correctCount = 0, wrongCount = 0, qTimer, secLeft = 30;

function beginQuizNow() {
    document.getElementById("start-area").style.display = "none";
    document.getElementById("quiz-main-container").style.display = "block";
    displayNextQuestion();
}

function runTimer() {
    secLeft = 30;
    document.getElementById("timer-box").innerHTML = secLeft;
    clearInterval(qTimer);
    qTimer = setInterval(function() {
        secLeft--;
        document.getElementById("timer-box").innerHTML = secLeft;
        if(secLeft <= 0) { 
            clearInterval(qTimer); 
            wrongCount++; 
            revealCorrectAns(); 
        }
    }, 1000);
}

function displayNextQuestion() {
    if (curQ >= qData.length) { 
        showFinalSummary(); 
        return; 
    }
    
    // নেক্সট বাটন কন্টেইনার লুকিয়ে ফেলা
    document.getElementById("next-btn-container").style.display = "none";
    
    runTimer();
    var currentData = qData[curQ];
    document.getElementById("quiz-progress").innerHTML = "প্রশ্ন: " + (curQ + 1) + " / " + qData.length;
    document.getElementById("main-q-text").innerHTML = (curQ + 1) + ". " + currentData.q;
    
    var optContainer = document.getElementById("main-opt-container");
    optContainer.innerHTML = "";
    
    currentData.opts.forEach(function(val) {
        var b = document.createElement("button");
        b.className = "opt-btn"; 
        b.innerHTML = val;
        b.onclick = function() { validateUserChoice(b, val); };
        optContainer.appendChild(b);
    });
}

function validateUserChoice(btn, selected) {
    clearInterval(qTimer);
    var allButtons = document.querySelectorAll(".opt-btn");
    allButtons.forEach(function(item) { item.disabled = true; });

    if (selected === qData[curQ].a) {
        btn.classList.add("correct-ans");
        correctCount++;
        document.getElementById("score-val").innerHTML = correctCount;
    } else {
        btn.classList.add("wrong-ans");
        wrongCount++;
        allButtons.forEach(function(item) { 
            if(item.innerHTML === qData[curQ].a) item.classList.add("correct-ans"); 
        });
    }
    
    // উত্তর দেওয়ার পর নেক্সট বাটন দেখানো
    document.getElementById("next-btn-container").style.display = "block";
}

function revealCorrectAns() {
    var allButtons = document.querySelectorAll(".opt-btn");
    allButtons.forEach(function(item) {
        if(item.innerHTML === qData[curQ].a) item.classList.add("correct-ans");
        item.disabled = true;
    });
    document.getElementById("next-btn-container").style.display = "block";
}

function moveForward() {
    curQ++;
    displayNextQuestion();
}

function showFinalSummary() {
    document.getElementById("question-area").style.display = "none";
    document.getElementById("quiz-progress").style.display = "none";
    document.getElementById("timer-box").style.display = "none";
    
    var penalty = Math.floor(wrongCount / 3);
    var finalScore = correctCount - penalty;
    if(finalScore < 0) finalScore = 0;

    var resPanel = document.getElementById("result-area");
    resPanel.style.display = "block";
    
    var feedback = (finalScore >= 35) ? "Outstanding! You are a genius." : 
                   (finalScore >= 28) ? "Very Good! Keep it up." : 
                   (finalScore >= 20) ? "Good Performance." : "Good try, more practice needed.";

    resPanel.innerHTML = `
        <div class="final-card">
            <h2 style="color: inherit;">কুইজ সমাপ্ত!</h2>
            <hr style="opacity: 0.2;">
            <p>সঠিক উত্তর: <b>${correctCount}</b></p>
            <p>ভুল উত্তর: <b>${wrongCount}</b></p>
            <p>নেগেটিভ মার্কিং: <b>-${penalty}</b></p>
            <div class="final-score-box">
                আপনার চূড়ান্ত স্কোর: <span style="color: #e67e22; font-weight: bold;">${finalScore} / ${qData.length}</span>
            </div>
            <h3 class="feedback-text" style="color: inherit;">${feedback}</h3>
            <button onclick="location.reload()" class="retry-btn">আবার চেষ্টা করুন</button>
        </div>
    `;
}