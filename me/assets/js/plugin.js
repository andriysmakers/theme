$.ajaxSetup({
  headers: {
    "X-CSRF-TOKEN": $('meta[name="csrf-token"]').attr("content"),
  },
});
var APP_DATA_URL = window.location.href.split("/");
var APPLAYOUT = $('meta[name="app-layout"]').attr("content");
var USERBASEPATH = $('meta[name="app-user-path"]').attr("content");
var BASEURL = $('meta[name="app-site-url"]').attr("content");
var SITEURL = BASEURL + USERBASEPATH;
var data_form = [];
var Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.addEventListener("mouseenter", Swal.stopTimer);
    toast.addEventListener("mouseleave", Swal.resumeTimer);
  },
});
var windowSizeHeight = window.innerHeight;
var windowSizeHeightOri = windowSizeHeight;
var headerHeight = 0;
var heightBarisForm = 0;
if (APPLAYOUT == "ajax") {
  headerHeight = $("#topbar-nav").outerHeight();
  heightBarisForm = windowSizeHeight - headerHeight / 2;
} else {
  heightBarisForm = windowSizeHeight - headerHeight * 2 - 100;
}
var spinner = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>';
var heightBaris = windowSizeHeight - headerHeight;
var heightBarisMenu = windowSizeHeight - headerHeight;

function date_mod(interval = 0) {
  datenow = new Date();
  datenow.setDate(datenow.getDate() + interval);
  return datenow;
}

function blockHistoryBack() {
  window.history.pushState(null, "", window.location.href);
  window.onpopstate = function () {
    window.history.pushState(null, "", window.location.href);
  };
}

function media_load() {
  var media_browser = $("#media_browser_id").val();
  var data_media_browser = localStorage.getItem("media_browser");
  if (data_media_browser != null) {
    if (data_media_browser != media_browser) {
      $("html").html("Halaman Expired");
      window.location.replace(SITEURL + "/info?status=expired");
    }
  }
}

function loadPdf(type, url_doc, tag = "slimScrollMenuForm", norm = "0", reg = "0", id = "0") {
  visit = "laporan";
  url = "theme/me/plugins/pdf.js/web/" + type + ".html?v=1.0.0&url_doc=" + url_doc + "&visit=" + visit + "&norm=" + norm + "&reg" + reg + "&id=" + id;
  $("#" + tag).html(spinner);
  $.get(BASEURL + url_doc, function (data) {
    sessionStorage.setItem("URL_PDF", data);
    setTimeout(function () {
      $("#" + tag).html('<iframe id="pdf-frame" class="card" src="' + BASEURL + url + '" style="height:100%;width:100%"></iframe>');
    }, 1000);
  }).fail(function (xhr, status, error) {
    showError(status, xhr.status, error);
  });
}

function loadPdf_fromSP(jenis_view, url) {
  if (jenis_view == "download") {
    window.open(BASEURL + url + "?signature=true", "liveMatches", "directories=no,titlebar=no,toolbar=no,location=no,status=no,menubar=no,scrollbars=no,resizable=no,height=screen.height,width=screen.width");
  } else {
    $("#DataLaporanDetail").html(spinner);
    $.ajax({
      type: "GET",
      url: BASEURL + url + "?signature=false",
      dataType: "text",
      contentType: "application/pdf",
      success: function (pdf) {
        $("#DataLaporanDetail").html('<iframe  width="100%" style="position:absolute; left: 0; top: -59px; height: calc(100vh + 59px)" src="data:application/pdf;base64,' + pdf + '"></object>');
      },
    });
  }
}

function linkpopupPDFfromSP(url) {
  window.open(BASEURL + menu, "liveMatches", "directories=no,titlebar=no,toolbar=no,location=no,status=no,menubar=no,scrollbars=no,resizable=no,height=screen.height,width=screen.width");
}

function downloadAndClose(menu) {
  let url = BASEURL + menu;
  let newWindow = window.open(url, "_blank");

  let checkDownload = setInterval(() => {
    if (document.cookie.includes("download_complete=true")) {
      clearInterval(checkDownload);
      document.cookie = "download_complete=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      newWindow.close();
    }
  }, 1000);
}

function showError(err, code, notif) {
  if (code == 403) {
    notif = "Tidak di izinkan!";
  }
  Swal.fire("Error " + code, notif, "error");
  if (code == 401) {
    location.reload();
  }
}

function swal_wait(message) {
  Swal.fire({
    title: "Sedang memproses data...",
    text: message,
    showCancelButton: false,
    showConfirmButton: false,
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    },
  });
}

function scroolToTop(target) {
  $("#" + target).slimScroll({
    scrollTo: "0px",
  });
}

function notifOverlay(id, message) {
  $("#overlay-message")
    .prepend('<div class="alert blink-bg mt-1 ml-2 mb-1 fade show" role="alert" id="' + id + '"><i class="fa fa-info-circle"></i> ' + message + "</div>")
    .css("pointer-events", "none")
    .css("top", "40px");  // Geser ke bawah 40px dari posisi default (0)
}

function notifFormOverlay(form, form_title = "") {
  $("#" + form + "Form").on("keyup change paste", "input, select, textarea", function () {
    if ($("#" + form + "FormInfo").length == 0) {
      if (form_title == "") {
        form_title = $("#" + form + "Form").attr("title");
        if (typeof form_title === "undefined") {
          form_title = form.replace(/-/g, " ").toLocaleUpperCase();
        }
      }
      notifOverlay(form + "FormInfo", "<strong>" + form_title + "</strong> belum disimpan.");
    }
  });
}

function getDataVar(url, variable, title = "") {
  if (title == "") {
    title = variable;
  }
  $.post(SITEURL + "/" + url, function (data) {
    window[variable] = data.data;
  }).fail(function (xhr, status, error) {
    notifOverlay("NotifInfo" + variable, "Gagal mengambil data " + title + " !");
  });
}

function linkpopup(menu) {
  window.open(BASEURL + menu, "liveMatches", "directories=no,titlebar=no,toolbar=no,location=no,status=no,menubar=no,scrollbars=no,resizable=no,height=screen.height,width=screen.width");
}

function gotoPageUrl(url) {
  swal_wait("Mohon tunggu sebentar...");
  $.get(url, function (data) {
    var newPage = document.open();
    newPage.write(data);
    newPage.close();
    window.history.pushState(null, "", url);
    window.onpopstate = function () {
      window.history.pushState(null, "", url);
    };
  }).fail(function (xhr, status, error) {
    showError(status, xhr.status, error);
  });
}

function loadMenu(menu, timeout = 0) {
  if (APPLAYOUT == "ajax") {
    window.history.pushState(null, "", SITEURL + "#" + menu);
    $.post(SITEURL + "/" + menu, function (data) {
      loadContentHTML("#slimScrollMenuForm", data);
    }).fail(function (xhr, status, error) {
      showError(status, xhr.status, error);
    });
  } else {
    setTimeout(function () {
      swal_wait("Mohon tunggu sebentar...");
      location.href = BASEURL + menu;
    }, timeout);
  }
}

