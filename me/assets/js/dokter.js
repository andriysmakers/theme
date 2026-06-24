var DATA_MENU = 'soap';
var isFullScreen = false;
var list_widget = ['VerifikasiDokumen', 'RekapPasien', 'HasilPemeriksaan', 'JadwalDokter'];

function toggleFullScreen() {
    if (!document.fullscreenElement && // alternative standard method
        !document.mozFullScreenElement && !document.webkitFullscreenElement && !document.msFullscreenElement) {
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen();
        } else if (document.documentElement.msRequestFullscreen) {
            document.documentElement.msRequestFullscreen();
        } else if (document.documentElement.mozRequestFullScreen) {
            document.documentElement.mozRequestFullScreen();
        } else if (document.documentElement.webkitRequestFullscreen) {
            document.documentElement.webkitRequestFullscreen(Element.ALLOW_KEYBOARD_INPUT);
        }
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        }
    }
}

function isExitingFullScreen() {
    if (isFullScreen && windowSizeHeight >= windowSizeHeightOri) {
        $('#full-sceeen-toggle > i').attr('class', 'mdi mdi-fullscreen noti-icon');
        isFullScreen = false;
        windowSizeHeight = windowSizeHeightOri;
        setWindowSize();
    } else {
        $('#full-sceeen-toggle > i').attr('class', 'mdi mdi-fullscreen-exit noti-icon');
        isFullScreen = true;
        windowSizeHeight = screen.height;
        setWindowSize();
    }
}

function setWindowSize() {
    var heightBaris = windowSizeHeight - headerHeight;
    var heightBarisMenu = windowSizeHeight - headerHeight;
    var heightBarisForm = windowSizeHeight - (headerHeight / 2);
    $('#data-konten').fadeIn(1000);
    $('#slimScrollListPasienIRNA').slimscroll({
        size: '5px',
        height: heightBaris - 60,
    });
    $('#slimScrollListPasienIGD').slimscroll({
        size: '5px',
        height: heightBaris - 60,
    });
    $('#slimScrollListPasienIRJA').slimscroll({
        size: '5px',
        height: heightBaris - 60,
    });
    $('#slimScrollListPasienPulang').slimscroll({
        size: '5px',
        height: heightBaris - 60,
    });
    $('#slimScrollVerifikasiDokumen').slimscroll({
        size: '5px',
        height: '200px',
    });
    $('#slimScrollRekapPasien').slimscroll({
        size: '5px',
        height: '200px',
    });
    $('#slimScrollHasilPemeriksaan').slimscroll({
        size: '5px',
        height: heightBaris - 290,
    });
    $('#slimScrollJadwalDokter').slimscroll({
        size: '5px',
        height: heightBaris - 290,
    });
    $('#slimScrollKunjunganPasien').slimscroll({
        size: '5px',
        height: heightBarisMenu,
    });
    $('#slimScrollMenuTengah').slimscroll({
        size: '5px',
        height: heightBarisMenu + 15,
    });
    $('#slimScrollMenuForm').slimscroll({
        size: '5px',
        height: heightBarisForm - 13,
    });
}

function formatTitle(str) {
    return str.replace("-", " ").toUpperCase();
}

function nextItem(i) {
    if (i == list_widget.length) {

    } else {
        var id = list_widget[i];
        nextData(i, id);
    }
}

function nextData(i, id) {
    $("#slimScroll" + id).html(spinner);
    $.post(BASEURL + "dashboard-dokter/" + id, function(data) {
            loadContentHTML("#slimScroll" + id, data);
        })
        .done(function() {
            nextItem(i + 1);
        })
        .fail(function() {
            $("#slimScroll" + id).html("<b>Gagal Memuat Data!</b>");
            nextItem(i + 1);
        });
}

