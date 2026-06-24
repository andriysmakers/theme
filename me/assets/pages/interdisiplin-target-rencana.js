var _gejala_mayor_subjektif = [];
var _gejala_mayor_objektif = [];
var _gejala_minor_subjektif = [];
var _gejala_minor_objektif = [];
var _penyebab_fisiologis = [];
var _penyebab_psikologis = [];
var _penyebab_situasional = [];
var _penyebab_umum = [];
var _kondisi_klinis_terkait = [];
var _faktor_risiko = [];
var NoID = 0;

function validateForm(form) {
    if (form.kode_diag_kep.value.length == 0) {
        alert('Diagnosa Keperawatan Tidak Boleh Kosong');
        return false;
    }

    if (form.target_qty.value.length == 0) {
        alert('Target Tidak Boleh Kosong');
        return false;
    }

}


function selDiagnosaKeperawatan(icd, diag) {
    _gejala_mayor_subjektif = [];
    _gejala_mayor_objektif = [];
    _gejala_minor_subjektif = [];
    _gejala_minor_objektif = [];
    _penyebab_fisiologis = [];
    _penyebab_psikologis = [];
    _penyebab_situasional = [];
    _penyebab_umum = [];
    _kondisi_klinis_terkait = [];
    _faktor_risiko = [];
    $("#diagnosaModal").modal('hide');
    $("#kode_diag_kep").val(icd);
    $("#nama_diag_kep").val(diag);
    $("#diagnosa_description").val("");
    $("#kondisi_klinis_terkait").html(spinner);
    $('#txt_kondisi_klinis_terkait').val("");
    $("#faktor_risiko").html(spinner);
    $('#txt_faktor_risiko').val("");
    $("#penyebab_umum").html(spinner);
    $("#penyebab_situasional").html(spinner);
    $("#penyebab_psikologis").html(spinner);
    $("#penyebab_fisiologis").html(spinner);
    $("#gejala_minor_subjektif").html(spinner);
    $("#gejala_minor_objektif").html(spinner);
    $("#gejala_mayor_subjektif").html(spinner);
    $("#gejala_mayor_objektif").html(spinner);
    $("#noc").html(spinner);
    $("#nic").html(spinner);

    $("#masalah").html(diag + ". Berhubungan Dengan (B.D) :  ");
    $.ajax({
        url: SITEURL + "/interdisiplin-diagnosa-keperawatan-detail",
        type: "POST",
        data: { kode_diag_kep: icd },
        dataType: "JSON",
        success: function(d) {
            var tr = "";
            var nic = "";
            var noc_id = "";
            var no = 0;
            if (d == '') {
                alert('Data Outcome dan Intervensi Tidak Ditemukan');
            };
            if (d.kondisi_klinis_terkait.length > 0) {
                var txt = "";
                var i = 0;
                $.each(d.kondisi_klinis_terkait, function(key, val) {
                    _kondisi_klinis_terkait.push({
                        id: val.id,
                        kode_diag_kep: val.kode_diag_kep,
                        kode_kondisi_klinis_terkait: val.kode_kondisi_klinis_terkait,
                        kondisi_klinis_terkait: val.kondisi_klinis_terkait,
                        selected: "v"
                    });
                    i++;
                    txt = txt + '         <div class="checkbox">';
                    txt = txt + '	            <label>';
                    txt = txt + '	            <input type="checkbox" checked="checked"  style="opacity:0;" class="add_kondisi_klinis_terkait" value="' + key + '">';
                    txt = txt + '               ' + i + '. ' + val.kondisi_klinis_terkait;
                    txt = txt + '	            </label>';
                    txt = txt + '         </div>';
                });
                $("#kondisi_klinis_terkait").html(txt);
                $('#txt_kondisi_klinis_terkait').val(JSON.stringify(_kondisi_klinis_terkait));
            } else {
                $("#kondisi_klinis_terkait").html("");
            }

            if (d.kep_m_diagnosa_faktor_risiko.length > 0) {
                var txt = "";
                var i = 0;
                $.each(d.kep_m_diagnosa_faktor_risiko, function(key, val) {
                    _faktor_risiko.push({
                        id: val.id,
                        kode_diag_kep: val.kode_diag_kep,
                        kode_faktor_risiko: val.kode_faktor_risiko,
                        faktor_risiko: val.faktor_risiko,
                        selected: "-"
                    });
                    i++;
                    txt = txt + '         <div class="checkbox">';
                    txt = txt + '	            <label>';
                    txt = txt + '	            <input type="checkbox" class="add_faktor_risiko" value="' + key + '">';
                    txt = txt + '               ' + i + '. ' + val.faktor_risiko;
                    txt = txt + '	            </label>';
                    txt = txt + '         </div>';
                });
                $("#faktor_risiko").html(txt);
                $('#txt_faktor_risiko').val(JSON.stringify(_faktor_risiko));
            } else {
                $("#faktor_risiko").html("");
            }
            if (d.penyebab_umum.length > 0) {
                var txt = "";
                $.each(d.penyebab_umum, function(key, val) {
                    _penyebab_umum.push({
                        id: val.id,
                        kode_diag_kep: val.kode_diag_kep,
                        kode_penyebab: val.kode_penyebab,
                        jenis_penyebab: val.jenis_penyebab,
                        penyebab: val.penyebab,
                        selected: "-"
                    });
                    txt = txt + '         <div class="checkbox">';
                    txt = txt + '	            <label>';
                    txt = txt + '	            <input type="checkbox" class="add_penyebab_umum" value="' + key + '">';
                    txt = txt + '               ' + val.penyebab;
                    txt = txt + '	            </label>';
                    txt = txt + '         </div>';
                });
                $("#penyebab_umum").html(txt);
            } else {
                $("#penyebab_umum").html("");
            }
            if (d.penyebab_situasional.length > 0) {
                var txt = "";
                $.each(d.penyebab_situasional, function(key, val) {
                    _penyebab_situasional.push({
                        id: val.id,
                        kode_diag_kep: val.kode_diag_kep,
                        kode_penyebab: val.kode_penyebab,
                        jenis_penyebab: val.jenis_penyebab,
                        penyebab: val.penyebab,
                        selected: "-"
                    });
                    txt = txt + '         <div class="checkbox">';
                    txt = txt + '	            <label>';
                    txt = txt + '	            <input type="checkbox" class="add_penyebab_situasional" value="' + key + '">';
                    txt = txt + '               ' + val.penyebab;
                    txt = txt + '	            </label>';
                    txt = txt + '         </div>';
                });
                $("#penyebab_situasional").html(txt);
            } else {
                $("#penyebab_situasional").html("");
            }
            if (d.penyebab_psikologis.length > 0) {
                var txt = "";
                $.each(d.penyebab_psikologis, function(key, val) {
                    _penyebab_psikologis.push({
                        id: val.id,
                        kode_diag_kep: val.kode_diag_kep,
                        kode_penyebab: val.kode_penyebab,
                        jenis_penyebab: val.jenis_penyebab,
                        penyebab: val.penyebab,
                        selected: "-"
                    });
                    txt = txt + '         <div class="checkbox">';
                    txt = txt + '	            <label>';
                    txt = txt + '	            <input type="checkbox" class="add_penyebab_psikologis" value="' + key + '">';
                    txt = txt + '               ' + val.penyebab;
                    txt = txt + '	            </label>';
                    txt = txt + '         </div>';
                });
                $("#penyebab_psikologis").html(txt);
            } else {
                $("#penyebab_psikologis").html("");
            }
            if (d.penyebab_fisiologis.length > 0) {
                var txt = "";
                $.each(d.penyebab_fisiologis, function(key, val) {
                    _penyebab_fisiologis.push({
                        id: val.id,
                        kode_diag_kep: val.kode_diag_kep,
                        kode_penyebab: val.kode_penyebab,
                        jenis_penyebab: val.jenis_penyebab,
                        penyebab: val.penyebab,
                        selected: "-"
                    });
                    txt = txt + '         <div class="checkbox">';
                    txt = txt + '	            <label>';
                    txt = txt + '	            <input type="checkbox" class="add_penyebab_fisiologis" value="' + key + '">';
                    txt = txt + '               ' + val.penyebab;
                    txt = txt + '	            </label>';
                    txt = txt + '         </div>';
                });
                $("#penyebab_fisiologis").html(txt);
            } else {
                $("#penyebab_fisiologis").html("");
            }


            if (d.gejala_minor_subjektif.length > 0) {
                var txt = "";
                $.each(d.gejala_minor_subjektif, function(key, val) {
                    _gejala_minor_subjektif.push({
                        id: val.id,
                        kode_diag_kep: val.kode_diag_kep,
                        kode_gejala_minor: val.kode_gejala_minor,
                        jenis_gejala_minor: val.jenis_gejala_minor,
                        gejala_minor: val.gejala_minor,
                        selected: "-"
                    });
                    txt = txt + '         <div class="checkbox">';
                    txt = txt + '	            <label>';
                    txt = txt + '	            <input type="checkbox" class="add_gejala_minor_subjektif" value="' + key + '">';
                    txt = txt + '               ' + val.gejala_minor;
                    txt = txt + '	            </label>';
                    txt = txt + '         </div>';
                });
                $("#gejala_minor_subjektif").html(txt);
            } else {
                $("#gejala_minor_subjektif").html("");
            }
            if (d.gejala_minor_objektif.length > 0) {
                var txt = "";
                $.each(d.gejala_minor_objektif, function(key, val) {
                    _gejala_minor_objektif.push({
                        id: val.id,
                        kode_diag_kep: val.kode_diag_kep,
                        kode_gejala_minor: val.kode_gejala_minor,
                        jenis_gejala_minor: val.jenis_gejala_minor,
                        gejala_minor: val.gejala_minor,
                        selected: "-"
                    });
                    txt = txt + '         <div class="checkbox">';
                    txt = txt + '	            <label>';
                    txt = txt + '	            <input type="checkbox" class="add_gejala_minor_objektif" value="' + key + '">';
                    txt = txt + '               ' + val.gejala_minor;
                    txt = txt + '	            </label>';
                    txt = txt + '         </div>';
                });
                $("#gejala_minor_objektif").html(txt);
            } else {
                $("#gejala_minor_objektif").html("");
            }

            if (d.gejala_mayor_subjektif.length > 0) {
                var txt = "";
                $.each(d.gejala_mayor_subjektif, function(key, val) {
                    _gejala_mayor_subjektif.push({
                        id: val.id,
                        kode_diag_kep: val.kode_diag_kep,
                        kode_gejala_mayor: val.kode_gejala_mayor,
                        jenis_gejala_mayor: val.jenis_gejala_mayor,
                        gejala_mayor: val.gejala_mayor,
                        selected: "-"
                    });
                    txt = txt + '         <div class="checkbox">';
                    txt = txt + '	            <label>';
                    txt = txt + '	            <input type="checkbox" class="add_gejala_mayor_subjektif" value="' + key + '">';
                    txt = txt + '               ' + val.gejala_mayor;
                    txt = txt + '	            </label>';
                    txt = txt + '         </div>';
                });
                $("#gejala_mayor_subjektif").html(txt);
            } else {
                $("#gejala_mayor_subjektif").html("");
            }
            console.log(gejala_mayor_objektif);
            if (d.gejala_mayor_objektif.length > 0) {
                var txt = "";
                $.each(d.gejala_mayor_objektif, function(key, val) {
                    _gejala_mayor_objektif.push({
                        id: val.id,
                        kode_diag_kep: val.kode_diag_kep,
                        kode_gejala_mayor: val.kode_gejala_mayor,
                        jenis_gejala_mayor: val.jenis_gejala_mayor,
                        gejala_mayor: val.gejala_mayor,
                        selected: "-"
                    });
                    txt = txt + '         <div class="checkbox">';
                    txt = txt + '	            <label>';
                    txt = txt + '	            <input type="checkbox" class="add_gejala_mayor_objektif" value="' + key + '">';
                    txt = txt + '               ' + val.gejala_mayor;
                    txt = txt + '	            </label>';
                    txt = txt + '         </div>';

                });
                $("#gejala_mayor_objektif").html(txt);
            } else {
                $("#gejala_mayor_objektif").html("");
            }

            $.each(d.SLKI, function(key, value) {
                var noc_nama = "<font color=\"blue\">" + value.noc_nama + "</font>";
                if (value.jenis_luaran == "luaran_utama") {
                    noc_nama = "<font color=\"green\">" + value.noc_nama + "</font>";
                }
                if (value.noc_id != noc_id) {
                    NoID++;
                    _DataKriteria = [];
                    $.each(value.SLKI_kriteria_hasil, function(key, val) {
                        _DataKriteria.push({
                            id: val.id,
                            kode_SLKI: val.kode_SLKI,
                            kode_kriteria: val.kode_kriteria,
                            kriteria: val.kriteria,
                            hasil: val.hasil,
                            selected: "-",
                            skor: "5",
                            skor_sekarang: "0",
                            hasil_sekarang: "0"
                        });
                    });

                    var ArrayDataKriteria = JSON.stringify(_DataKriteria);
                    var kriteria_encode = Base64.encode(ArrayDataKriteria);

                    if (tr.length > 0) {
                        tr = tr + "</div>";
                    }
                    tr = tr + "<div class=\"checkbox\">";
                    tr = tr + "    <label>";
                    tr = tr + "        <input type=\"hidden\" name=\"tindakan[" + no + "][tindakan_display]\" value=\"\">";
                    tr = tr + "      <input type=\"hidden\" name=\"tindakan[" + no + "][tindakan]\" value=\"\">";
                    tr = tr + "        <input type=\"hidden\" name=\"noc[" + no + "][noc_display]\" value=\"" + value.noc_nama + "\">";
                    tr = tr + "        <input type=\"checkbox\" class=\"oke\" placeholder=\"" + NoID + "\" name=\"noc[" + no + "][noc]\" value=\"" + value.noc_id + "\">";
                    tr = tr + "        <i class='fas fa-arrow-circle-right'></i> " + noc_nama;
                    tr = tr + "    </label>";
                    tr = tr + "</div>";

                    tr = tr + "<div id=\"div_id_" + NoID + "\" style=\"display:none;\">";
                    tr = tr + "<ul type=\"none\">";
                    tr = tr + "    <li>";
                    tr = tr + "                    <input type=\"hidden\" id=\"div_id_nic_data_array_" + NoID + "\" name=\"kriteria_hasil[" + no + "]\" value=\"\">";
                    tr = tr + "                    <input type=\"hidden\" id=\"div_id_nic_display_" + NoID + "\" name=\"noc[" + no + "][nic_display_slki]\" value=\"\">";
                    tr = tr + "                    <i class='fa fa-thumb-tack'></i> <span id=\"div_id_nic_description_" + NoID + "\">Setelah dilakukan tindakan keperawatan selama <span id=\"div_id_nic_waktu_target_" + NoID + "\"><b>Target Waktu di Atas</b></span>, maka <b>" + value.noc_nama + " - " + value.expektasi + "</b> dengan kriteria hasil : <span id=\"div_id_skor_" + NoID + "\"></span></span> <br /><b><button type=\"button\" class=\"btn btn-block btn-default btn-xs\" onclick=\"skoring('" + NoID + "', '" + kriteria_encode + "')\">Skor Kriteria</button></b>";

                    tr = tr + "                    <input type=\"hidden\" name=\"[" + no + "][nic_display]\" value=\"\">"; //TODO
                    tr = tr + "                    <input type=\"checkbox\" style=\"opacity:0; position:absolute; left:9999px;\" class=\"nic_" + NoID + "\" name=\"nic[" + no + "][nic]\" value=\"\">";

                    tr = tr + "    </li>";
                    tr = tr + "</ul>";

                    noc_id = value.noc_id;
                }
                no++;
            });

            $.each(d.SIKI, function(key, value) {
                //<font color=\"green\"></font>jenis_intervensi
                var nic_nama = "<font color=\"blue\">" + value.nic_nama + "</font>";
                if (value.jenis_intervensi == "intervensi_utama") {
                    nic_nama = "<font color=\"green\">" + value.nic_nama + "</font>";
                }
                NoID++;
                nic = nic + "        <input type=\"hidden\" name=\"tindakan[" + no + "][tindakan]\" value=\"\">";
                nic = nic + "        <input type=\"hidden\" name=\"tindakan[" + no + "][tindakan_display]\" value=\"\">";
                nic = nic + "        <input type=\"hidden\" name=\"noc[" + no + "][noc_display]\" value=\"\">";
                nic = nic + "        <input type=\"hidden\" name=\"noc[" + no + "][noc]\" value=\"\">";

                // tr = tr + "          <input type=\"hidden\" id=\"div_id_nic_data_array_" + NoID + "\" name=\"kriteria_hasil[" + no + "]\" value=\"\">"; //TODO digunakan atau tidak
                nic = nic + "        <input type=\"hidden\" id=\"div_id_nic_display_" + NoID + "\" name=\"noc[" + no + "][nic_display_slki]\" value=\"\">";
                nic = nic + "         <div class=\"checkbox\">";
                nic = nic + "             <label>";
                nic = nic + "                    <input type=\"hidden\" name=\"[" + no + "][nic_display]\" value=\"" + value.nic_nama + "\">"; //TODO
                //nic = nic + "                    <input type=\"checkbox\" class=\"nic_" + NoID + "\" name=\"[" + no + "][nic]\" value=\"" + value.nic_id + "\">";//TODO
                nic = nic + "                    <input type=\"checkbox\" class=\"oke_wae\" placeholder=\"" + NoID + "\" name=\"nic[" + no + "][nic]\" value=\"" + value.nic_id + "\">";
                nic = nic + "                    <i class='fa fa-thumb-tack'></i> " + nic_nama;
                nic = nic + "            </label>";
                nic = nic + "         </div>";

                nic = nic + "<div id=\"div_id_" + NoID + "\" style=\"display:none;\">";
                $.each(value.SIKI_tindakan, function(key, val) {
                    no++;
                    nic = nic + "<ul type=\"none\">";
                    nic = nic + "    <li>";
                    nic = nic + "         <div class=\"checkbox\">";
                    nic = nic + "             <label>";
                    nic = nic + "                   <input type=\"hidden\" name=\"noc[" + no + "][noc_display]\" value=\"\">";
                    nic = nic + "                   <input type=\"hidden\" name=\"noc[" + no + "][noc]\" value=\"\">";
                    // nic = nic + "                   <input type=\"hidden\" name=\"kriteria_hasil[" + no + "]\" value=\"\">"; //TODO
                    nic = nic + "                   <input type=\"hidden\" name=\"noc[" + no + "][nic_display_slki]\" value=\"\">";
                    nic = nic + "                   <input type=\"hidden\" name=\"[" + no + "][nic_display]\" value=\"\">"; //TODO
                    nic = nic + "                   <input type=\"hidden\"  name=\"nic[" + no + "][nic]\" value=\"\">";
                    nic = nic + "                    <input type=\"hidden\" name=\"tindakan[" + no + "][tindakan_display]\" value=\"" + val.tindakan + "\">";
                    nic = nic + "                    <input type=\"checkbox\" class=\"tindakan_" + NoID + "\" id=\"tindakan_id_" + val.id + "\" name=\"tindakan[" + no + "][tindakan]\" value=\"" + value.nic_id + "|" + val.id + "\">";
                    nic = nic + "                    " + val.tindakan;
                    nic = nic + "            </label>";
                    nic = nic + "         </div>";
                    nic = nic + "    </li>";
                    nic = nic + "</ul>";
                });
                no++;
                nic = nic + "<ul type=\"none\">";
                nic = nic + "    <li>";
                nic = nic + "         <div class=\"checkbox\">";
                nic = nic + "             <label>";
                nic = nic + "                   <input type=\"hidden\" name=\"noc[" + no + "][noc_display]\" value=\"\">";
                nic = nic + "                   <input type=\"hidden\" name=\"noc[" + no + "][noc]\" value=\"\">";
                // nic = nic + "                   <input type=\"hidden\" name=\"kriteria_hasil[" + no + "]\" value=\"\">"; //TODO
                nic = nic + "                   <input type=\"hidden\" name=\"noc[" + no + "][nic_display_slki]\" value=\"\">";
                nic = nic + "                   <input type=\"hidden\" name=\"[" + no + "][nic_display]\" value=\"\">"; //TODO
                nic = nic + "                   <input type=\"hidden\"  name=\"nic[" + no + "][nic]\" value=\"\">";
                nic = nic + "                    <input type=\"checkbox\" class=\"tindakan_" + NoID + "\" id=\"tindakan_id_freetext" + value.nic_id + "\" name=\"tindakan[" + no + "][tindakan]\" value=\"" + value.nic_id + "|0\">";
                nic = nic + "                    " + "<input type=\"text\" name=\"tindakan[" + no + "][tindakan_display]\" value=\"\" class=\"form-control\"\ placeholder=\"Tindakan Freetext\">";
                nic = nic + "            </label>";
                nic = nic + "         </div>";
                nic = nic + "    </li>";
                nic = nic + "</ul>";
                nic = nic + "</div>";

                no++;
            });



            tr = tr + "</div>";
            $("#noc").html(tr);
            $("#nic").html(nic);
        },
        error: function() {
            alert("error");
        }
    });
}