function loadData(menu, target, id, header_id, no_register = "0", mr_no = "0", load_id = "true", url_flag = "SITEURL") {
  $("#" + target + id).html(spinner);
  var URLDATA = SITEURL;
  if (url_flag == "BASEURL") {
    //URLDATA = BASEURL;
    URLDATA = window.location.origin;
  }
  $.post(
    URLDATA + "/" + menu + "/data",
    {
      id: id,
      header_id: header_id,
      no_register: no_register,
      mr_no: mr_no,
    },
    function (data) {
      if (load_id == "true") {
        loadContentHTML("#" + target + id, data);
      } else {
        loadContentHTML("#" + target, data);
      }
      if (APPLAYOUT == "ajax") {
        if (URLDATA.includes("dashboard-dokter")) {
          loadPageUrl("HasilPemeriksaan", "slimScrollHasilPemeriksaan", 0, 0);
        }
      }
    }
  ).fail(function (xhr, status, error) {
    showError(status, xhr.status, error);
    $("#" + target + id).html(
      '<center><span type="button" class="btn btn-warning btn-sm" onclick="loadData(\'' +
        menu +
        "','" +
        target +
        "','" +
        id +
        "','" +
        header_id +
        "','" +
        no_register +
        "','" +
        mr_no +
        "','" +
        load_id +
        '\')"><i class="fas fa-sync-alt"></i> Muat Ulang</span></center>'
    );
  });
}

function loadContentHTML(target, data) {
  $(target).animate(
    {
      opacity: 0,
    },
    400,
    function () {
      $(target).html(data).animate(
        {
          opacity: 1,
        },
        400
      );
    }
  );
}

function loadPageUrl(url, target, id, header_id, url_flag = "SITEURL") {
  swal_wait("Mohon tunggu sebentar...");
  $("#" + target).html(spinner);
  var URLDATA = SITEURL;
  if (url_flag == "BASEURL") {
    URLDATA = BASEURL;
  }
  $.post(
    URLDATA + "/" + url,
    {
      id: id,
      header_id: header_id,
    },
    function (data) {
      swal.close();
      loadContentHTML("#" + target, data);
    }
  ).fail(function (xhr, status, error) {
    showError(status, xhr.status, error);
    $("#" + target).html(
      '<center><span type="button" class="btn btn-warning btn-sm" onclick="loadPageUrl(\'' + url + "','" + target + "','" + id + "','" + header_id + "','" + url_flag + '\')"><i class="fas fa-sync-alt"></i> Muat Ulang</span></center>'
    );
  });
}

function loadPageBase(url, target, id, header_id) {
  swal_wait("Mohon tunggu sebentar...");
  $("#" + target).html(spinner);
  $.post(
    BASEURL + "/" + url,
    {
      id: id,
      header_id: header_id,
    },
    function (data) {
      swal.close();
      loadContentHTML("#" + target, data);
    }
  ).fail(function (xhr, status, error) {
    showError(status, xhr.status, error);
    $("#" + target).html('<center><span type="button" class="btn btn-warning btn-sm" onclick="loadPageBase(\'' + url + "','" + target + "','" + id + "','" + header_id + '\')"><i class="fas fa-sync-alt"></i> Muat Ulang</span></center>');
  });
}

function detailModal(menu, size = "lg", url_flag = "SITEURL") {
  $("body").on("click", ".detail-" + menu, function (event) {
    event.stopImmediatePropagation();
    var id = $(this).attr("id");
    var header_id = $(this).attr("header-id");
    var title = "Detail " + menu.replace(/-/g, " ");
    $("#detail-modal-size")
      .removeClass("modal-lg")
      .removeClass("modal-sm")
      .removeClass("modal-xl")
      .addClass("modal-" + size);
    $("#detail-modal-title").html(title);
    $("#detailModal").modal("show");
    $("#detail-modal-body").html(spinner);
    var URLDATA = SITEURL;
    if (url_flag == "BASEURL") {
      URLDATA = BASEURL;
    }
    $.post(
      URLDATA + "/" + menu + "/detail",
      {
        id: id,
        header_id: header_id,
      },
      function (data) {
        $("#detail-modal-body").html(data);
      }
    ).fail(function (xhr, status, error) {
      showError(status, xhr.status, error);
      var target = "detail-modal-body";
      $("#" + target).html(
        '<center><span type="button" class="btn btn-warning btn-sm" onclick="loadPageUrl(\'' + url + "','" + target + "','" + id + "','" + header_id + "','" + url_flag + '\')"><i class="fas fa-sync-alt"></i> Muat Ulang</span></center>'
      );
    });
  });
}

function showDinamisModal(url, title = "Modal", size = "lg", url_flag = "SITEURL") {
  $("#dinamis-modal-size")
    .removeClass("modal-lg")
    .removeClass("modal-sm")
    .removeClass("modal-xl")
    .addClass("modal-" + size);
  $("#dinamis-modal-title").html(title);
  $("#dinamisModal").modal("show");
  $("#dinamis-modal-body").html(spinner);
  var URLDATA = SITEURL;
  if (url_flag == "BASEURL") {
    URLDATA = BASEURL;
  }
  $.post(URLDATA + "/" + url, function (data) {
    $("#dinamis-modal-body").html(data);
  }).fail(function (xhr, status, error) {
    showError(status, xhr.status, error);
    var target = "dinamis-modal-body";
    var id = 0;
    var header_id = 0;
    $("#" + target).html(
      '<center><span type="button" class="btn btn-warning btn-sm" onclick="loadPageUrl(\'' + url + "','" + target + "','" + id + "','" + header_id + "','" + url_flag + '\')"><i class="fas fa-sync-alt"></i> Muat Ulang</span></center>'
    );
  });
}

function showToolsModal(url, title = "Modal", size = "lg", url_flag = "SITEURL") {
  $("#tools-modal-size")
    .removeClass("modal-lg")
    .removeClass("modal-sm")
    .removeClass("modal-xl")
    .addClass("modal-" + size);
  $("#tools-modal-title").html(title);
  $("#toolsModal").modal("show");
  $("#tools-modal-body").html(spinner);
  var URLDATA = SITEURL;
  if (url_flag == "BASEURL") {
    URLDATA = BASEURL;
  }
  $.post(URLDATA + "/" + url, function (data) {
    $("#tools-modal-body").html(data);
  }).fail(function (xhr, status, error) {
    showError(status, xhr.status, error);
    var target = "tools-modal-body";
    var id = 0;
    var header_id = 0;
    $("#" + target).html(
      '<center><span type="button" class="btn btn-warning btn-sm" onclick="loadPageUrl(\'' + url + "','" + target + "','" + id + "','" + header_id + "','" + url_flag + '\')"><i class="fas fa-sync-alt"></i> Muat Ulang</span></center>'
    );
  });
}

function showToolsSVG(div, id) {
  $("#modal-large-title").text("MARKING");
  $("#modal-large-ui").modal("show");
  $("#modal-large-body").html(spinner).show();
  setTimeout(function () {
    $("#modal-large-body").html('<iframe id="svg-frame" src="' + BASEURL + "svg-tools/" + div + "/" + id + '?storagePrompt=false" style="height:580px;width:100%"></iframe>');
  }, 1000);
}

function shModal(id_modal, sh) {
  $("#" + id_modal).modal(sh);
}

