function openNav() {
    document.getElementById("DIVPACS").style.width = "100%";
}

function closeNav() {
    document.getElementById("DIVPACS").style.width = "0%";
    $('#IFRAME_PACS').removeAttr('src');
    console.clear();
}

function RefreshNav() {
    var e = $('IFRAME#IFRAME_PACS');
    e.attr("src", e.attr("src"));
}

function OpenPACS(url) {
    openNav();
    $('IFRAME#IFRAME_PACS').attr('src', url);
}