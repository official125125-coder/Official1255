/* =========================
   QKW996 LINKS
========================= */

const whatsappLink =
    "https://wa.link/w41hrb";

const telegramSupportLink =
    "https://t.me/Qkw_996";

const telegramChannelLink =
    "https://t.me/QKWIN996";


/* =========================
   ELEMENTS
========================= */

const whatsappButton =
    document.getElementById("whatsappButton");

const telegramChannelButton =
    document.getElementById("telegramChannelButton");

const modal =
    document.getElementById("contactModal");

const modalTitle =
    document.getElementById("modalTitle");

const modalText =
    document.getElementById("modalText");

const modalWhatsapp =
    document.getElementById("modalWhatsapp");

const modalTelegram =
    document.getElementById("modalTelegram");

const closeModal =
    document.getElementById("closeModal");

const year =
    document.getElementById("year");


/* =========================
   YEAR
========================= */

year.textContent =
    new Date().getFullYear();


/* =========================
   GROUP CHANNEL
========================= */

whatsappButton.addEventListener(
    "click",
    function () {

        openLink(whatsappLink);

    }
);


telegramChannelButton.addEventListener(
    "click",
    function () {

        openLink(telegramChannelLink);

    }
);


/* =========================
   GAME LIST
========================= */

const gameCards =
    document.querySelectorAll(".game-card");


gameCards.forEach(function (card) {

    card.addEventListener(
        "click",
        function () {

            const gameName =
                card.dataset.game;

            openGameContact(gameName);

        }
    );

});


/* =========================
   OPEN GAME POPUP
========================= */

function openGameContact(gameName) {

    modal.dataset.game =
        gameName;

    modalTitle.textContent =
        gameName + " Support";

    modalText.textContent =
        "Pilih WhatsApp atau Telegram untuk bertanya mengenai " +
        gameName +
        ".";

    modal.classList.add("active");

    document.body.style.overflow =
        "hidden";
}


/* =========================
   WHATSAPP SUPPORT
========================= */

modalWhatsapp.addEventListener(
    "click",
    function () {

        openLink(whatsappLink);

    }
);


/* =========================
   TELEGRAM SUPPORT
========================= */

modalTelegram.addEventListener(
    "click",
    function () {

        openLink(telegramSupportLink);

    }
);


/* =========================
   OPEN LINK
========================= */

function openLink(url) {

    window.open(
        url,
        "_blank",
        "noopener,noreferrer"
    );
}


/* =========================
   CLOSE POPUP
========================= */

function closeContactModal() {

    modal.classList.remove("active");

    document.body.style.overflow =
        "";

    delete modal.dataset.game;
}


closeModal.addEventListener(
    "click",
    function () {

        closeContactModal();

    }
);


/* CLICK OUTSIDE POPUP */

modal.addEventListener(
    "click",
    function (event) {

        if (event.target === modal) {

            closeContactModal();

        }

    }
);


/* ESC KEY */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            modal.classList.contains("active")
        ) {

            closeContactModal();

        }

    }
);