function pencarianForm(menu, target = "menu", id_form = "") {
  if ($("#" + menu + id_form + "Form").length > 0) {
    $("#" + menu + id_form + "Form").validate({
      submitHandler: function (form) {
        $("#btn-cari-" + menu + id_form)
          .attr("disabled", true)
          .html('<i class="fas fa-circle-notch fa-spin"></i> Processing...');
        var interval = null;
        var xhr = null;
        var link = menu.replace("input-", "");
        var header_id = $("#btn-cari-" + menu + id_form).attr("header-id");
        if (typeof header_id === "undefined") {
          header_id = "";
        }
        $.ajax({
          beforeSend: function (jqXHR, settings) {
            xhr = jqXHR;
          },
          url: SITEURL + "/" + link + "/search",
          type: "POST",
          data: $("#" + menu + id_form + "Form").serialize() + "&header_id=" + header_id,
          dataType: "json",
          success: function (data) {
            if (data.status == true) {
              $("#btn-cari-" + menu + id_form)
                .attr("disabled", false)
                .html("Cari");
              Toast.fire({
                icon: "success",
                title: "Berhasil mengirim data!",
              });
              if (target == "menu") {
                loadMenu(menu);
              } else {
                loadData(link, target, id_form, header_id);
              }
            } else if (data.error_form != null) {
              var info_errors = "";
              $.each(data.error_form, function (k, val) {
                info_errors += val.replace("_", " ") + "<br>";
              });
              Swal.fire("Error", "Gagal memuat data!<br>" + info_errors, "error");
              $("#btn-cari-" + menu + id_form)
                .attr("disabled", false)
                .html("Ulangi");
            } else {
              Swal.fire("Error", "Error memuat data!", "error");
              $("#btn-cari-" + menu + id_form)
                .attr("disabled", false)
                .html("Ulangi");
            }
          },
          error: function (xhr, status, error) {
            showError(status, xhr.status, error);
            $("#btn-cari-" + menu + id_form)
              .attr("disabled", false)
              .html("Ulangi");
          },
          complete: function (data) {
            clearInterval(interval);
          },
        });

        interval = setInterval(function () {
          var isOnLine = navigator.onLine;
          if (isOnLine) {
          } else {
            xhr.abort();
          }
        }, 5000);
      },
      errorPlacement: function (error, element) {
        if (element.parent().hasClass("input-group")) {
          error.insertAfter(element.parent());
        } else {
          error.insertAfter(element);
        }
      },
    });
  }
}

function pencarianFormHtml(menu, target, id_form = "") {
  if ($("#" + menu + id_form + "Form").length > 0) {
    $("#" + menu + id_form + "Form").validate({
      submitHandler: function (form) {
        $("#btn-cari-" + menu + id_form)
          .attr("disabled", true)
          .html('<i class="fas fa-circle-notch fa-spin"></i> Processing...');
        var interval = null;
        var xhr = null;
        var link = menu.replace("input-", "");
        var header_id = $("#btn-cari-" + menu + id_form).attr("header-id");
        if (typeof header_id === "undefined") {
          header_id = "";
        }
        $.ajax({
          beforeSend: function (jqXHR, settings) {
            xhr = jqXHR;
          },
          url: SITEURL + "/" + link + "/search",
          type: "POST",
          data: $("#" + menu + id_form + "Form").serialize() + "&header_id=" + header_id,
          dataType: "html",
          success: function (data) {
            loadContentHTML(target, data);
          },
          error: function (xhr, status, error) {
            showError(status, xhr.status, error);
            $("#btn-cari-" + menu + id_form)
              .attr("disabled", false)
              .html("Ulangi");
          },
          complete: function (data) {
            clearInterval(interval);
          },
        });

        interval = setInterval(function () {
          var isOnLine = navigator.onLine;
          if (isOnLine) {
          } else {
            xhr.abort();
          }
        }, 5000);
      },
      errorPlacement: function (error, element) {
        if (element.parent().hasClass("input-group")) {
          error.insertAfter(element.parent());
        } else {
          error.insertAfter(element);
        }
      },
    });
  }
}

function radioChecked(param, target_class) {
  try {
    var target_id = $(param).attr("id");
    window[target_class] = $("#" + target_id).val();
    $("." + target_class).prop("checked", false);
    $("#" + target_id).prop("checked", true);
  } catch {
    $("." + target_class).prop("checked", false);
    $(param).prop("checked", true);
  }
}

function radioCheckedVariable(param, target_class) {
  try {
    data_form[target_class] = $(param).val();
    $("." + target_class).prop("checked", false);
    $(param).prop("checked", true);
  } catch {
    alert("Element " + target_class + " Not Found!");
  }
}

function sumIntArray(array) {
  var total = 0;
  array.forEach((val) => {
    if (isNaN(parseInt(val)) == false) {
      total = total + parseInt(val);
    }
  });
  return total;
}

function setDataToCheckedVariable(class_replace, type_radio_or_checkbox = "radio") {
  $("input[type='" + type_radio_or_checkbox + "']").prop("checked", function (i, val) {
    if (val) {
      var class_name = this.className.replace(class_replace, "");
      data_form[class_name] = this.value;
    }
  });
}

function setDataToForm(getValue, targettable, notif = false, modal = false) {
  if (JSON.stringify(getValue) === "[null]") {
    return false;
  }
  $.each(getValue, function (i) {
    $.each(this, function (key, value) {
      var tag_name = "";
      var type_input = "";
      try {
        tag_name = $("#" + targettable + "Form #" + key)[0].tagName.toLowerCase();
      } catch (err) {
        try {
          tag_name = $("#" + targettable + "Form [id*=" + key + "]")[0].tagName.toLowerCase();
          type_input = $("#" + targettable + "Form [id*=" + key + "]").attr("type");
        } catch (err) {
          console.log("element " + key + " not found");
        }
      }
      if (tag_name == "input") {
        if (type_input == "") {
          var type_input = $("#" + targettable + "Form #" + key).attr("type");
        }
        if (type_input == "checkbox") {
          if (value != null) {
            $("#" + targettable + "Form #" + key + "[value='" + value + "']").prop("checked", true);
          } else {
            $("#" + targettable + "Form #" + key).prop("checked", false);
          }
        } else if (type_input == "radio") {
          if (value != null) {
            $("#" + targettable + "Form [id*=" + key + "][value='" + value + "']").prop("checked", true);
          } else {
            $("#" + targettable + "Form input[name=" + key + "]").prop("checked", false);
          }
        } else {
          if(value == "01-01-1900 00:00" || value == "01-01-1900"){
            $("#" + targettable + "Form #" + key).val("");
          } else {
            $("#" + targettable + "Form #" + key).val(value);
          }
        }
      } else if (tag_name == "select") {
        $("#" + targettable + "Form #" + key)
          .val(value)
          .trigger("change");
      } else {
        $("#" + targettable + "Form #" + key).val(value);
      }
    });
  });
  $("#" + targettable + "FormInfo").remove();
  if (notif) {
    if ($("#" + targettable + "FormInfo").length == 0) {
      notifOverlay(targettable + "FormInfo", "<strong>" + targettable + "</strong> belum disimpan.");
    }
  }
  if (modal) {
    $("#" + targettable + "Modal").modal("show");
  }
  setTimeout(function () {
    scroolToTop("slimScrollMenuForm");
  }, 1000);
}

