/* USER DATA */
let users =
JSON.parse(
    localStorage.getItem("users")
) || [];

let currentUser =
JSON.parse(
    localStorage.getItem("currentUser")
) || null;

/* LOGO */
const logo = document.querySelector('.logo');
if (logo) {
    logo.addEventListener('click', () => {
        showNotif('✈ ExploreID', 'Selamat datang di ExploreID!');
    });
}

/* ELEMENT */
const loginBtn = document.querySelector(".login-btn");
const loginModal = document.getElementById("loginModal");
const modalContent = document.querySelector(".modal-content");

/*INIT BUTTON*/
function initLoginButton() {
    if (!loginBtn) return;

    if (currentUser) {
        setProfileButton();
    } else {
        loginBtn.innerText = "Login";
        loginBtn.onclick = showLogin;
    }
}

initLoginButton();

/*SHOW LOGIN*/
function showLogin(){

    const modal = document.getElementById("loginModal");
    const content = document.querySelector(".modal-content");

    if(!modal || !content){
        alert("Modal login tidak ditemukan di HTML");
        return;
    }

    modal.style.display = "flex";

    content.innerHTML = `
        <h2>Login</h2>
        <input id="loginUser" placeholder="Username">
        <input id="loginPass" type="password" placeholder="Password">
        <button onclick="login()">Login</button>
    `;
}

/* SHOW REGISTER */
function showRegister() {

    modalContent.innerHTML = `
        <h2>Register</h2>

        <input id="regName" placeholder="Nama">
        <input id="regUser" placeholder="Username">
        <input id="regPass" type="password" placeholder="Password">

        <button onclick="register()">Daftar</button>

        <p>
            Sudah punya akun?
            <span onclick="showLogin()" style="color:blue;cursor:pointer;">
                Login
            </span>
        </p>
    `;
}

/* REGISTER */
function register() {

    const nama = document.getElementById("regName").value;
    const username = document.getElementById("regUser").value;
    const password = document.getElementById("regPass").value;

    if (!nama || !username || !password) {
        alert("Isi semua data!");
        return;
    }

    const exist = users.find(u => u.username === username);

    if (exist) {
        alert("Username sudah dipakai!");
        return;
    }

    users.push({ nama, username, password });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Akun berhasil dibuat!");

    showLogin();
}

/*LOGIN*/
function login() {

    const username = document.getElementById("loginUser").value;
    const password = document.getElementById("loginPass").value;

    const user = users.find(
        u => u.username === username && u.password === password
    );

    if (!user) {
        alert("Login gagal!");
        return;
    }

    currentUser = user;

    localStorage.setItem("currentUser", JSON.stringify(user));

    setProfileButton();

    loginModal.style.display = "none";

    alert("Login berhasil " + user.nama);
}

/* PROFILE BUTTON */
function setProfileButton() {

    if(!loginBtn) return;

    loginBtn.classList.add("profile-btn");

    loginBtn.innerHTML = `

        <a href="profile.html" class="profile-link">

            <div class="profile-mini">

                <img 
                src="${
                    currentUser.foto
                    ? currentUser.foto
                    : 'nazwa.jpeg'
                }"
                class="profile-mini-img">

                <span>
                    ${currentUser.nama}
                </span>

            </div>

        </a>

    `;

}

/* CLOSE MODAL */
window.onclick = function(e){

    if(e.target === loginModal){

        loginModal.style.display = "none";

    }

};

/*SLIDER*/
let index = 0;

const slides =
document.querySelectorAll(".slide");

const dotsContainer =
document.querySelector(".dots");

/* DOT */
slides.forEach((_, i) => {

    const dot =
    document.createElement("div");

    dot.classList.add("dot");

    dot.addEventListener(
        "click",
        () => goToSlide(i)
    );

    dotsContainer.appendChild(dot);

});

const dots =
document.querySelectorAll(".dot");

function updateSlider(){

    slides.forEach(
        s => s.classList.remove(
            "active"
        )
    );

    dots.forEach(
        d => d.classList.remove(
            "active"
        )
    );

    slides[index].classList.add(
        "active"
    );

    dots[index].classList.add(
        "active"
    );

}