/* MULTI LANGUAGE — tambahan */
(() => {
 const rows = [["24/7 Customer Support", "24/7 Customer Support", "Khidmat Pelanggan 24/7", "Layanan Pelanggan 24/7", "全天候客户服务"], ["Online", "Online", "Dalam Talian", "Online", "在线"], ["PROMOSI ISTIMEWA", "SPECIAL PROMOTION", "PROMOSI ISTIMEWA", "PROMOSI SPESIAL", "特别优惠"], ["MEMBER PROMOTION", "MEMBER PROMOTION", "PROMOSI AHLI", "PROMOSI MEMBER", "会员优惠"], ["HOT", "HOT", "HOT", "HOT", "热门"], ["WELCOME BONUS", "WELCOME BONUS", "BONUS ALU-ALUAN", "BONUS SELAMAT DATANG", "欢迎奖金"], ["REKOMEN MEMBER", "MEMBER REFERRAL", "REKOMEN MEMBER", "REFERENSI MEMBER", "会员推荐"], ["1ST DEPOSIT HARIAN", "DAILY FIRST DEPOSIT", "DEPOSIT PERTAMA HARIAN", "DEPOSIT PERTAMA HARIAN", "每日首存"], ["WEEKLY REBATE", "WEEKLY REBATE", "REBATE MINGGUAN", "REBATE MINGGUAN", "每周回扣"], ["SETIAP ISNIN", "EVERY MONDAY", "SETIAP ISNIN", "SETIAP SENIN", "每周一"], ["Hubungi customer support untuk mendapatkan maklumat promosi.", "Contact customer support for promotion details.", "Hubungi khidmat pelanggan untuk maklumat promosi.", "Hubungi layanan pelanggan untuk informasi promosi.", "请联系客服了解优惠详情。"], ["Group Channel", "Group Channel", "Saluran Kumpulan", "Saluran Grup", "群组频道"], ["Pilih platform untuk bergabung", "Choose a platform to join", "Pilih platform untuk menyertai", "Pilih platform untuk bergabung", "请选择加入平台"], ["WhatsApp Group", "WhatsApp Group", "Kumpulan WhatsApp", "Grup WhatsApp", "WhatsApp 群组"], ["Telegram Channel", "Telegram Channel", "Saluran Telegram", "Saluran Telegram", "Telegram 频道"], ["Game List", "Game List", "Senarai Permainan", "Daftar Game", "游戏列表"], ["Pilih game yang ingin ditanyakan", "Choose a game to inquire about", "Pilih permainan untuk pertanyaan", "Pilih game yang ingin ditanyakan", "请选择要咨询的游戏"], ["Customer Support", "Customer Support", "Khidmat Pelanggan", "Layanan Pelanggan", "客户服务"], ["Professional • Secure • Support", "Professional • Secure • Support", "Profesional • Selamat • Sokongan", "Profesional • Aman • Dukungan", "专业 • 安全 • 支持"], ["Game Support", "Game Support", "Sokongan Permainan", "Dukungan Game", "游戏支持"], ["Pilih WhatsApp atau Telegram.", "Choose WhatsApp or Telegram.", "Pilih WhatsApp atau Telegram.", "Pilih WhatsApp atau Telegram.", "请选择 WhatsApp 或 Telegram。"], ["Hubungi melalui WhatsApp", "Contact via WhatsApp", "Hubungi melalui WhatsApp", "Hubungi melalui WhatsApp", "通过 WhatsApp 联系"], ["Hubungi melalui Telegram", "Contact via Telegram", "Hubungi melalui Telegram", "Hubungi melalui Telegram", "通过 Telegram 联系"]];
 const langs = ['en','ms','id','zh'];
 const select = document.getElementById('siteLanguage');
 const map = new Map(rows.map(row => [row[0],row]));
 const nodes = [];
 const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
 while (walker.nextNode()) {
   const node = walker.currentNode;
   if (node.parentElement.closest('script, style, select, #modalTitle, #modalText')) continue;
   const row = map.get(node.nodeValue.trim());
   if (row) nodes.push([node,row]);
 }
 let saved;
 try { saved = localStorage.getItem('qkw996-language'); } catch (_) {}
 const detected = (navigator.language || 'en').toLowerCase().split('-')[0];
 let current = langs.includes(saved) ? saved : langs.includes(detected) ? detected : 'en';
 const originalOpen = openGameContact;
 function updatePopup() {
   const game = modal.dataset.game;
   const i = langs.indexOf(current)+1;
   modalTitle.textContent = game ? ({en:game+' Support',ms:'Sokongan '+game,id:'Dukungan '+game,zh:game+' 支持'})[current] : map.get('Game Support')[i];
   modalText.textContent = game ? ({en:`Choose WhatsApp or Telegram to inquire about ${game}.`,ms:`Pilih WhatsApp atau Telegram untuk bertanya mengenai ${game}.`,id:`Pilih WhatsApp atau Telegram untuk bertanya tentang ${game}.`,zh:`请选择 WhatsApp 或 Telegram 咨询 ${game}。`})[current] : map.get('Pilih WhatsApp atau Telegram.')[i];
 }
 openGameContact = function(gameName) { originalOpen(gameName); updatePopup(); };
 function applyLanguage(lang) {
   current = langs.includes(lang) ? lang : 'en';
   const i = langs.indexOf(current)+1;
   document.documentElement.lang = current === 'zh' ? 'zh-Hans' : current;
   select.value = current;
   for (const [node,row] of nodes) node.nodeValue = row[i];
   document.getElementById('languageLabel').textContent = ({en:'🌐 Language',ms:'🌐 Bahasa',id:'🌐 Bahasa',zh:'🌐 语言'})[current];
   updatePopup();
 }
 select.addEventListener('change', () => {
   applyLanguage(select.value);
   try { localStorage.setItem('qkw996-language',current); } catch (_) {}
 });
 applyLanguage(current);
})();

/* CUSTOM LANGUAGE UI — uses existing translation engine */
(() => {
 const select=document.getElementById('siteLanguage'), bar=select.closest('.language-bar');
 const trigger=document.getElementById('languageTrigger'), panel=document.getElementById('languagePanel'), overlay=document.getElementById('languageOverlay'), close=document.getElementById('languageClose');
 const options=[...panel.querySelectorAll('.language-option')];
 function sync(){const lang=select.value;document.getElementById('languageCode').textContent=({en:'EN',ms:'MY',id:'ID',zh:'ZH'})[lang];document.getElementById('languageHeading').textContent=({en:'Select Language',ms:'Pilih Bahasa',id:'Pilih Bahasa',zh:'选择语言'})[lang];trigger.setAttribute('aria-label',document.getElementById('languageHeading').textContent);close.setAttribute('aria-label',({en:'Close',ms:'Tutup',id:'Tutup',zh:'关闭'})[lang]);options.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));}
 let previousOverflow=null;
 function hide(){if(panel.hidden)return;panel.hidden=overlay.hidden=true;trigger.setAttribute('aria-expanded','false');if(previousOverflow!==null){document.body.style.overflow=previousOverflow;previousOverflow=null;}trigger.focus();}
 function show(){panel.hidden=overlay.hidden=false;trigger.setAttribute('aria-expanded','true');if(matchMedia('(max-width:600px)').matches){previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';} (options.find(b=>b.dataset.lang===select.value)||options[0]).focus();}
 trigger.addEventListener('click',()=>panel.hidden?show():hide());close.addEventListener('click',hide);overlay.addEventListener('click',hide);
 options.forEach(b=>b.addEventListener('click',()=>{select.value=b.dataset.lang;select.dispatchEvent(new Event('change'));hide();}));select.addEventListener('change',sync);
 document.addEventListener('keydown',e=>{if(panel.hidden)return;if(e.key==='Escape'){e.preventDefault();hide();}if(e.key==='Tab'){const items=[close,...options];const i=items.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();items.at(-1).focus();}else if(!e.shiftKey&&i===items.length-1){e.preventDefault();items[0].focus();}}});
 sync();bar.classList.add('enhanced');
})();
