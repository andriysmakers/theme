jQuery.extend(jQuery.validator.messages, {
    required: "Baris ini harus diisi.",
    remote: "Perbaiki baris ini.",
    email: "Harap masukkan Email yang benar.",
    url: "Harap masukkan URL yang benar.",
    date: "Harap masukkan Tanggal yang benar.",
    dateISO: "Harap masukkan Tanggal yang benar (ISO).",
    number: "Harap masukkan Angka yang benar.",
    digits: "Harap masukkan hanya angka.",
    creditcard: "Harap masukan nomor kartu kredit yang sah.",
    equalTo: "Silakan masukkan nilai yang sama lagi.",
    accept: "Harap masukkan nilai dengan ekstensi yang valid.",
    maxlength: jQuery.validator.format("Harap masukkan tidak lebih dari {0} karakter."),
    minlength: jQuery.validator.format("Harap masukkan minimal {0} karakter."),
    rangelength: jQuery.validator.format("Harap masukkan nilai antara {0} sd {1} karakter."),
    range: jQuery.validator.format("Harap masukkan nilai antara {0} sd {1}."),
    max: jQuery.validator.format("Harap masukkan nilai yang kurang dari atau sama dengan {0}."),
    min: jQuery.validator.format("Harap masukkan nilai yang lebih besar dari atau sama dengan {0}.")
});