function nextSlide(){

    index =
    (index + 1)
    % slides.length;

    updateSlider();

}

function prevSlide(){

    index =
    (index - 1 + slides.length)
    % slides.length;

    updateSlider();

}

function goToSlide(i){

    index = i;

    updateSlider();

}

/* AUTO SLIDE */
setInterval(nextSlide, 4000);

/* INIT */
updateSlider();

/*MENU*/
function toggleMenu(){

    const menu =
    document.getElementById(
        "menuDropdown"
    );

    if(
        menu.style.display === "block"
    ){

        menu.style.display = "none";

    } else {

        menu.style.display = "block";

    }

}

/* KLIK LUAR */
window.addEventListener(
    "click",
    function(e){

        if(
            !e.target.closest(
                ".menu-wrapper"
            )
        ){

            document.getElementById(
                "menuDropdown"
            ).style.display = "none";

        }

    }
);

function updateProfileButton(){

    if(!loginBtn) return;

    loginBtn.classList.add(
        'profile-btn'
    );

    loginBtn.innerHTML = `

        <a href="profile.html"
        class="profile-link">

            <div class="profile-mini">

                <img 
                src="${
                    currentUser.foto
                    ? currentUser.foto
                    : 'nazwa.jpeg'
                }"
                class="profile-mini-img">

                <span>
                    ${currentUser.nama}
                </span>

            </div>

        </a>

    `;
}

/* LOGOUT */
function logoutUser(){

    currentUser = null;

    loginBtn.innerHTML = "Login";

    loginBtn.classList.remove(
        "profile-btn"
    );

    loginBtn.onclick = function(){

        showLogin();

    };

    loginModal.style.display =
    "none";

    document.getElementById(
        'profilePage'
    ).style.display = 'none';

    showNotif(
        'Logout',
        'Anda telah keluar dari akun'
    );

}

/*SHOW DAFTAR MENU*/
function showDaftarFromMenu(){

    document.getElementById(
        "menuDropdown"
    ).style.display = "none";

    loginModal.style.display =
    "flex";

    showDaftar();

}

/* MENU PAGE */
function openMenuPage(type){

    const title =
    document.getElementById(
        'menuPageTitle'
    );

    const content =
    document.getElementById(
        'menuPageContent'
    );

    document.getElementById(
        'menuPage'
    ).style.display = 'flex';

    // TUTUP DROPDOWN
    document.getElementById(
        'menuDropdown'
    ).style.display = 'none';

    // ISI HALAMAN
    if(type === 'profil'){

        title.innerText =
        '👤 Profil Saya';

        content.innerHTML = `

            <div class="menu-info">

                <h3>${currentUser.nama}</h3>

                <p>
                    Username:
                    ${currentUser.username}
                </p>

                <p>
                    Member ExploreID Premium
                </p>

            </div>

        `;

    }

    else if(type === 'keamanan'){

        title.innerText =
        '🔒 Keamanan Akun';

        content.innerHTML = `

            <div class="menu-info">

                <p>
                    Password akun terlindungi.
                </p>

                <button class="menu-action-btn">
                    Ganti Password
                </button>

            </div>

        `;

    }

    else if(type === 'pembayaran'){

        title.innerText =
        '💳 Pembayaran';

        content.innerHTML = `

            <div class="menu-info">

                <p>Metode pembayaran tersedia:</p>

                <ul>
                    <li>💳 Transfer Bank</li>
                    <li>📱 E-Wallet</li>
                    <li>🏦 Virtual Account</li>
                </ul>

            </div>

        `;

    }

    else if(type === 'bahasa'){

    title.innerText =
    '🌐 Bahasa';

    content.innerHTML = `

        <div class="menu-info">

            <button
            class="menu-action-btn"
            onclick="setLanguage('id')">

                Indonesia

            </button>

            <button
            class="menu-action-btn"
            onclick="setLanguage('en')">

                English

            </button>

        </div>

    `;

}

    else if(type === 'tema'){

    title.innerText =
    '🎨 Tema';

    content.innerHTML = `

        <div class="menu-info">

            <button
            class="menu-action-btn"
            onclick="setTheme('light')">

                ☀ Light Mode

            </button>

            <button
            class="menu-action-btn"
            onclick="setTheme('dark')">

                🌙 Dark Mode

            </button>

        </div>

    `;

}

    else if(type === 'notifikasi'){

        title.innerText =
        '🔔 Notifikasi';

        content.innerHTML = `

            <div class="menu-info">

                <p>
                    Semua notifikasi aktif ✅
                </p>

            </div>

        `;

    }

    else if(type === 'lokasi'){

        title.innerText =
        '📍 Lokasi';

        content.innerHTML = `

            <div class="menu-info">

                <p>
                    Lokasi saat ini:
                    Indonesia
                </p>

            </div>

        `;

    }

    else if(type === 'bantuan'){

        title.innerText =
        '❓ Bantuan';

        content.innerHTML = `

            <div class="menu-info">

                <p>
                    Hubungi customer service
                    24 jam ExploreID.
                </p>

            </div>

        `;

    }

    else if(type === 'tentang'){

        title.innerText =
        'ℹ Tentang Aplikasi';

        content.innerHTML = `

            <div class="menu-info">

                <p>
                    ExploreID versi 1.0
                </p>

                <p>
                    Aplikasi travel modern
                    premium Indonesia.
                </p>

            </div>

        `;

    }

    else if(type === 'privasi'){

        title.innerText =
        '🛡 Kebijakan Privasi';

        content.innerHTML = `

            <div class="menu-info">

                <p>
                    Data pengguna aman
                    dan terenkripsi.
                </p>

            </div>

        `;

    }

}

