const nameInput = document.getElementById("name");
const occasionInput = document.getElementById("occasion");
const styleInput = document.getElementById("style");
const lengthInput = document.getElementById("length");
const addressInput = document.getElementById("address");

const generateButton = document.getElementById("generate");
const moreButton = document.getElementById("more");
const result = document.getElementById("result");
const toastList = document.getElementById("toastList");
const copyButton = document.getElementById("copy");
const customToast = document.getElementById("customToast");
const saveCustomButton = document.getElementById("saveCustom");
const favoritesList = document.getElementById("favoritesList");

// Формы имён
const nameForms = {
    "Владимир": ["Владимир", "Владимира", "Владимиру", "Владимиром"],
    "Александр": ["Александр", "Александра", "Александру", "Александром"],
    "Дмитрий": ["Дмитрий", "Дмитрия", "Дмитрию", "Дмитрием"],
    "Сергей": ["Сергей", "Сергея", "Сергею", "Сергеем"],
    "Андрей": ["Андрей", "Андрея", "Андрею", "Андреем"],
    "Максим": ["Максим", "Максима", "Максиму", "Максимом"],
    "Иван": ["Иван", "Ивана", "Ивану", "Иваном"],
    "Артём": ["Артём", "Артёма", "Артёму", "Артёмом"],
    "Артем": ["Артем", "Артема", "Артему", "Артемом"],
    "Михаил": ["Михаил", "Михаила", "Михаилу", "Михаилом"],
    "Денис": ["Денис", "Дениса", "Денису", "Денисом"],
    "Егор": ["Егор", "Егора", "Егору", "Егором"],
    "Никита": ["Никита", "Никиты", "Никите", "Никитой"],
    "Илья": ["Илья", "Ильи", "Илье", "Ильёй"],
    "Кирилл": ["Кирилл", "Кирилла", "Кириллу", "Кириллом"],
    "Павел": ["Павел", "Павла", "Павлу", "Павлом"],
    "Роман": ["Роман", "Романа", "Роману", "Романом"],
    "Алексей": ["Алексей", "Алексея", "Алексею", "Алексеем"],
    "Анна": ["Анна", "Анны", "Анне", "Анной"],
    "Мария": ["Мария", "Марии", "Марии", "Марией"],
    "Екатерина": ["Екатерина", "Екатерины", "Екатерине", "Екатериной"],
    "Дарья": ["Дарья", "Дарьи", "Дарье", "Дарьей"],
    "Анастасия": ["Анастасия", "Анастасии", "Анастасии", "Анастасией"],
    "София": ["София", "Софии", "Софии", "Софией"]
};

const femaleNames = [
    "Анна", "Мария", "Екатерина", "Дарья",
    "Анастасия", "София"
];

function getNameForms(name) {
    const formattedName =
        name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();

    return nameForms[formattedName] || [
        formattedName, formattedName, formattedName, formattedName
    ];
}

// Начало поздравления в зависимости от повода
const occasionStarts = {
    birthday: "в этот прекрасный день желаем",
    wedding: "в день вашей свадьбы желаем",
    newyear: "в наступающем году желаем",
    party: "сегодня от всей души желаем"
};