function onLoadMenu() {
    var menu_awal = "soap"; //set default menu
    var url_now = window.location.href;
    var url = url_now.split("#");
    var target = url[1];
    var riwayat_kunjungan = $("#block-kunjungan-menu").val();
    if (typeof target === 'undefined' || target == "") {
        target = menu_awal;
    } else {
        if (target.substring(0, 5) == "arsip") {
            target = menu_awal;
            window.history.pushState(null, "", SITEURL + "/");
        }
    }
    DATA_MENU = target;
    blockHistoryBack();
    $("#slimScrollMenuForm").html(spinner);
    $.post(SITEURL + "/" + target, function(data) {
        var id_first = $("#riwayat-kunjungan-sebelumnya > table").first().attr("id");
        if (target != menu_awal) {
            riwayatKunjungan();
        }
        if (typeof id_first === 'undefined' || id_first == "") {
            $("#kunjungan-sebelumnya").hide();
        } else {
            $("#kunjungan-sebelumnya").attr("data-id", id_first).show();
        }
        $("#page-menu-form > span").text(formatTitle(target));
        loadContentHTML("#slimScrollMenuForm", data);
        loadPageUrl("informasi-keterisian-dokumen", "informasi-keterisian-dokumen", 0, 0);
    }).fail(function(xhr, status, error) {
        if (target != menu_awal) {
            riwayatKunjungan();
        }
        if (xhr.status == "404") {
            loadMenu('soap');
        } else {
            showError(status, xhr.status, error);
        }
    });
}

// function swal_confirmation(message) {
//     Swal.fire({
//         title: "Apakah yakin ?",
//         text: message,
//         showCancelButton: true,
//         confirmButtonColor: '#3085d6',
//         cancelButtonColor: '#d33',
//         confirmButtonText: "&nbsp;&nbsp; Ya  &nbsp;&nbsp;",
//         cancelButtonText: "Tidak",
//         allowOutsideClick: false,
//     }).then((result) => {
//         if (result.isConfirmed) {
//             if (riwayat_kunjungan == "" || riwayat_kunjungan == "open") {
//                 riwayatKunjungan();
//             }
//             $("#slimScrollMenuForm").html(spinner);
//             $.post(SITEURL + "/" + target, function(data) {
//                 //$("#page-menu-form > span").text(formatTitle(target));
//                 loadContentHTML("#slimScrollMenuForm", data);
//             }).fail(function(xhr, status, error) {
//                 showError(status, xhr.status, error);
//             });
//         }
//     })
// }

function riwayatKunjungan() {
    $("#block-kunjungan").toggle("slow",
        function() {
            var menu = $("#block-kunjungan-menu").val();
            if (menu == "close") {
                $("#tampil-kunjungan-pasien > i").attr("title", "Sembunyikan Kunjungan Pasien");
                $("#block-kunjungan-menu").removeClass("col-lg-2").addClass("col-lg-5").val("open");
                $("#block-kunjungan").addClass("col-lg-6");
                $("#block-menu").removeClass("col-lg-12").addClass("col-lg-6");
                $("#block-form").removeClass("col-lg-10").addClass("col-lg-7");
            } else {
                $("#tampil-kunjungan-pasien > i").attr("title", "Tampilkan Kunjungan Pasien");
                $("#block-kunjungan-menu").removeClass("col-lg-5").addClass("col-lg-2").val("close");
                $("#block-kunjungan").removeClass("col-lg-6");
                $("#block-menu").removeClass("col-lg-6").addClass("col-lg-12");
                $("#block-form").removeClass("col-lg-7").addClass("col-lg-10");
                $("#info-lengkap-pasien").hide("slow");
            }
        });
}

function riwayatKunjunganSebelumnya(id, menu) {
    var id_kunjungan = $("#info-no-reg").text();
    var riwayat_kunjungan = $("#block-kunjungan-menu").val();
    $("#spinner-menu").html(spinner).show();
    if (id == id_kunjungan) {
        menu = "kunjungan";
    }
    if (menu == "kunjungan") {
        var id_first = $("#riwayat-kunjungan-sebelumnya > table").first().attr("id");
        if (id == id_kunjungan) {
            id_first = $("#riwayat-kunjungan-sebelumnya > table#" + id).next().attr("id");
        }
        // console.log("id_first : "+id_first);
        $("#page-menu-utama > span > button").hide();
        $("#menu-utama").show("slow");
        $("#menu-arsip").hide();
        if (typeof id_first === 'undefined' || id_first == "") {
            $("#kunjungan-sebelumnya").hide();
        } else {
            $("#kunjungan-sebelumnya").attr("data-id", id_first).show();
        }
    } else {
        var id_prev = $("#riwayat-kunjungan-sebelumnya > table#" + id).next().attr("id");
        var id_next = $("#riwayat-kunjungan-sebelumnya > table#" + id).prev().attr("id");
        var tgl_masuk = $("#" + id + " #tgl-masuk").text();
        var unit = $("#" + id + " #unit").text();
        console.log('id_prev : '+id_prev);
        console.log('id_next : '+id_next);
        //$("#page-menu-form > span").text("BUKA MENU UTAMA");
        $("#page-menu-utama > span > button").show();
        $("#menu-utama").hide();
        $("#arsip-no-reg").text(id);
        $("#arsip-tgl-masuk").text(tgl_masuk);
        $("#arsip-unit").text(unit);
        $("#menu-arsip").show("slow");
        $("#slimScrollMenuForm").html('<div class="card" id="DataMenuArsip"><b class="text-center">Buka Menu Arsip</b></div>');
        if (typeof id_next === 'undefined' || id_next == "" || id_next == id) {
            $("#kunjungan-berikutnya").attr("data-id", id_kunjungan);
        } else {
            $("#kunjungan-berikutnya").attr("data-id", id_next);
        }
        if (typeof id_prev === 'undefined' || id_prev == "") {
            $("#kunjungan-sebelumnya").hide();
        } else {
            $("#kunjungan-sebelumnya").attr("data-id", id_prev);
        }
    }
    $("#spinner-menu").slideUp(300).delay(800).fadeOut(400);
    if (riwayat_kunjungan == "" || riwayat_kunjungan == "open") {
        riwayatKunjungan();
    }
}