function inputDataToForm(getValue, targettable, table = false) {
  var html = "";
  $.each(getValue, function (i, val) {
    if (table) {
      html += "<tr>";
    }
    $.each(this, function (key, value) {
      if (table) {
        html += "<td>";
      }
      if (key.includes("_show_input_") || key.includes("_raw_input_")) {
        html += value;
        key = key.replace("_show_input_", "");
      }
      html += '<input type="hidden" name="' + targettable + "[" + i + "]" + "[" + key + ']" value="' + value + '">';
      if (table) {
        html += "</td>";
      }
    });
    if (table) {
      html += "</tr>";
    }
  });
  $("#" + targettable).html(html);
}

function loadDataToForm(link, targettable, targettable_data) {
  if ($("#" + targettable + "Form").length > 0) {
    $("#" + targettable + "Form").validate({
      submitHandler: function (form) {
        swal_wait("Mohon tunggu sebentar...");
        $("#btn-ldf-" + targettable)
          .attr("disabled", true)
          .html('<i class="fas fa-circle-notch fa-spin"></i> Processing...');
        var interval = null;
        var xhr = null;
        var header_id = $("#btn-ldf-" + targettable).attr("header-id");
        if (typeof header_id === "undefined") {
          header_id = "";
        }
        $.ajax({
          beforeSend: function (jqXHR, settings) {
            xhr = jqXHR;
          },
          url: BASEURL + "/" + link,
          type: "POST",
          data: $("#" + targettable + "Form").serialize() + "&header_id=" + header_id,
          dataType: "json",
          success: function (data) {
            $("#btn-ldf-" + targettable)
              .attr("disabled", false)
              .html("Load Data");
            swal.close();
            var getValue = [data];
            return setDataToForm(getValue, targettable_data);
          },
          error: function (xhr, status, error) {
            $("#btn-ldf-" + targettable)
              .attr("disabled", false)
              .html("Ulangi");
            showError(status, xhr.status, error);
          },
          complete: function (data) {
            clearInterval(interval);
          },
        });

        interval = setInterval(function () {
          var isOnLine = navigator.onLine;
          if (isOnLine) {
          } else {
            xhr.abort();
          }
        }, 5000);
      },
      errorPlacement: function (error, element) {
        if (element.parent().hasClass("input-group")) {
          error.insertAfter(element.parent());
        } else {
          error.insertAfter(element);
        }
      },
    });
  }
}

function confirmationDialog(id, header_id, link, tipe, target, message, data_form = "") {
  Swal.fire({
    title: "Apakah anda yakin?",
    text: message,
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "&nbsp;&nbsp; Ya  &nbsp;&nbsp;",
    cancelButtonText: "Tidak",
    allowOutsideClick: false,
  }).then((result) => {
    if (result.isConfirmed) {
      swal_wait("Mohon tunggu...");
      $.ajax({
        type: "POST",
        url: SITEURL + link + "/confirmation",
        data: data_form + "&id=" + id + "&header_id=" + header_id,
        dataType: "json",
        success: function (data) {
          if (data.status == true) {
            swal.close();
            Toast.fire({
              icon: "success",
              title: "Berhasil memproses data!",
            });
            if (data.callback != null) {
              return callBack(data);
            }
            if (tipe == "menu") {
              loadMenu(target);
            }
            if (tipe == "id") {
              if (typeof header_id === "undefined") {
                header_id = "";
              }
              $("#" + target + header_id + "_" + id).remove();
            } else {
              var getValue = [data.data];
              setDataToForm(getValue, target, data.notif);
            }
          } else if (data.error_form != null) {
            var info_errors = "";
            $.each(data.error_form, function (k, val) {
              info_errors += val.replace("_", " ") + "<br>";
            });
            Swal.fire("Error", "Gagal memproses data!<br>" + info_errors, "error");
          } else {
            Swal.fire("Error", "Error memproses data!", "error");
          }
        },
        error: function (data) {
          Swal.fire("Error", "Gagal memproses data!", "error");
        },
      });
    }
  });
}

function confirmationUpdate(menu, element, message, tipe = "menu") {
  $("body").on("click", ".confirmation-" + menu, function (event) {
    event.stopImmediatePropagation();
    var id = $(this).attr("id");
    var header_id = $(this).attr("header-id");
    var message_info = $(this).attr("message-info");
    if (element == "") {
      element = menu;
    }
    if (message_info) {
      message = message + " " + message_info;
    }
    return confirmationDialog(id, header_id, "/" + menu, tipe, element, message);
  });
}

function confirmationSave(menu, element, message, tipe = "menu") {
  $("body").on("click", ".confirmation-save-" + menu, function (event) {
    event.stopImmediatePropagation();
    var id = $(this).attr("id");
    var header_id = $(this).attr("header-id");
    var message_info = $(this).attr("message-info");
    if (message_info) {
      message = message_info;
    }
    var data_form = $("#" + menu + "_" + element + id + header_id + "Form").serialize();
    return confirmationDialog(id, header_id, "/" + menu, tipe, element, message, data_form);
  });
}

function callBack(data) {
  setTimeout(function () {
    var callback = data.callback;
    var menu = data.menu;
    var target = data.target;
    var id = data.id;
    var header_id = data.header_id;
    var title = data.title;
    var call_func = data.call_func;
    if (call_func.length > 0) {
      new Function(call_func)();
    }
    if (callback.includes("data-table")) {
      var oTable = $("#" + target + "Datatable").dataTable();
      oTable.fnDraw(false);
    }
    if (callback.includes("ajax-table")) {
      var oTable = $("#" + target + "Datatable").dataTable();
      oTable.api().ajax.reload();
    }
    if (callback.includes("load-page-url")) {
      return loadPageUrl(menu, target, id, header_id);
    } else if (callback.includes("load-menu-window")) {
      return linkpopup(menu);
    } else if (callback.includes("load-menu-detail-modal")) {
      return detailModal(menu, "lg");
    } else if (callback.includes("load-menu-modal")) {
      return showDinamisModal(menu, title, "lg");
    } else if (callback.includes("load-menu-data")) {
      return loadData(menu, target, id, header_id, data.no_register, data.mr_no);
    } else if (callback.includes("load-menu-menu")) {
      return loadMenu(menu);
    }
    return false;
  }, 1000);
}

function refreshAjaxDataTableModal(target_table, target_modal = "") {
  $("#" + target_table + "Datatable")
    .DataTable()
    .ajax.reload();
  if (target_modal != "") {
    $("#" + target_modal + "Modal").modal("hide");
  }
}

function refresDataTableModal(target_table, target_modal = "") {
  var oTable = $("#" + target_table + "Datatable").dataTable();
  oTable.fnDraw(false);
  if (target_modal != "") {
    $("#" + target_modal + "Modal").modal("hide");
  }
}