function closeMenuPage(){

    document.getElementById(
        'menuPage'
    ).style.display = 'none';

}

/* BAHASA & TEMA */
let currentLanguage = "id";
let currentTheme = "light";

/* TRANSLATE */
function setLanguage(lang){

    currentLanguage = lang;

    // NAVBAR
    const navs =
    document.querySelectorAll(
        '.nav-menu a'
    );

    if(lang === "en"){

        navs[0].innerText = "Home";
        navs[1].innerText = "Destinations";
        navs[2].innerText = "Promo";
        navs[3].innerText = "About";
        navs[4].innerText = "Contact";

        // HERO
        document.querySelector(
            '.hero-text h1'
        ).innerText =
        'Find Your Dream Vacation';

        document.querySelector(
            '.hero-text p'
        ).innerText =
        'Explore the best destinations with affordable prices and unforgettable experiences.';

        document.querySelector(
            '.hero-btn'
        ).innerText =
        'Explore Now →';

        // SEARCH
        const labels =
        document.querySelectorAll(
            '.search-item label'
        );

        labels[0].innerText =
        'Destination';

        labels[1].innerText =
        'Departure Date';

        labels[2].innerText =
        'Return Date';

        labels[3].innerText =
        'People';

        document.querySelector(
            '.search-btn'
        ).innerText =
        '🔍 Search';

    }else{

        navs[0].innerText = "Beranda";
        navs[1].innerText = "Destinasi";
        navs[2].innerText = "Promo";
        navs[3].innerText = "Tentang Kami";
        navs[4].innerText = "Kontak";

        // HERO
        document.querySelector(
            '.hero-text h1'
        ).innerText =
        'Temukan Liburan Impianmu';

        document.querySelector(
            '.hero-text p'
        ).innerText =
        'Jelajahi destinasi terbaik di Indonesia dan dunia dengan harga terjangkau, pengalaman nyaman, dan perjalanan yang tak terlupakan.';

        document.querySelector(
            '.hero-btn'
        ).innerText =
        'Jelajahi Sekarang →';

        // SEARCH
        const labels =
        document.querySelectorAll(
            '.search-item label'
        );

        labels[0].innerText =
        'Tujuan';

        labels[1].innerText =
        'Tanggal Berangkat';

        labels[2].innerText =
        'Tanggal Pulang';

        labels[3].innerText =
        'Orang';

        document.querySelector(
            '.search-btn'
        ).innerText =
        '🔍 Cari';

    }

    showNotif(
        '🌐 Bahasa',
        lang === "en"
        ? 'Language changed to English'
        : 'Bahasa berhasil diubah'
    );

}