function blockMessageFull(title,message,menu) {
    if(menu == 'asesmen-awal' && $.inArray(DATA_MENU, ['asesmen-awal','soap','ringkasan-medis','profil-ringkas-medis','lembar-integrasi','lap-view-entri','dokumen-scan']) === -1){
        $("#overlay-full #text").text(title);
        $("#overlay-full #description").text(message);
        $("#overlay-full #button-confirm-oke").attr('onclick','loadMenu(`'+menu+'`)');
        $("#overlay-full").show();
        $(".menu-tengah").removeClass( " alert-warning");
    }
}

$("body").on("click", ".verifikasi-pin", function() {
    var refresh = $(this).attr("data-refresh");
    var id = $(this).attr("id");
    var form = $("#Form" + id).val();
    Swal.fire({
        title: 'Silahkan masukkan PIN',
        text: "Untuk melakukan Verifikasi",
        input: "password",
        inputPlaceholder: "PIN (6 Angka)",
        showCancelButton: !0,
        buttonsStyling: !1,
        confirmButtonClass: "btn btn-success",
        cancelButtonClass: "btn btn-danger m-l-10",
        confirmButtonText: "&nbsp;&nbsp; Ok  &nbsp;&nbsp;",
        cancelButtonText: "Batal!",
        allowOutsideClick: false,
        preConfirm: (check) => {
            if (check.length != 6) {
                console.log(form);
                Swal.showValidationMessage(
                    `PIN Harus 6 Angka`
                )
            }
        },
    }).then(function(pin) {
        swal_wait('Mohon tunggu sebentar...');
        $.post(BASEURL + "verifikasi-dokter", { id: id, pin: pin.value, form: form }, function(data) {
            if (data.status == true) {
                Toast.fire({ icon: 'success', title: 'Berhasil verifikasi data!' });
                if (refresh != "" && USERBASEPATH == "visit-dokter") {
                    loadMenu(refresh);
                } else {
                    if (APPLAYOUT == "ajax") {
                        loadPageUrl("informasi/detail", "detail-modal-body", "CatatanTerintegrasi", 0);
                        if(SITEURL.includes("dashboard-dokter")){
                            loadPageUrl('VerifikasiDokumen', 'slimScrollVerifikasiDokumen', 0, 0);
                        }
                    } else {
                        location.reload();
                    }
                }
            } else if (data.error_form != null) {
                var info_errors = "";
                $.each(data.error_form, function(k, val) {
                    info_errors += val.replace("_", " ") + '<br>';
                });
                Swal.fire("Error", "Gagal verifikasi data!<br>" + info_errors, "error");
            } else {
                Swal.fire("Error", "Error verifikasi data!", "error");
            }
        }).fail(function(xhr, status, error) {
            showError(status, xhr.status, error);
        }, "json");
    }, function(pin) {
        //"cancel" === t && Swal.fire("Cancelled", "Your imaginary file is safe :)", "error")
    })
});

window.addEventListener("resize", isExitingFullScreen.bind(this));