function clearForm(namaForm, kecualiKolom = []) {
  var elements = $("#" + namaForm + "Form")[0].elements;
  var statusPengecualian = false;
  for (i = 0; i < elements.length; i++) {
    statusPengecualian = false;
    field_type = elements[i].type.toLowerCase();
    for (j = 0; j < kecualiKolom.length; j++) {
      if (elements[i].id == kecualiKolom[j]) {
        statusPengecualian = true;
        break;
      }
    }
    if (statusPengecualian == true) continue;

    switch (field_type) {
      case "text":
      case "password":
      case "textarea":
      case "hidden":
        elements[i].value = "";
        break;

      case "radio":
      case "checkbox":
        if (elements[i].checked) {
          elements[i].checked = false;
        }
        break;

      case "select-one":
      case "select-multi":
        elements[i].selectedIndex = -1;
        break;

      default:
        break;
    } //switch
  }
  $("#" + namaForm + "Form .invalid-feedback")
    .removeClass("invalid-feedback")
    .html("");
  $("#" + namaForm + "Form").removeClass("was-validated");
  $("#" + namaForm + "Form label[class=error]").remove();
  $("#" + namaForm + "Form .select2form")
    .val("")
    .trigger("change");
  $("#" + namaForm + "FormInfo").remove();
}

function validasiInputan(requiredOpsional = []) {
  //tambahkan "class='needs-validation'" di view form untuk deteksi formnya
  //requiredOpsional=validasi required ada 5 pilihan tp yg dipilih/di isi minimal 1 saja
  // 'use strict';

  const forms = document.querySelectorAll(".needs-validation");

  Array.from(forms).forEach((form) => {
    form.addEventListener(
      "submit",
      (event) => {
        for (i = 0; i < requiredOpsional.length; i++) {
          //checkbox
          if ($("[name*=" + requiredOpsional[i] + "]:checked").length == 0) {
            $("[name*=" + requiredOpsional[i] + "]").attr("required", true);
          } else {
            $("[name*=" + requiredOpsional[i] + "]").attr("required", false);
          }
        }

        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }

        form.classList.add("was-validated");
      },
      false
    );
  });
}

//hide dan show element
//element.style.display = 'none';                                 // Hide
//element.style.display = 'block', 'inline', 'inline-block', '';   // Show
function hideOrShowElemets(elements, specifiedDisplay = "none") {
  var element, index;

  elements = elements.length ? elements : [elements];
  for (index = 0; index < elements.length; index++) {
    element = elements[index];
    element.style.display = specifiedDisplay;
  }
}

//------------------------- CRUD MODAL --------------------------------//
function tableDataFast(targettable, link, columns, date_start = "none", date_end = "none") {
  $("#" + targettable + "Datatable").DataTable({
    dom: '<"btn-group"lf<"#' + targettable + 'filter_param_dt_tables">B>rtip',
    language: {
      url: BASEURL + "theme/me/plugins/datatables/lang-id.json",
      searchPlaceholder: "Pencarian...",
    },
    autoWidth: false,
    processing: true,
    ajax: {
      url: BASEURL + link,
      dataSrc: "data",
      type: "POST",
      data: function (d) {
        d.filter_date_start = $("#" + targettable + "filter_date_start").val();
        d.filter_date_end = $("#" + targettable + "filter_date_end").val();
      },
    },
    buttons: [
      {
        text: '<i class="fa fa-sync"></i> Filter',
        className: "btn btn-success ml-1",
        attr: {
          title: "Filter",
          id: "RefreshTable" + targettable,
        },
        action: function (e, dt, node, config) {
          $("#" + targettable + "Datatable")
            .DataTable()
            .ajax.reload();
        },
      },
    ],
    columns: columns,
    fnCreatedRow: function (nRow, aData, iDataIndex) {
      $(nRow).attr("id", "data-" + targettable + "_" + aData["id_datatable"]);
    },
    initComplete: function (settings, json) {
      $("#" + targettable + "filter_param_dt_tables").html(
        '<div class="input-group input-group-sm"><input type="text" id="' +
          targettable +
          'filter_date_start" class="form-control" placeholder="Start Date" style="display:' +
          date_start +
          '"> <input type="text" id="' +
          targettable +
          'filter_date_end" class="form-control" placeholder="End Date" style="display:' +
          date_end +
          '"></div>'
      );
      $("#" + targettable + "filter_date_end")
        .bootstrapMaterialDatePicker({
          format: "DD-MM-YYYY",
          lang: "id",
          weekStart: 0,
          time: !1,
          maxDate: moment().add(1, "days"),
          cancelText: "Batal",
        })
        .on("change", function (t, a) {
          $("#" + targettable + "filter_date_start").bootstrapMaterialDatePicker("setDate", a);
        });
      $("#" + targettable + "filter_date_start")
        .bootstrapMaterialDatePicker({
          format: "DD-MM-YYYY",
          lang: "id",
          weekStart: 0,
          time: !1,
          maxDate: new Date(),
          cancelText: "Batal",
        })
        .on("change", function (t, a) {
          $("#" + targettable + "filter_date_end").bootstrapMaterialDatePicker("setDate", moment(a).add(1, "days"));
          $("#" + targettable + "filter_date_end").bootstrapMaterialDatePicker("setMinDate", a);
        });
    },
  });

  $(document).on("focus", "#" + targettable + "Datatable_filter input", function () {
    $(this)
      .unbind()
      .bind("keyup", function (e) {
        if (e.keyCode === 13) {
          $("#" + targettable + "Datatable")
            .dataTable()
            .fnFilter(this.value);
        }
      });
  });
}

function tableData(targettable, link, columns, date_start = "none", date_end = "none") {
  $("#" + targettable + "Datatable").DataTable({
    dom: '<"btn-group"lf<"#' + targettable + 'filter_param_dt_tables">B>rtip',
    language: {
      url: BASEURL + "theme/me/plugins/datatables/lang-id.json",
      searchPlaceholder: "Pencarian...",
    },
    autoWidth: false,
    processing: true,
    serverSide: true,
    ajax: {
      url: BASEURL + link,
      type: "POST",
      data: function (d) {
        d.filter_date_start = $("#" + targettable + "filter_date_start").val();
        d.filter_date_end = $("#" + targettable + "filter_date_end").val();
      },
    },
    buttons: [
      {
        text: '<i class="bi bi-arrow-clockwise"></i>',
        className: "btn btn-success btn-sm",
        attr: {
          title: "Refresh",
          id: "RefreshTable" + targettable,
        },
        action: function (e, dt, node, config) {
          $("#" + targettable + "Datatable")
            .dataTable()
            .fnDraw(false);
        },
      },
    ],
    columns: columns,
    initComplete: function (settings, json) {
      $("#" + targettable + "filter_param_dt_tables").html(
        '<div class="input-group input-group-sm"><input type="text" id="' +
          targettable +
          'filter_date_start" class="form-control" placeholder="Start Date" style="display:' +
          date_start +
          '"> <input type="text" id="' +
          targettable +
          'filter_date_end" class="form-control" placeholder="End Date" style="display:' +
          date_end +
          '"></div>'
      );
      $("#" + targettable + "filter_date_end")
        .bootstrapMaterialDatePicker({
          format: "DD-MM-YYYY",
          lang: "id",
          weekStart: 0,
          time: !1,
          maxDate: moment().add(1, "days"),
          cancelText: "Batal",
        })
        .on("change", function (t, a) {
          $("#" + targettable + "filter_date_start").bootstrapMaterialDatePicker("setDate", a);
        });
      $("#" + targettable + "filter_date_start")
        .bootstrapMaterialDatePicker({
          format: "DD-MM-YYYY",
          lang: "id",
          weekStart: 0,
          time: !1,
          maxDate: new Date(),
          cancelText: "Batal",
        })
        .on("change", function (t, a) {
          $("#" + targettable + "filter_date_end").bootstrapMaterialDatePicker("setDate", moment(a).add(1, "days"));
          $("#" + targettable + "filter_date_end").bootstrapMaterialDatePicker("setMinDate", a);
        });
    },
  });

  $(document).on("focus", "#" + targettable + "Datatable_filter input", function () {
    $(this)
      .unbind()
      .bind("keyup", function (e) {
        if (e.keyCode === 13) {
          $("#" + targettable + "Datatable")
            .dataTable()
            .fnFilter(this.value);
        }
      });
  });
}