/* THEME */
function setTheme(mode){

    currentTheme = mode;

    if(mode === "dark"){

        document.body.classList.add(
            'dark-mode'
        );

        showNotif(
            '🌙 Dark Mode',
            'Tema gelap berhasil diaktifkan'
        );

    }else{

        document.body.classList.remove(
            'dark-mode'
        );

        showNotif(
            '☀ Light Mode',
            'Tema terang berhasil diaktifkan'
        );

    }

}
/* SIMPAN DATA TIKET */
let tickets = [];

/* SAAT USER PESAN TIKET */
function tambahTiket(film, jam, kursi){

    tickets.push({
        film,
        jam,
        kursi
    });

    localStorage.setItem(
        "tickets",
        JSON.stringify(tickets)
    );

}

/* LOAD DATA */
window.onload = function(){

    const savedTickets =
    localStorage.getItem("tickets");

    if(savedTickets){

        tickets = JSON.parse(savedTickets);

    }

}

/* TAMPILKAN TIKET */
function showTickets(){

    const ticketContainer =
    document.getElementById("ticketContainer");

    const ticketList =
    document.getElementById("ticketList");

    ticketContainer.style.display = "block";

    if(tickets.length === 0){

        ticketList.innerHTML =
        "Belum ada tiket dipesan";

        return;

    }

    let html = "";

    tickets.forEach((ticket,index)=>{

        html += `

        <div class="ticket-card">

            <h4>${ticket.film}</h4>

            <p>Jam : ${ticket.jam}</p>

            <p>Kursi : ${ticket.kursi}</p>

        </div>

        `;

    });

    ticketList.innerHTML = html;

}

/* EDIT PROFILE */
function editProfile(){

    const namaBaru =
    prompt("Masukkan nama baru");

    if(namaBaru){

        document.getElementById(
            "profileName"
        ).innerText = namaBaru;

    }

}

/* LOGOUT */
function logout(){

    alert("Logout berhasil");

}


function openDestination(type){

const data = {

    bali:{
        title:"Bali",
        subtitle:"Pulau Dewata dengan pantai eksotis premium",
        image:"https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?q=80&w=1600",
        desc:"Bali menghadirkan pengalaman liburan mewah dengan pantai indah, sunset romantis, beach club modern, budaya unik, dan resort premium kelas dunia.",
        location:"Bali, Indonesia",
        rating:"4.9 / 5.0",
        price:"Mulai Rp 2.500.000",
        weather:"27°C Cerah",
        gallery1:"https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=1200",
        gallery2:"https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200",
        gallery3:"https://images.unsplash.com/photo-1540202404-a2f29016b523?q=80&w=1200"
    },

    lombok:{
        title:"Lombok",
        subtitle:"Surga tropis dengan view alam terbaik",
        image:"https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?q=80&w=1600",
        desc:"Lombok terkenal dengan pantai jernih, Bukit Merese, Gili Trawangan, dan suasana tenang untuk healing premium.",
        location:"Lombok, Indonesia",
        rating:"4.8 / 5.0",
        price:"Mulai Rp 2.200.000",
        weather:"26°C Berawan",
        gallery1:"https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200",
        gallery2:"https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200",
        gallery3:"https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200"
    },

    jogja:{
        title:"Yogyakarta",
        subtitle:"Kota budaya dengan wisata ikonik",
        image:"https://images.unsplash.com/photo-1555400038-63f5ba517a47?q=80&w=1600",
        desc:"Yogyakarta menawarkan Malioboro, Candi Borobudur, kuliner khas, dan suasana tradisional yang hangat.",
        location:"Yogyakarta, Indonesia",
        rating:"4.8 / 5.0",
        price:"Mulai Rp 1.800.000",
        weather:"25°C Cerah",
        gallery1:"https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200",
        gallery2:"https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1200",
        gallery3:"https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=1200"
    },

    jepang:{
        title:"Jepang",
        subtitle:"Negeri sakura modern dan aesthetic",
        image:"https://images.unsplash.com/photo-1492571350019-22de08371fd3?q=80&w=1600",
        desc:"Jepang menghadirkan pengalaman wisata modern dengan Tokyo, Kyoto, Gunung Fuji, dan budaya anime yang mendunia.",
        location:"Tokyo, Jepang",
        rating:"5.0 / 5.0",
        price:"Mulai Rp 8.500.000",
        weather:"18°C Dingin",
        gallery1:"https://images.unsplash.com/photo-1492571350019-22de08371fd3?q=80&w=1600",
        gallery2:"https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=1200",
        gallery3:"https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200"
    }

};

document.getElementById("destinationDetail").style.display="flex";

document.getElementById("detailTitle").innerHTML=data[type].title;
document.getElementById("detailSubtitle").innerHTML=data[type].subtitle;
document.getElementById("detailDesc").innerHTML=data[type].desc;

document.getElementById("detailImage").src=data[type].image;

document.getElementById("detailLocation").innerHTML=data[type].location;
document.getElementById("detailRating").innerHTML=data[type].rating;
document.getElementById("detailPrice").innerHTML=data[type].price;
document.getElementById("detailWeather").innerHTML=data[type].weather;

document.getElementById("gallery1").src=data[type].gallery1;
document.getElementById("gallery2").src=data[type].gallery2;
document.getElementById("gallery3").src=data[type].gallery3;

}