$("body").on("click", ".periksa-pasien", function() {
    var id = $(this).attr("id");
    var nama = $(this).data("nama");
    var norm = $(this).data("norm");
    var tipe = $(this).data("tipe");
    if (typeof tipe === 'undefined' || tipe == "") {
        tipe = $("#TipePasien").text();
    }
    var token = $(this).data("token");
    var pemeriksaan_id = $(this).data("pemeriksaanid");
    var tipe_dokter = $(this).data("tipedokter");
    Swal.fire({
        title: "Apakah yakin memeriksan pasien?",
        text: id + ' ' + nama + ' (' + tipe + ')',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: "&nbsp;&nbsp; Ya  &nbsp;&nbsp;",
        cancelButtonText: "Tidak",
        allowOutsideClick: false,
    }).then((result) => {
        if (result.isConfirmed) {
            $.post(BASEURL + "dashboard-dokter/PeriksaPasien", { id: id, norm: norm, tipe: tipe, token: token, pemeriksaan_id: pemeriksaan_id, tipe_dokter: tipe_dokter }, function(data) {
                var url = data.url;
                gotoPageUrl(BASEURL + url);
            }).fail(function(xhr, status, error) {
                showError(status, xhr.status, error);
            }, "json");
        }
    })
});

$("body").on("click", ".menu-tengah", function() {
    var target = $(this).attr("href").replace("#", "");
    var menu = $(this).data("menu");
    var riwayat_kunjungan = $("#block-kunjungan-menu").val();
    $(".menu-tengah").removeClass( " alert-warning");
    if (riwayat_kunjungan == "" || riwayat_kunjungan == "open") {
        riwayatKunjungan();
    }
    $("#slimScrollMenuForm").html(spinner);
    $(this).addClass(" alert-warning");
    DATA_MENU = target;
    $.post(SITEURL + "/" + target, function(data) {
        $("#overlay-message").html('');
        //$("#page-menu-form > span").text(formatTitle(target));
        loadContentHTML("#slimScrollMenuForm", data);
        loadPageUrl("informasi-keterisian-dokumen", "informasi-keterisian-dokumen", 0, 0);
    }).fail(function(xhr, status, error) {
        showError(status, xhr.status, error);
    });
});

$("body").on("click", ".menu-tengah-arsip", function() {
    var target = $(this).attr("href").replace("#", "");
    var riwayat_kunjungan = $("#block-kunjungan-menu").val();
    var tipe = $(this).attr("data-tipe");
    if (riwayat_kunjungan == "" || riwayat_kunjungan == "open") {
        riwayatKunjungan();
    }
    if (tipe == "") {
        $("#DataMenuArsip").html(spinner);
        $.post(SITEURL + "/" + target, function(data) {
            $("#page-menu-form > span").text(formatTitle(target));
            loadContentHTML("#DataMenuArsip", data);
        }).fail(function(xhr, status, error) {
            showError(status, xhr.status, error);
        });
    } else {
        loadPdf(tipe, target);
    }
});

$("body").on("click", ".lihat-riwayat-kunjungan", function() {
    var id = $(this).data("id");
    var menu = $(this).data("menu");
    riwayatKunjunganSebelumnya(id, menu);
});

$("body").on("click", ".menu-riwayat-kunjungan", function() {
    var id = $(this).data("id");
    $("#spinner-menu").slimScroll({ scrollTo: '0' });
    riwayatKunjunganSebelumnya(id, "riwayat");
});

$("body").on("click", "#info-lengkap", function() {
    $("#info-lengkap-pasien").toggle("slow");
});

$("body").on("click", "#tampil-kunjungan-pasien", function() {
    riwayatKunjungan();
});

$("body").on("click", "#kembali-dashboard", function() {
    gotoPageUrl(BASEURL + "dashboard-dokter");
});

$(document).ready(function() {
    headerHeight = (2 * document.getElementById('topbar-nav').offsetHeight) + 25;
    if (headerHeight > 0) {
        setWindowSize();
    }
    $('.tab_list_pasien').on('shown.bs.tab', function(e) {
        var target = $(e.target).attr("href").replace("#", "");
        $(".search_pasien").hide();
        $("#TipePasien").text(target);
        $("#slimScrollList" + target).html(spinner);
        $.post(BASEURL + "dashboard-dokter/" + target, function(data) {
            loadContentHTML("#slimScrollList" + target, data);
        }).fail(function(xhr, status, error) {
            $('.tab_list_pasien').removeClass('active');
            $("#slimScrollList" + target).html("Connection Error!");
            showError(status, xhr.status, error);
        });
    });
});