// Основные поздравления
const templates = {
    funny: [
        "чтобы удача ходила за тобой по пятам, а неприятности даже не знали твоего адреса!",
        "чтобы кошелёк никогда не пустел, холодильник всегда был полон, а выходные не заканчивались!",
        "чтобы каждый день приносил хорошие новости, а все проблемы решались сами собой!",
        "чтобы жизнь была яркой, весёлой и щедрой на приятные сюрпризы!",
        "чтобы поводов для смеха было больше, чем причин для беспокойства!"
    ],
    warm: [
        "чтобы в жизни всегда были любовь, душевное тепло и искренние улыбки!",
        "чтобы рядом находились дорогие сердцу люди, готовые поддержать и разделить радость!",
        "чтобы каждый день приносил уют, спокойствие и счастливые моменты!",
        "чтобы в доме всегда царили доброта, понимание и семейное счастье!",
        "чтобы сердце было наполнено радостью, а жизнь — прекрасными воспоминаниями!"
    ],
    serious: [
        "чтобы все поставленные цели достигались, а усилия приносили достойные результаты!",
        "чтобы хватало сил, мудрости и уверенности для осуществления самых важных планов!",
        "чтобы каждый новый этап открывал большие возможности и перспективы!","чтобы успех сопровождал все начинания, а решения всегда были правильными!",
        "чтобы впереди ждали благополучие, стабильность и новые достижения!"
    ],
    creative: [
        "чтобы жизнь напоминала увлекательное путешествие с неожиданными открытиями!",
        "чтобы каждый день становился новой интересной страницей большой истории!",
        "чтобы мечты превращались в планы, а планы — в удивительные достижения!",
        "чтобы впереди было множество ярких событий и незабываемых впечатлений!",
        "чтобы жизнь никогда не переставала удивлять приятными поворотами!"
    ],
    romantic: [
        "чтобы в сердце всегда жила любовь, а каждый день был наполнен нежностью!",
        "чтобы рядом был человек, с которым хочется делить и радость, и мечты!",
        "чтобы любовь становилась только крепче, а счастливых моментов было всё больше!",
        "чтобы в жизни всегда находилось место красивым поступкам и искренним чувствам!"
    ],
    ceremonial: [
        "чтобы впереди ждали великие свершения, достойные победы и заслуженное признание!",
        "чтобы каждый новый год приносил процветание, благополучие и уверенность в будущем!",
        "чтобы все начинания увенчивались успехом, а рядом были верные и надёжные люди!",
        "чтобы жизненный путь был наполнен уважением, счастьем и значительными достижениями!"
    ],
    original: [
        "чтобы жизнь преподносила приятные сюрпризы именно тогда, когда их совсем не ждёшь!",
        "чтобы каждый день находился повод сказать: вот это действительно хороший день!",
        "чтобы удачные совпадения стали привычкой, а хорошие события — традицией!",
        "чтобы впереди было столько интересного, что скуке просто не осталось бы места!"
    ]
};

// Дополнительные предложения для средних и длинных тостов
const additions = {
    funny: [
        "Пусть неприятности теряют дорогу, а удача всегда знает, где тебя найти.",
        "Желаем побольше поводов накрывать стол и встречаться с хорошими людьми.",
        "Пусть любые заботы решаются легко, а настроение остаётся на высоте.",
        "Пусть денег хватает на мечты, времени — на отдых, а сил — на приключения.",
        "И пусть каждый новый день оказывается лучше предыдущего!"
    ],
    warm: [
        "Пусть близкие всегда радуют своим присутствием и добрыми словами.",
        "Желаем побольше искренних встреч, тёплых разговоров и счастливых воспоминаний.",
        "Пусть любые трудности преодолеваются легко, а радость становится постоянным спутником.",
        "Пусть все мечты постепенно становятся реальностью.",
        "И пусть в жизни всегда будет место для любви, добра и счастья!"
    ],
    serious: [
        "Пусть каждый шаг приближает к важным целям и достойным результатам.",
        "Желаем уверенности в своих силах и мудрости в любых обстоятельствах.",
        "Пусть рядом всегда будут люди, которым можно доверять.",
        "Пусть новые возможности открывают дорогу к большим достижениям.",
        "Желаем крепкого здоровья, благополучия и душевного спокойствия!"
    ],
    creative: [
        "Пусть впереди открываются дороги, о которых раньше можно было только мечтать.",
        "Желаем встречать интересных людей и находить вдохновение в простых вещах.",
        "Пусть самые необычные идеи получают шанс стать реальностью.",
        "Пусть каждая новая глава жизни будет интереснее предыдущей.",
        "И пусть эта история будет наполнена счастьем и незабываемыми моментами!"
    ],
    romantic: [
        "Пусть каждый взгляд напоминает о самых дорогих чувствах.",
        "Желаем беречь друг друга и ценить каждое мгновение вместе.",
        "Пусть даже самые обычные дни становятся особенными благодаря любви.",
        "Пусть доверие, нежность и забота сопровождают вас долгие годы.",
        "И пусть впереди будет ещё множество счастливых историй!"
    ],
    ceremonial: [
        "Пусть все поставленные задачи решаются достойно и уверенно.","Желаем новых перспектив, значимых событий и заслуженных успехов.",
        "Пусть труд и старания всегда получают достойную оценку.",
        "Желаем благополучия, крепкого здоровья и надёжной поддержки.",
        "И пусть впереди ждёт ещё немало поводов для гордости!"
    ],
    original: [
        "Пусть хорошие события случаются чаще, чем ожидается.",
        "Желаем находить необычное в привычных вещах и радоваться каждому дню.",
        "Пусть самые интересные идеи превращаются в удивительные истории.",
        "Пусть жизнь регулярно подбрасывает приятные повороты и новые возможности.",
        "И пусть впереди будет ещё много поводов удивляться и улыбаться!"
    ]
};