function closeDestination(){
document.getElementById("destinationDetail").style.display="none";
}

function bookDestination(){

    /* TUTUP MODAL DESTINASI */
    document.getElementById("destinationDetail")
    .style.display = "none";

    /* SCROLL KE SEARCH */
    document.querySelector(".search-box")
    .scrollIntoView({
        behavior:"smooth"
    });

    /* AUTO ISI DESTINASI */
    document.getElementById("destination")
    .value =
    document.getElementById("detailTitle")
    .innerHTML;

    /* EFEK GLOW */
    const searchBox =
    document.querySelector(".search-box");

    searchBox.style.transition = ".4s";

    searchBox.style.boxShadow =
    "0 0 0 5px rgba(255,255,255,.5), 0 20px 60px rgba(118,75,162,.35)";

    setTimeout(()=>{

        searchBox.style.boxShadow =
        "0 20px 50px rgba(0,0,0,0.25)";

    },1500);

}

/*OPEN BOOKING*/
function bookDestination(){

    const title =
    document.getElementById("detailTitle")
    .innerHTML;

    document.getElementById("bookingPopup")
    .style.display = "flex";

    document.getElementById("popupDestination")
    .value = title;

    /* AUTO PRICE */
    if(title === "Bali"){

        document.getElementById("popupPrice")
        .innerHTML =
        "Rp 2.500.000";

    }

    else if(title === "Lombok"){

        document.getElementById("popupPrice")
        .innerHTML =
        "Rp 2.200.000";

    }

    else if(title === "Yogyakarta"){

        document.getElementById("popupPrice")
        .innerHTML =
        "Rp 1.800.000";

    }

    else if(title === "Jepang"){

        document.getElementById("popupPrice")
        .innerHTML =
        "Rp 8.500.000";

    }

}

/*CLOSE POPUP*/
function closeBookingPopup(){

    document.getElementById("bookingPopup")
    .style.display = "none";

}

function pesanDestinasi(){

    closeDestination();

    const notif =
    document.getElementById("successNotif");

    const text =
    document.getElementById("notifText");

    text.innerHTML =
    "Tiket perjalanan berhasil dipesan ✈️";

    notif.style.display = "flex";

    setTimeout(()=>{

        notif.style.display = "none";

    },2500);

}

function openPromo(){

    document.getElementById(
    "promoPopup"
    ).style.display = "flex";
}

function closePromo(){

    document.getElementById(
    "promoPopup"
    ).style.display = "none";
}

function claimPromo(promo){

    closePromo();

    const notif =
    document.getElementById("successNotif");

    const text =
    document.getElementById("notifText");

    /* RESET DULU */
    text.innerHTML = "";

    /* ISI BARU */
    text.innerHTML =
    "🎁 Promo " + promo + " berhasil diklaim";

    notif.style.display = "flex";

    setTimeout(()=>{

        notif.style.display = "none";

    },2500);

}



function toggleChatbot(){

    const box = document.getElementById('chatbotBox');

    if(box.style.display === 'flex'){
        box.style.display = 'none';
    }
    else{
        box.style.display = 'flex';
    }

}