$(document).ready(function() {
    $('.trigger').popover({
        html: true,
        title: function() {
            return $(this).parent().find('.head').html();
        },
        content: function() {
            return $(this).parent().find('.content').html();
        }
    });

    $(function() {
        $('input:radio[name="noc"]').change(function() {
            alert("pilih");
        });
    });

    $('body').on('change', ".oke", function() {
        var target_qty = $("#target_qty").val();
        var target_satuan = $("#target_satuan").val();
        if (target_qty.length == 0 || target_satuan.length == 0) {
            alert("Harap untuk memilih target waktu !");

            $(this).attr('checked', false);

            return false;
        }

        if ($(this).prop('checked') == true) {
            var id = $(this).attr('placeholder');
            $("#div_id_" + id).show("slow");
            $("#div_id_nic_display_" + id).val($("#div_id_nic_description_" + id).html().replace(/</g, '&lt;').replace(/>/g, '&gt;'));
        } else {
            var id = $(this).attr('placeholder');
            $("#div_id_" + id).hide("slow");
            $('.nic_' + id).attr('checked', false);

        }
    });

    $('body').on('change', ".oke_wae", function() {
        if ($(this).prop('checked') == true) {
            var id = $(this).attr('placeholder');
            $("#div_id_" + id).show("slow");
        } else {
            var id = $(this).attr('placeholder');
            $("#div_id_" + id).hide("slow");
            $('.tindakan_' + id).attr('checked', false);

        }
    });
});