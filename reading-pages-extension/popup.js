function update() {

  chrome.storage.local.get(["words"], function(data) {

    const words = data.words || 0;

    const pages = (words / 250).toFixed(2);

    document.getElementById("words").textContent = words;

    document.getElementById("pages").textContent = pages;

  });

}

document.getElementById("reset").addEventListener("click", () => {

  chrome.storage.local.set({words: 0});

  update();

});

update();