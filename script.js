function toggleMenu() {
    const sound = document.getElementById("clickSound");
    sound.currentTime = 0;
    sound.play();

    const menu = document.getElementById("menu");

    if (menu.style.display === "block") {
        menu.style.display = "none";

        document.querySelectorAll(".tab").forEach(tab => {
            tab.style.display = "none";
        });

    } else {
        menu.style.display = "block";
    }
}

function openTab(tabName) {
    const sound = document.getElementById("openclickSound");
    sound.currentTime = 0;
    sound.play();

    const tab = document.getElementById(tabName);

    // если уже открыт → закрываем ВСЁ
    if (tab.style.display === "block") {
        tab.style.display = "none";
        return;
    }

    // закрываем все вкладки
    document.querySelectorAll(".tab").forEach(t => {
        t.style.display = "none";
    });

    // открываем выбранную
    tab.style.display = "block";
}