function handleChat(event){

    if(event.key === 'Enter'){
        sendMessage();
    }

}

function sendQuick(text){

    document.getElementById('chatInput').value = text;

    sendMessage();

}

function sendMessage(){

    const input = document.getElementById('chatInput');
    const chatBody = document.getElementById('chatBody');

    const text = input.value.trim();

    if(text === '') return;

    // USER MESSAGE
    const userMsg = document.createElement('div');

    userMsg.className = 'user-message';

    userMsg.innerHTML = text;

    chatBody.appendChild(userMsg);

    input.value = '';

    // BOT REPLY
    setTimeout(()=>{

        const botMsg = document.createElement('div');

        botMsg.className = 'bot-message';

        // PROMO
        if(text.toLowerCase().includes('promo')){

            botMsg.innerHTML = `
            🎁 Promo Spesial Hari Ini!<br><br>

            • Diskon 50% ke Bali<br>
            • Cashback Hotel Lombok<br>
            • Promo Jepang Hemat
            `;

        }

        // DESTINASI
        else if(text.toLowerCase().includes('destinasi')){

            botMsg.innerHTML = `
            🌍 Destinasi populer untuk kamu hari ini:
            `;

            chatBody.appendChild(botMsg);

            const card = document.createElement('div');

            card.className = 'chat-card';

            card.innerHTML = `
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200">

            <h4>Bali Island</h4>

            <p>Pantai eksotis premium dan resort terbaik.</p>

            <button onclick="showNotif('Berhasil membuka destinasi Bali ✨')">
                Lihat Destinasi
            </button>
            `;

            chatBody.appendChild(card);

            chatBody.scrollTop = chatBody.scrollHeight;

            return;

        }

        // TIKET
        else if(text.toLowerCase().includes('tiket')){

            botMsg.innerHTML = `
            🎫 Tiket berhasil diproses.<br><br>
            Silakan lanjutkan pemesanan perjalanan premium kamu.
            `;

            showNotif('Tiket berhasil dipesan ✈');

        }

        // HOTEL
        else if(text.toLowerCase().includes('hotel')){

            botMsg.innerHTML = `
            🏨 Hotel premium rekomendasi:<br><br>

            • Ayana Resort Bali<br>
            • Pullman Lombok<br>
            • Tokyo Luxury Hotel
            `;

        }

        else{

            botMsg.innerHTML = `
            ✨ Travel Assistant siap membantu perjalanan kamu.
            `;

        }

        chatBody.appendChild(botMsg);

        chatBody.scrollTop = chatBody.scrollHeight;

    },700);

    chatBody.scrollTop = chatBody.scrollHeight;

}

function toggleChatbot(){

    const box = document.getElementById('chatbotBox');
    const chatBody = document.getElementById('chatBody');

    // TUTUP
    if(box.style.display === 'flex'){

        box.style.display = 'none';

        // RESET CHAT
        chatBody.innerHTML = `

        <div class="bot-message">
            Halo 👋 Selamat datang di TravelGo Premium.<br><br>

            Mau liburan ke mana hari ini?
        </div>

        <div class="quick-menu">

            <button onclick="sendQuick('Promo terbaru')">
                🎁 Promo
            </button>

            <button onclick="sendQuick('Destinasi populer')">
                🌍 Destinasi
            </button>

            <button onclick="sendQuick('Pesan tiket')">
                🎫 Tiket
            </button>

            <button onclick="sendQuick('Hotel terbaik')">
                🏨 Hotel
            </button>
        </div>
        `;
    }
    // BUKA
    else{

        box.style.display = 'flex';
    }
}


/*NOTIF SYSTEM*/
function showNotif(type, title, message){

    const notif = document.createElement('div');

    notif.classList.add('notif');

    notif.classList.add(type); 
    // type: success | error | info

    notif.innerHTML = `
        <div class="notif-title">${title}</div>
        <div class="notif-message">${message}</div>
    `;

    document.body.appendChild(notif);

    // muncul
    setTimeout(() => {
        notif.classList.add('show');
    }, 100);

    // hilang
    setTimeout(() => {

        notif.classList.remove('show');

        setTimeout(() => {
            notif.remove();
        }, 400);

    }, 2500);

}