function resetForm(targettable) {
  $("#" + targettable + "Form .invalid-feedback")
    .removeClass("invalid-feedback")
    .html("");
  $("#" + targettable + "Form").removeClass("was-validated");
  $("#" + targettable + "Form label[class=error]").remove();
  $("#" + targettable + "Form .select2form")
    .val("")
    .trigger("change");
  $("#" + targettable + "Form").trigger("reset");
  $("#" + targettable + "FormInfo").remove();
}

function createData(targettable, tittle, bgcolor, id, btnToggle = false) {
  $("body").on("click", "#tambah_" + targettable, function () {
    //reset
    $(".invalid-feedback").removeClass("invalid-feedback").html("");
    $("label[class=error]").remove();
    if ($("#tambah_" + targettable).val() == "rEdit_" + targettable) {
      $("#" + targettable + "Form").trigger("reset");
      $(".select2form").val("").trigger("change");
      $("#tambah_" + targettable).val("");
      $("#" + targettable + "FormInfo").remove();
    }
    $("#" + id).val("");
    //endreset
    $("#btnSimpan_" + targettable)
      .val("tambah_" + targettable)
      .attr("disabled", false)
      .html("Simpan")
      .removeAttr("class")
      .addClass("btn btn-sm " + bgcolor);
    if (btnToggle) {
      $("#" + btnToggle).toggle();
    } else {
      $("#" + targettable + "TitlleModal").html(tittle);
      $("#" + targettable + "BgModal")
        .removeAttr("class")
        .addClass("modal-header border-0 " + bgcolor);
      $("#" + targettable + "Modal").modal("show");
    }
  });
}

function editData(targettable, tittle, bgcolor, link, button = "Update", btnToggle = false) {
  $("body").on("click", ".edit_" + targettable, function () {
    swal_wait("Mohon tunggu sebentar...");
    $("#" + targettable + "Form").trigger("reset");
    $("#tambah_" + targettable).val("rEdit_" + targettable);
    //reset
    $(".invalid-feedback").removeClass("invalid-feedback").html("");
    $("label[class=error]").remove();
    //endreset
    var id = $(this).data("id");
    var detail_id = $(this).data("detail");
    var url = SITEURL + link + id + "/edit";
    if (detail_id !== undefined && detail_id !== null && detail_id !== "") {
        url += "?detail_id=" + encodeURIComponent(detail_id);
    }
    $.post(url, function (data) {
      if (btnToggle) {
        $("#" + btnToggle).show();
        $("html, body").animate(
          {
            scrollTop: $("#" + btnToggle).offset().top,
          },
          2000
        );
      } else {
        $("#" + targettable + "TitlleModal").html(tittle);
        $("#" + targettable + "BgModal")
          .removeAttr("class")
          .addClass("modal-header border-0 " + bgcolor);
      }
      if (button == "Update") {
        $("#btnSimpan_" + targettable)
          .val("edit_" + targettable)
          .attr("disabled", false)
          .html(button)
          .removeAttr("class")
          .addClass("btn btn-sm " + bgcolor);
      } else {
        $("#btnSimpan_" + targettable)
          .val("save_" + targettable)
          .attr("disabled", false)
          .html(button)
          .removeAttr("class")
          .addClass("btn btn-sm " + bgcolor);
      }
      swal.close();
      data_form = [data];
      var getValue = [data];
      return setDataToForm(getValue, targettable, false, true);
    }).fail(function (xhr, status, error) {
      showError(status, xhr.status, error);
    });
  });
}

function deleteSweetV2(link, table) {
  Swal.fire({
    title: "Apakah anda yakin?",
    text: "Data akan dihapus",
    input: "text",
    inputPlaceholder: "Alasan Hapus (min 3 karakter)",
    showCancelButton: !0,
    buttonsStyling: !1,
    confirmButtonClass: "btn btn-success",
    cancelButtonClass: "btn btn-danger m-l-10",
    confirmButtonText: "&nbsp;&nbsp; Ya  &nbsp;&nbsp;",
    cancelButtonText: "Tidak!",
    allowOutsideClick: false,
    preConfirm: (alasan_hapus) => {
      if (alasan_hapus.length < 3) {
        Swal.showValidationMessage(`Alasan Hapus (min 3 karakter)!`);
      } else {
        return alasan_hapus;
      }
    },
  }).then((result) => {
    if (result.isConfirmed) {
      swal_wait("Mohon tunggu sebentar...");
      var alasan_hapus = result.value;
      $.ajax({
        type: "POST",
        url: SITEURL + link + "/delete",
        data: {
          alasan_hapus: alasan_hapus,
        },
        dataType: "json",
        success: function (data) {
          console.log(data);
          if (data.status == true) {
            Toast.fire({
              icon: "success",
              title: "Berhasil menghapus data!",
            });
              var oTable = $("#" + table).dataTable();
              var ajax_reload = $("#" + table).attr("ajax-reload-status");
              if (ajax_reload) {
                oTable.api().ajax.reload();
              } else {
                oTable.fnDraw(false);
              }
            if (data.callback != null) {
              return callBack(data);
            }
          } else {
            Swal.fire("Error", "Gagal menghapus data!", "error");
          }
        },
        error: function (data) {
          Swal.fire("Error", "Gagal menghapus data!", "error");
        },
      });
    }
  });
}

function deleteData(targettable, link) {
  $("body").on("click", "#delete_" + targettable, function () {
    var id = $(this).data("id");
    deleteSweetV2(link + id, targettable + "Datatable");
  });
}

