const BASE_URL = "https://dragonball-api.com/api"
const animeDiv = document.getElementById("anime")
const affiliationBtn = document.getElementById("affiliation")
const affiliationDiv = document.querySelector(".affiliation")
const raceBtn = document.getElementById("race")
const raceDiv = document.querySelector(".race")

affiliationBtn.onclick = function () {
    affiliationDiv.classList.toggle("affiliation") // просто показать список
}

raceBtn.onclick = function () {
    raceDiv.classList.toggle("race")
}

// функция отрисовки карточек
function renderCharacters(data) {
    animeDiv.innerHTML = ""
    for (const e of data.items) {
        animeDiv.innerHTML += `
        <div class="max-w-sm w-[490px] lg:max-w-full lg:flex">
            <div class="h-48 lg:h-auto lg:w-48 flex-none bg-cover rounded-t lg:rounded-t-none lg:rounded-l text-center overflow-hidden" style="background-image: url('${e.image}')"></div>
            <div class="border-r border-b border-l border-gray-400 lg:border-l-0 lg:border-t lg:border-gray-400 bg-white rounded-b lg:rounded-b-none lg:rounded-r p-4 flex flex-col justify-between leading-normal">
                <div class="mb-8">
                    <div class="text-gray-900 font-bold text-xl mb-2">${e.name}</div>
                    <p class="text-sm text-gray-600 flex items-center">
                        Base Ki: ${e.ki}
                        <br>
                        Total Ki: ${e.maxKi}
                    </p>
                    <p class="text-gray-700 text-base line-clamp-5">${e.description}</p>
                </div>
                <div class="flex items-center">
                    <img class="w-10 h-10 rounded-full mr-4" src="${e.image}" alt="Avatar">
                    <div class="text-sm">
                        <p class="text-gray-900 leading-none">${e.affiliation}</p>
                        <p class="text-gray-600">${e.race}</p>
                    </div>
                </div>
            </div>
        </div>
        `
    }
}

// первоначальная загрузка всех персонажей
fetch(BASE_URL + "/characters")
    .then(res => res.json())
    .then(data => renderCharacters(data))

// навесим клик на affiliation <a>
const affLinks=
affiliationDiv.querySelectorAll("a")
affLinks.forEach(a => {
    a.addEventListener("click", function () {
        const value = this.innerText.trim()
        fetch(`${BASE_URL}/characters?affiliation=${value}`)
            .then(res => res.json())
            .then(data => renderCharacters(data))
    })
})

// навесим клик на race <a>
raceDiv.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", function () {
        const value = this.innerText
        fetch(`${BASE_URL}/characters?race=${value}`)
            .then(res => res.json())
            .then(data => renderCharacters(data))
    })
})