// Обращение
function getGreeting(name, address) {
    const isFemale = femaleNames.includes(name);

    if (address === "dear") {
        return isFemale ? `Дорогая ${name}` : `Дорогой ${name}`;
    }

    if (address === "respected") {
        return isFemale ? `Уважаемая ${name}` : `Уважаемый ${name}`;
    }

    return name;
}

// Случайный выбор
function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

// Недавно показанные тосты
let recentToasts = [];

function generateToast() {
    const rawName = nameInput.value.trim();

    if (!rawName) {
        alert("Введи имя человека!");
        nameInput.focus();
        return;
    }

    const forms = getNameForms(rawName);
    const greeting = getGreeting(forms[0], addressInput.value);
    const occasion = occasionInput.value;
    const style = styleInput.value;
    const length = lengthInput.value;

    const selectedTemplates = shuffle(templates[style]);
    const selected = [];

    for (const template of selectedTemplates) {
        let text = `${greeting}, ${occasionStarts[occasion]} ${template}`;

        if (length === "medium") {
            text += " " + shuffle(additions[style]).slice(0, 2).join(" ");
        }

        if (length === "long") {
            text += " " + shuffle(additions[style]).slice(0, 4).join(" ");
        }

        if (!recentToasts.includes(text)) {
            selected.push(text);
        }

        if (selected.length === 3) break;
    }

    if (selected.length === 0) {
        recentToasts = [];
        generateToast();
        return;
    }

    recentToasts = [...recentToasts, ...selected].slice(-15);

    toastList.innerHTML = "";

    selected.forEach((text, index) => {
        const card = document.createElement("div");
        card.className = "toast-card";

        const paragraph = document.createElement("p");
        paragraph.textContent = `${index + 1}. ${text}`;

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const copy = document.createElement("button");
        copy.className = "secondary";
        copy.textContent = "📋   Копировать";
        copy.addEventListener("click", () => copyText(text));

        const favorite = document.createElement("button");
        favorite.className = "secondary";
        favorite.textContent = "⭐   В избранное";
        favorite.addEventListener("click", () => addFavorite(text));

        actions.append(copy, favorite);
        card.append(paragraph, actions);
        toastList.appendChild(card);
    });

    result.classList.remove("hidden");
    copyButton.textContent = "Скопировать все тосты";
    result.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

// Кнопки генерации
generateButton.addEventListener("click", generateToast);
moreButton.addEventListener("click", generateToast);

// Копирование текста
async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        alert("Скопировано!");
    } catch (error) {
        alert("Не удалось скопировать. Попробуй выделить текст вручную.");
    }
}

// Копирование всех вариантов
copyButton.addEventListener("click", async () => {
    const allText = Array.from(toastList.querySelectorAll(".toast-card p")).map(item => item.textContent)
        .join("\n\n");

    if (allText) {
        await copyText(allText);
    }
});

// Избранное
let favorites = [];

try {
    favorites = JSON.parse(localStorage.getItem("toastFavorites")) || [];
    if (!Array.isArray(favorites)) favorites = [];
} catch (error) {
    favorites = [];
}

function saveFavorites() {
    try {
        localStorage.setItem("toastFavorites", JSON.stringify(favorites));
    } catch (error) {
        alert("Не удалось сохранить избранное в браузере.");
    }
}

function addFavorite(text) {
    if (favorites.includes(text)) {
        alert("Этот тост уже есть в избранном!");
        return;
    }

    favorites.push(text);
    saveFavorites();
    renderFavorites();
}

function removeFavorite(index) {
    favorites.splice(index, 1);
    saveFavorites();
    renderFavorites();
}

function renderFavorites() {
    favoritesList.innerHTML = "";

    if (favorites.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-message";
        empty.textContent = "Пока здесь ничего нет.";
        favoritesList.appendChild(empty);
        return;
    }

    favorites.forEach((text, index) => {
        const card = document.createElement("div");
        card.className = "favorite-card";

        const paragraph = document.createElement("p");
        paragraph.textContent = text;

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const copy = document.createElement("button");
        copy.className = "secondary";
        copy.textContent = "📋   Копировать";
        copy.addEventListener("click", () => copyText(text));

        const remove = document.createElement("button");
        remove.className = "remove-button";
        remove.textContent = "Удалить";
        remove.addEventListener("click", () => removeFavorite(index));

        actions.append(copy, remove);
        card.append(paragraph, actions);
        favoritesList.appendChild(card);
    });
}

// Собственный тост
saveCustomButton.addEventListener("click", () => {
    const text = customToast.value.trim();

    if (!text) {
        alert("Сначала напиши свой тост!");
        customToast.focus();
        return;
    }

    addFavorite(text);
    customToast.value = "";
});

renderFavorites();

console.log("ToastMaker работает!");