function saveData(targettable, id_table, link, btnToggle = false) {
  notifFormOverlay(targettable);
  if ($("#" + targettable + "Form").length > 0) {
    $("#" + targettable + "Form").validate({
      submitHandler: function (form) {
        var actionType = $("#btnSimpan_" + targettable).val();
        var id = $("#" + targettable + "Form #" + id_table).val();
        if ($("#btnSimpan_" + targettable).val() == "edit_" + targettable) {
          id = "/" + id + "/update";
        } else {
          id = "/save";
        }
        $("#tambah_" + targettable).val("");
        $("#btnSimpan_" + targettable)
          .attr("disabled", true)
          .html('<i class="fas fa-circle-notch fa-spin"></i> Processing...');
        var interval = null;
        var xhr = null;

        $.ajax({
          beforeSend: function (jqXHR, settings) {
            xhr = jqXHR; // ajax XmlHttpRequest
          },
          url: SITEURL + link + id,
          type: "POST",
          data: $("#" + targettable + "Form").serialize(),
          dataType: "json",
          success: function (data) {
            if (data.status == true) {
              $("#" + targettable + "Form").trigger("reset");
              $("#" + targettable + "Form .select2form")
                .val("")
                .trigger("change");
              Toast.fire({
                icon: "success",
                title: "Berhasil menyimpan data!",
              });
              $("#btnSimpan_" + targettable)
                .attr("disabled", false)
                .html("Simpan");
              if (btnToggle) {
                $("#" + btnToggle).show();
                $("html, body").animate(
                  {
                    scrollTop: $("#" + btnToggle).offset().top,
                  },
                  2000
                );
              } else {
                $("#" + targettable + "Modal").modal("hide");
                var oTable = $("#" + targettable + "Datatable").dataTable();
                var ajax_reload = $("#" + targettable + "Datatable").attr("ajax-reload-status");
                if (ajax_reload) {
                  oTable.api().ajax.reload();
                } else {
                  oTable.fnDraw(false);
                }
              }
              $("#" + targettable + "FormInfo").remove();
              if (data.callback != null) {
                return callBack(data);
              }
            } else if (data.error_form != null) {
              var info_errors = "";
              $.each(data.error_form, function (k, val) {
                info_errors += val.replace("_", " ") + "<br>";
              });
              Swal.fire("Error", "Gagal menyimpan data!<br>" + info_errors, "error");
              $("#btnSimpan_" + targettable)
                .attr("disabled", false)
                .html("Ulangi");
            } else {
              Swal.fire("Error", "Error menyimpan data!", "error");
              $("#btnSimpan_" + targettable)
                .attr("disabled", false)
                .html("Ulangi");
            }
          },
          error: function (xhr, status, error) {
            //data respon ada
            showError(status, xhr.status, error);
            $("#btnSimpan_" + targettable)
              .attr("disabled", false)
              .html("Ulangi");
          },
          complete: function (data) {
            //clear interval
            clearInterval(interval);
          },
        });

        interval = setInterval(function () {
          var isOnLine = navigator.onLine;
          if (isOnLine) {
            // online
          } else {
            xhr.abort();
          }
        }, 5000);
      },
      errorPlacement: function (error, element) {
        if (element.parent().hasClass("input-group")) {
          error.insertAfter(element.parent());
        } else {
          error.insertAfter(element);
        }
      },
    });
  }
}
//------------------------- END CRUD MODAL -----------------------------//

//------------------------- CRUD FORM --------------------------------//
function deleteConfirm(id, header_id, link, tipe, target, datatable = "", confirm_text = "") {
  if (confirm_text == "") {
    confirm_text = "Data akan dihapus";
  }
  $(document).off("focusin.modal");
  Swal.fire({
    title: "Apakah anda yakin?",
    text: confirm_text,
    input: "text",
    inputPlaceholder: "Alasan Hapus (min 3 karakter)",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "&nbsp;&nbsp; Ya  &nbsp;&nbsp;",
    cancelButtonText: "Tidak",
    allowOutsideClick: false,
    preConfirm: (alasan_hapus) => {
      if (alasan_hapus.length < 3) {
        Swal.showValidationMessage(`Alasan Hapus (min 3 karakter)!`);
      } else {
        return alasan_hapus;
      }
    },
  }).then((result) => {
    if (result.isConfirmed) {
      swal_wait("Mohon tunggu sebentar...");
      var alasan_hapus = result.value;
      $.ajax({
        type: "POST",
        url: SITEURL + link + "/delete",
        data: {
          id: id,
          header_id: header_id,
          alasan_hapus: alasan_hapus,
        },
        dataType: "json",
        success: function (data) {
          console.log(tipe);
          console.log(datatable);
          if (data.status == true) {
            Toast.fire({
              icon: "success",
              title: "Berhasil menghapus data!",
            });
            if (data.callback != null) {
              return callBack(data);
            }
            if (tipe == "menu") {
              loadMenu(target, 3000);
            }
            if (tipe == "id") {
              if (typeof header_id === "undefined") {
                header_id = "";
              }
              if (datatable == "") {
                $("#" + target + header_id + "_" + id).remove();
              } else {
                $("#" + datatable + "Datatable")
                  .dataTable()
                  .fnDeleteRow("#" + target + header_id + "_" + id);
                var oTable = $("#" + datatable + "Datatable").dataTable();
                var ajax_reload = $("#" + datatable + "Datatable").attr("ajax-reload-status");
                if (ajax_reload) {
                  oTable.api().ajax.reload();
                } else {
                  oTable.fnDraw(false);
                }
              }
            } else {
              loadContentHTML("#" + target, data);
            }
          } else if (data.error_form != null) {
            var info_errors = "";
            $.each(data.error_form, function (k, val) {
              info_errors += val.replace("_", " ") + "<br>";
            });
            Swal.fire("Error", "Gagal menghapus data!<br>" + info_errors, "error");
          } else {
            Swal.fire("Error", "Gagal menghapus data!", "error");
          }
        },
        error: function (xhr, status, error) {
          showError(status, xhr.status, error);
        },
      });
    }
  });
}

function deleteElement(menu, element, datatable = "", confirm_text = "") {
  $("body").on("click", ".delete-" + menu, function (event) {
    event.stopImmediatePropagation();
    var id = $(this).attr("id");
    var header_id = $(this).attr("header-id");
    return deleteConfirm(id, header_id, "/" + menu, "id", element, datatable, confirm_text);
  });
}

function deleteDataFast(id_sp, menu, element = "", datatable = "", confirm_text = "") {
  $("body").on("click", ".delete-" + menu, function (event) {
    event.stopImmediatePropagation();
    var id = $(this).attr("id");
    var header_id = $(this).attr("header-id");
    var tipe = "id";
    if (element == "") {
      tipe = "menu";
    } else if (element == "redirect") {
      tipe = "menu";
      element = datatable;
    }
    return deleteConfirm(id, header_id, "/delete-fast/" + id_sp, tipe, element, datatable, confirm_text);
  });
}

function saveForm(menu, target = "menu", id_form = "", redirect = "", reset = true) {
  notifFormOverlay(menu + id_form);
  if ($("#" + menu + id_form + "Form").length > 0) {
    $("#" + menu + id_form + "Form").validate({
      submitHandler: function (form) {
        $("#btn-simpan-" + menu + id_form)
          .attr("disabled", true)
          .html('<i class="fas fa-circle-notch fa-spin"></i> Processing...');
        var interval = null;
        var xhr = null;
        var link = menu.replace("input-", "");
        var header_id = $("#btn-simpan-" + menu + id_form).attr("header-id");
        if (typeof header_id === "undefined") {
          header_id = "";
        }
        $.ajax({
          beforeSend: function (jqXHR, settings) {
            xhr = jqXHR;
          },
          url: SITEURL + "/" + link + "/save",
          type: "POST",
          data: $("#" + menu + id_form + "Form").serialize() + "&header_id=" + header_id,
          dataType: "json",
          success: function (data) {
            if (data.status == true) {
              $("#" + menu + id_form + "FormInfo").remove();
              if (reset) {
                $("#" + menu + id_form + "Form").trigger("reset");
              }
              $("#btn-simpan-" + menu + id_form)
                .attr("disabled", false)
                .html("Simpan");
              Toast.fire({
                icon: "success",
                title: "Berhasil menyimpan data!",
              });
              $("#" + menu + id_form + "FormInfo").remove();
              if (data.callback != null) {
                return callBack(data);
              }
              if (redirect != "") {
                loadMenu(redirect, 3000);
              } else if (target == "menu") {
                loadMenu(menu, 3000);
              } else {
                loadData(link, target, id_form, header_id);
              }
            } else if (data.error_form != null) {
              var info_errors = "";
              $.each(data.error_form, function (k, val) {
                info_errors += val.replace("_", " ") + "<br>";
              });
              Swal.fire("Error", "Gagal menyimpan data!<br>" + info_errors, "error");
              $("#btn-simpan-" + menu + id_form)
                .attr("disabled", false)
                .html("Ulangi");
            } else {
              Swal.fire("Error", "Error menyimpan data!", "error");
              $("#btn-simpan-" + menu + id_form)
                .attr("disabled", false)
                .html("Ulangi");
            }
          },
          error: function (xhr, status, error) {
            showError(status, xhr.status, error);
            $("#btn-simpan-" + menu + id_form)
              .attr("disabled", false)
              .html("Ulangi");
          },
          complete: function (data) {
            clearInterval(interval);
          },
        });

        interval = setInterval(function () {
          var isOnLine = navigator.onLine;
          if (isOnLine) {
          } else {
            xhr.abort();
          }
        }, 5000);
      },
      errorPlacement: function (error, element) {
        if (element.parent().hasClass("input-group")) {
          error.insertAfter(element.parent());
        } else {
          error.insertAfter(element);
        }
      },
    });
  }
}

function saveElement(menu, target, id_form = "") {
  $("body").on("click", ".save-" + menu, function (event) {
    event.preventDefault();
    event.stopImmediatePropagation();
    var id = $(this).attr("id");
    var header_id = $(this).attr("header-id");
    if (typeof header_id === "undefined") {
      header_id = "";
    }
    swal_wait("Mohon tunggu sebentar...");
    $.post(SITEURL + "/" + menu + "/save", $("#" + menu + id_form + "Form" + header_id + "_" + id).serialize() + "&id=" + id + "&header_id=" + header_id, function (data) {
      if (data.status == true) {
        var id_latest = data.id;
        var header_id_latest = header_id;
        Toast.fire({
          icon: "success",
          title: "Berhasil menyimpan data!",
        });
        $("#" + menu + id_form + "Form" + header_id + "_" + id)
          .attr("id", menu + "Form" + header_id + "_" + id_latest)
          .attr("name", menu + "Form" + header_id + "_" + id_latest);
        $("#" + target + header_id + "_" + id + " .element-form").attr("id", id_latest);
        $("#" + target + header_id + "_" + id).attr("id", target + header_id + "_" + id_latest);
        if (data.header_id != null) {
          header_id_latest = data.header_id;
          $("#" + target + header_id + "_" + id + " .element-form").attr("header-id", header_id_latest);
        }
        if (data.callback != null) {
          callBack(data);
        }
      } else if (data.error_form != null) {
        var info_errors = "";
        $.each(data.error_form, function (k, val) {
          info_errors += val.replace("_", " ") + "<br>";
        });
        Swal.fire("Error", "Gagal menyimpan data!<br>" + info_errors, "error");
      } else {
        Swal.fire("Error", "Error menyimpan data!", "error");
      }
    }).fail(function (xhr, status, error) {
      showError(status, xhr.status, error);
    });
  });
}
function bindDataToForm(data) {
  for (const key in data) {
    if (!data.hasOwnProperty(key)) continue;

    let value = data[key];
    let $el = $('[name="' + key + '"], #' + key);

    if ($el.length) {
      if ($el.is(":checkbox")) {
        $el.prop("checked", value == "Y" || value == 1 || value === true);
      } else if ($el.is(":radio")) {
        $el.filter('[value="' + value + '"]').prop("checked", true);
      } else {
        $el.val(value);
      }
    }
  }
}
//------------------------- END CRUD FORM --------------------------------//

function loadImage(targettable, link) {
  $("body").on("click", ".load_image_" + targettable, function () {
    swal_wait("Mohon tunggu sebentar...");

    $(".invalid-feedback").removeClass("invalid-feedback").html("");
    $("label[class=error]").remove();
    //endreset
    var id = $(this).data("id");
    $.post(SITEURL + link + id + "/refresh", function (data) {
      swal.close();
      var getValue = [data];

      $.each(getValue, function (i) {
        $.each(this, function (key, value) {
          var tag_name = "";
          var type_input = "";
          try {
            tag_name = $("#" + targettable + "Form #" + key)[0].tagName.toLowerCase();
          } catch (err) {
            try {
              tag_name = $("#" + targettable + "Form [id*=" + key + "]")[0].tagName.toLowerCase();
              type_input = $("#" + targettable + "Form [id*=" + key + "]").attr("type");
            } catch (err) {
              console.log("element " + key + " not found");
            }
          }

          if (tag_name == "img") {
            $("#" + targettable + "Form #" + key).fadeOut();
            $("#" + targettable + "Form #" + key)
              .delay(200)
              .fadeIn();
            $("#" + targettable + "Form #" + key).attr("src", "data:image/png;base64, " + value);
          }
        });
      });

      return;
    }).fail(function (xhr, status, error) {
      showError(status, xhr.status, error);
    });
  });
}

function checkRequired(id_checkbox, id_target){
    $('#'+id_checkbox).on('change', function() {
        let target = $('#'+id_target);
        if ($(this).is(':checked')) {
            target.prop('required', true);
        } else {
            target.prop('required', false).val('').trigger('change');
        }
    });
}
function radioRequired(name_radio, id_target, value, id_target_show_hide = false){
    $('input[name="'+name_radio+'"]').on('change', function() {
        let target = $('#'+id_target);
        if ($(this).val() == value) {
            target.prop('required', true).val('').trigger('change');
            $('#'+id_target_show_hide).show();
        } else {
            target.prop('required', false).val('').trigger('change');
            $('#'+id_target_show_hide).hide();
        }
    });
}

//Event
$.fn.modal.Constructor.prototype._enforceFocus = function () {};
window.addEventListener("load", function () {
  var media_browser = $("#media_browser_id").val();
  var new_media_browser = localStorage.getItem("new_media_browser");
  if (new_media_browser == null) {
    localStorage.setItem("media_browser", media_browser);
    window.addEventListener("unload", function () {
      localStorage.removeItem("media_browser");
    });
  } else {
    if (data_media_browser != media_browser) {
      $("html").html("Halaman Expired");
      window.location.replace(SITEURL + "/info?status=expired");
    }
    return;
  }
});

document.addEventListener("visibilitychange", function (event) {
  media_load();
});

$(".readonly").keydown(function (e) {
  return false;
});

$(document).ready(function () {
  $("#modal-large-ui").on("hidden.bs.modal", function () {
    $("#svg-frame").remove();
  });

  $("#slimScrollNotifkiasi").slimscroll({
    size: "5px",
    height: "250px",
  });

  $("#slimScrollMenuForm").slimscroll({
    size: "5px",
    height: heightBarisForm,
  });

  $(".modal-dialog").draggable({
    handle: ".modal-header",
  });

  $(".modal-dialog").draggable({
    handle: ".modal-header",
  });

  setTimeout(function () {
    $("#info-device-id").removeClass("show");
  }, 4000);
});
