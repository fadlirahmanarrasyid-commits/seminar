const users={admin:{password:'admin123',role:'admin',name:'Administrator',initials:'AD'},penguji:{password:'penguji123',role:'penguji',name:'Fadli Rahman, S.Pd.',initials:'FR'}};
const students=[
  {
    "id": "1",
    "name": "ASRA PUTRA",
    "nis": "",
    "kelas": "—",
    "school": "PT. Maju Kalimantan Hadapan",
    "date": "08 Desember 2026",
    "day": "Selasa, 08 Desember 2026",
    "time": "08.00 - 08.20",
    "duration": 20,
    "supervisor": "F.X. Puji Santoso Muga, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "2",
    "name": "FERDI YUNANDAR",
    "nis": "",
    "kelas": "—",
    "school": "PT. Maju Kalimantan Hadapan",
    "date": "08 Desember 2026",
    "day": "Selasa, 08 Desember 2026",
    "time": "08.20 - 08.40",
    "duration": 20,
    "supervisor": "F.X. Puji Santoso Muga, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "3",
    "name": "DENI FHAULA ZHAKY",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Setia Mandiri",
    "date": "08 Desember 2026",
    "day": "Selasa, 08 Desember 2026",
    "time": "08.40 - 09.00",
    "duration": 20,
    "supervisor": "F.X. Puji Santoso Muga, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "4",
    "name": "MUHAMMAD BRYAN",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Setia Mandiri",
    "date": "08 Desember 2026",
    "day": "Selasa, 08 Desember 2026",
    "time": "09.00 - 09.20",
    "duration": 20,
    "supervisor": "F.X. Puji Santoso Muga, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "5",
    "name": "MUHAMMAD REHAN ADITYA",
    "nis": "",
    "kelas": "—",
    "school": "PT. Trasindo Mega Tama",
    "date": "08 Desember 2026",
    "day": "Selasa, 08 Desember 2026",
    "time": "09.30 - 09.50",
    "duration": 20,
    "supervisor": "Suharti, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "6",
    "name": "ASRA PUTRA ARIF ARDI",
    "nis": "",
    "kelas": "—",
    "school": "PT. Trasindo Mega Tama",
    "date": "08 Desember 2026",
    "day": "Selasa, 08 Desember 2026",
    "time": "09.50 - 10.10",
    "duration": 20,
    "supervisor": "Suharti, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "7",
    "name": "I MADE JULIANA SAPUTRA",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Rizky Utama",
    "date": "08 Desember 2026",
    "day": "Selasa, 08 Desember 2026",
    "time": "10.10 - 10.30",
    "duration": 20,
    "supervisor": "Suharti, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "8",
    "name": "ANDRA SYAH PUTRA ABI FATAH",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Rizky Utama",
    "date": "08 Desember 2026",
    "day": "Selasa, 08 Desember 2026",
    "time": "10.30 - 10.50",
    "duration": 20,
    "supervisor": "Suharti, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "9",
    "name": "DAFA HABIBURAHMAN",
    "nis": "",
    "kelas": "—",
    "school": "PT. Putra Bangun Persada",
    "date": "08 Desember 2026",
    "day": "Selasa, 08 Desember 2026",
    "time": "11.00 - 11.20",
    "duration": 20,
    "supervisor": "Endang Subarna, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "10",
    "name": "MADE AGIL SADARMA",
    "nis": "",
    "kelas": "—",
    "school": "PT. Nala Palma Cadadusa",
    "date": "08 Desember 2026",
    "day": "Selasa, 08 Desember 2026",
    "time": "11.20 - 11.40",
    "duration": 20,
    "supervisor": "Endang Subarna, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "11",
    "name": "DANI SETIAWAN",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Sahabat Otomotif",
    "date": "08 Desember 2026",
    "day": "Selasa, 08 Desember 2026",
    "time": "11.40 - 12.00",
    "duration": 20,
    "supervisor": "Endang Subarna, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "12",
    "name": "BAGAS ANDRIAN",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Sahabat Otomotif",
    "date": "08 Desember 2026",
    "day": "Selasa, 08 Desember 2026",
    "time": "12.00 - 12.20",
    "duration": 20,
    "supervisor": "Endang Subarna, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "13",
    "name": "CANDRA WINATA",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Bayu Satria",
    "date": "08 Desember 2026",
    "day": "Selasa, 08 Desember 2026",
    "time": "13.30 - 13.50",
    "duration": 20,
    "supervisor": "Diah Ayu Permatasari, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "14",
    "name": "RADITIA EZHAR NUR WALFA",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Rizky Utama",
    "date": "08 Desember 2026",
    "day": "Selasa, 08 Desember 2026",
    "time": "13.50 - 14.10",
    "duration": 20,
    "supervisor": "Diah Ayu Permatasari, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "15",
    "name": "HAFIDZ RAFI RABANI",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Sahabat Otomotif",
    "date": "08 Desember 2026",
    "day": "Selasa, 08 Desember 2026",
    "time": "14.10 - 14.30",
    "duration": 20,
    "supervisor": "Diah Ayu Permatasari, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "16",
    "name": "VALENTINO ROSSI MEDI RAMADHAN",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Sahabat Otomotif",
    "date": "08 Desember 2026",
    "day": "Selasa, 08 Desember 2026",
    "time": "14.30 - 14.50",
    "duration": 20,
    "supervisor": "Diah Ayu Permatasari, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "17",
    "name": "AHMAD RAMADAN",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Akbar",
    "date": "09 Desember 2026",
    "day": "Rabu, 09 Desember 2026",
    "time": "08.00 - 08.20",
    "duration": 20,
    "supervisor": "Mailiza Hidayati, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "18",
    "name": "ARGA MAULANA YUDIFA",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Akbar",
    "date": "09 Desember 2026",
    "day": "Rabu, 09 Desember 2026",
    "time": "08.20 - 08.40",
    "duration": 20,
    "supervisor": "Mailiza Hidayati, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "19",
    "name": "ANDHIKA PRATAMA",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Akbar",
    "date": "09 Desember 2026",
    "day": "Rabu, 09 Desember 2026",
    "time": "08.40 - 09.00",
    "duration": 20,
    "supervisor": "Mailiza Hidayati, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "20",
    "name": "RISKY SAPUTRA",
    "nis": "",
    "kelas": "—",
    "school": "PT. Mitra Andalan Globalindo",
    "date": "09 Desember 2026",
    "day": "Rabu, 09 Desember 2026",
    "time": "09.30 - 09.50",
    "duration": 20,
    "supervisor": "Nana Pujiasih, S.T.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "21",
    "name": "YOGA SETYAWAN",
    "nis": "",
    "kelas": "—",
    "school": "PT. Mitra Andalan Globalindo",
    "date": "09 Desember 2026",
    "day": "Rabu, 09 Desember 2026",
    "time": "09.50 - 10.10",
    "duration": 20,
    "supervisor": "Nana Pujiasih, S.T.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "22",
    "name": "KHAISAR RAYA PRATAMA",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Akurat",
    "date": "09 Desember 2026",
    "day": "Rabu, 09 Desember 2026",
    "time": "10.10 - 10.30",
    "duration": 20,
    "supervisor": "Nana Pujiasih, S.T.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "23",
    "name": "COQY MARWANTO SYAFII",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Akurat",
    "date": "09 Desember 2026",
    "day": "Rabu, 09 Desember 2026",
    "time": "10.30 - 10.50",
    "duration": 20,
    "supervisor": "Nana Pujiasih, S.T.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "24",
    "name": "MUHAMMAD ALVIN KURNIAWAN",
    "nis": "",
    "kelas": "—",
    "school": "PT. Putra Bangun",
    "date": "09 Desember 2026",
    "day": "Rabu, 09 Desember 2026",
    "time": "11.00 - 11.20",
    "duration": 20,
    "supervisor": "Miftakhul Fachri D.J., S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "25",
    "name": "SYAHRIZAL AHMAD RIFAT",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Akurat",
    "date": "09 Desember 2026",
    "day": "Rabu, 09 Desember 2026",
    "time": "11.20 - 11.40",
    "duration": 20,
    "supervisor": "Miftakhul Fachri D.J., S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "26",
    "name": "APRI FARENTO DEPUTRA SAN",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Akurat",
    "date": "09 Desember 2026",
    "day": "Rabu, 09 Desember 2026",
    "time": "11.40 - 12.00",
    "duration": 20,
    "supervisor": "Miftakhul Fachri D.J., S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "27",
    "name": "ABDISHA TOTI M.",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Akurat",
    "date": "09 Desember 2026",
    "day": "Rabu, 09 Desember 2026",
    "time": "12.00 - 12.20",
    "duration": 20,
    "supervisor": "Miftakhul Fachri D.J., S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "28",
    "name": "GUSTIAN VERGY RAHAYU",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Pak Robi",
    "date": "09 Desember 2026",
    "day": "Rabu, 09 Desember 2026",
    "time": "13.30 - 13.50",
    "duration": 20,
    "supervisor": "Tsania Puspita Muziany, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "29",
    "name": "ARIL IKSAN ASARI",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Pak Robi",
    "date": "09 Desember 2026",
    "day": "Rabu, 09 Desember 2026",
    "time": "13.50 - 14.10",
    "duration": 20,
    "supervisor": "Tsania Puspita Muziany, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "30",
    "name": "JOVA CHRISTY NATALIA",
    "nis": "",
    "kelas": "—",
    "school": "PT. Agrojaya Tirta Kencana",
    "date": "09 Desember 2026",
    "day": "Rabu, 09 Desember 2026",
    "time": "14.10 - 14.30",
    "duration": 20,
    "supervisor": "Tsania Puspita Muziany, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "31",
    "name": "ADI SAPUTRA",
    "nis": "",
    "kelas": "—",
    "school": "PT. Agrojaya Tirta Kencana",
    "date": "09 Desember 2026",
    "day": "Rabu, 09 Desember 2026",
    "time": "14.30 - 14.50",
    "duration": 20,
    "supervisor": "Tsania Puspita Muziany, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "32",
    "name": "AVRILIA ARYANI",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Borneo Jasa Teknik",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "08.00 - 08.20",
    "duration": 20,
    "supervisor": "Hasriati, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "33",
    "name": "SHEREN FEBRIANA",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Borneo Jasa Teknik",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "08.20 - 08.40",
    "duration": 20,
    "supervisor": "Hasriati, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "34",
    "name": "WIDAD KUNCORO",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Akbar",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "08.40 - 09.00",
    "duration": 20,
    "supervisor": "Hasriati, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "35",
    "name": "MUHAMMAD HAFID",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Akbar",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "09.00 - 09.20",
    "duration": 20,
    "supervisor": "Hasriati, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "36",
    "name": "AHMAD YOGA FRATAMA",
    "nis": "",
    "kelas": "—",
    "school": "PT. Sahbana Energi Persada",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "09.30 - 09.50",
    "duration": 20,
    "supervisor": "Septiana Indah Pranita, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "37",
    "name": "FAISAL AKBAR",
    "nis": "",
    "kelas": "—",
    "school": "PT. Sahbana Energi Persada",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "09.50 - 10.10",
    "duration": 20,
    "supervisor": "Septiana Indah Pranita, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "38",
    "name": "FAIRUZ SAID MARZUKI",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Las Mulya",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "10.10 - 10.30",
    "duration": 20,
    "supervisor": "Septiana Indah Pranita, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "39",
    "name": "MUHAMMAD HERDILIANSYAH",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Las Mulya",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "10.30 - 10.50",
    "duration": 20,
    "supervisor": "Septiana Indah Pranita, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "40",
    "name": "LUTFI ANGGARA",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Mitra Jaya Makmur",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "11.00 - 11.20",
    "duration": 20,
    "supervisor": "Komala Sari, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "41",
    "name": "RIYAN ISMAIL",
    "nis": "",
    "kelas": "—",
    "school": "PT. Sawit Sukses Sejahtera",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "11.20 - 11.40",
    "duration": 20,
    "supervisor": "Komala Sari, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "42",
    "name": "M. ARIANSYAH S.",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Pak Nok",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "11.40 - 12.00",
    "duration": 20,
    "supervisor": "Komala Sari, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "43",
    "name": "DENNIS YURIANSYAH",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Pak Nok",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "12.00 - 12.20",
    "duration": 20,
    "supervisor": "Komala Sari, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "44",
    "name": "MUHAMMAD ZAKI SAPUTRA",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Jaiz",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "13.30 - 13.50",
    "duration": 20,
    "supervisor": "Risa Kurnia, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "45",
    "name": "GILANG",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Nadia Sonia",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "13.50 - 14.10",
    "duration": 20,
    "supervisor": "Risa Kurnia, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "46",
    "name": "AFRIZAL SAPUTRA",
    "nis": "",
    "kelas": "—",
    "school": "PT. Serba Mulia Auto Daihatsu",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "14.10 - 14.30",
    "duration": 20,
    "supervisor": "Risa Kurnia, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "47",
    "name": "MUHAMMAD WILDAN SAFIRU",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Dua Saudara",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "14.30 - 14.50",
    "duration": 20,
    "supervisor": "Fadli Rahman, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "48",
    "name": "BAIM SETIAWAN",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Dua Saudara",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "14.50 - 15.10",
    "duration": 20,
    "supervisor": "Fadli Rahman, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "REVISI: Dipisah 20 menit"
  },
  {
    "id": "49",
    "name": "OJY ADITYA",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Dua Saudara",
    "date": "10 Desember 2026",
    "day": "Kamis, 10 Desember 2026",
    "time": "15.10 - 15.30",
    "duration": 20,
    "supervisor": "Fadli Rahman, S.Pd.",
    "examiner": "Hari Mulyana, S.T.",
    "status": "pending",
    "score": null,
    "note": "REVISI: Slot tambahan 20 menit"
  },
  {
    "id": "50",
    "name": "ALVIN DAVANA F.",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Tiga Jaya Mobil",
    "date": "11 Desember 2026",
    "day": "Jumat, 11 Desember 2026",
    "time": "08.00 - 08.20",
    "duration": 20,
    "supervisor": "Yeni Tusia Dewi, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "51",
    "name": "ARYA DWIKA ANANDA",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Tiga Jaya Mobil",
    "date": "11 Desember 2026",
    "day": "Jumat, 11 Desember 2026",
    "time": "08.20 - 08.40",
    "duration": 20,
    "supervisor": "Yeni Tusia Dewi, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "52",
    "name": "DERI PRADANI",
    "nis": "",
    "kelas": "—",
    "school": "PT. Trasindo Mega Tama",
    "date": "11 Desember 2026",
    "day": "Jumat, 11 Desember 2026",
    "time": "08.40 - 09.00",
    "duration": 20,
    "supervisor": "Yeni Tusia Dewi, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "53",
    "name": "RITWAN",
    "nis": "",
    "kelas": "—",
    "school": "PT. Trasindo Mega Tama",
    "date": "11 Desember 2026",
    "day": "Jumat, 11 Desember 2026",
    "time": "09.00 - 09.20",
    "duration": 20,
    "supervisor": "Yeni Tusia Dewi, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "54",
    "name": "ADITYA WISNU WARDHANA",
    "nis": "",
    "kelas": "—",
    "school": "PT. Trasindo Mega Tama",
    "date": "11 Desember 2026",
    "day": "Jumat, 11 Desember 2026",
    "time": "09.20 - 09.40",
    "duration": 20,
    "supervisor": "Yeni Tusia Dewi, S.Pd.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "55",
    "name": "NOVA FIRMANDA",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Langgeng",
    "date": "11 Desember 2026",
    "day": "Jumat, 11 Desember 2026",
    "time": "09.40 - 10.00",
    "duration": 20,
    "supervisor": "Hari Mulyana, S.T.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "56",
    "name": "REIGA MANDALA PUTRA",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Langgeng",
    "date": "11 Desember 2026",
    "day": "Jumat, 11 Desember 2026",
    "time": "10.00 - 10.20",
    "duration": 20,
    "supervisor": "Hari Mulyana, S.T.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Sesuai Jadwal"
  },
  {
    "id": "57",
    "name": "ERWIN FIRMANSYAH",
    "nis": "",
    "kelas": "—",
    "school": "Bengkel Langgeng",
    "date": "11 Desember 2026",
    "day": "Jumat, 11 Desember 2026",
    "time": "10.20 - 10.40",
    "duration": 20,
    "supervisor": "Hari Mulyana, S.T.",
    "examiner": "Fadli Rahman, S.Pd.",
    "status": "pending",
    "score": null,
    "note": "Perbaikan penulisan jam (10.20)"
  }
];
let indicators=[['Penguasaan Materi PKL',20],['Sistematika Presentasi',15],['Penguasaan Kompetensi Teknis',25],['Kemampuan Menjawab Pertanyaan',20],['Kualitas Laporan PKL',20]];
let user=null,page='dashboard',timer,assignmentTab='supervisor';
const teachers=[
  {
    "name": "Diah Ayu Permatasari, S.Pd.",
    "nip": "—"
  },
  {
    "name": "Endang Subarna, S.Pd.",
    "nip": "—"
  },
  {
    "name": "F.X. Puji Santoso Muga, S.Pd.",
    "nip": "—"
  },
  {
    "name": "Fadli Rahman, S.Pd.",
    "nip": "—"
  },
  {
    "name": "Hari Mulyana, S.T.",
    "nip": "—"
  },
  {
    "name": "Hasriati, S.Pd.",
    "nip": "—"
  },
  {
    "name": "Komala Sari, S.Pd.",
    "nip": "—"
  },
  {
    "name": "Mailiza Hidayati, S.Pd.",
    "nip": "—"
  },
  {
    "name": "Miftakhul Fachri D.J., S.Pd.",
    "nip": "—"
  },
  {
    "name": "Nana Pujiasih, S.T.",
    "nip": "—"
  },
  {
    "name": "Risa Kurnia, S.Pd.",
    "nip": "—"
  },
  {
    "name": "Septiana Indah Pranita, S.Pd.",
    "nip": "—"
  },
  {
    "name": "Suharti, S.Pd.",
    "nip": "—"
  },
  {
    "name": "Tsania Puspita Muziany, S.Pd.",
    "nip": "—"
  },
  {
    "name": "Yeni Tusia Dewi, S.Pd.",
    "nip": "—"
  }
];;
let cohort='2026';
let seminarRooms=['Aula','Ruang 1','Ruang 2'];
let periods=[{id:'pkl-2026',name:'PKL 2026',year:'2026',startDate:'',endDate:'',active:true}];
let activePeriodId='pkl-2026';
const IC={
 edit:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
 trash:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v5M14 11v5"/></svg>',
 grade:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="m9 14 2 2 4-4"/></svg>',
 view:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
 print:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/></svg>',
 power:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>'
};
const iconBtn=(icon,title,attrs='',cls='')=>`<button type="button" class="icon-btn ${cls}" title="${title}" aria-label="${title}" ${attrs}>${IC[icon]}</button>`;
function activePeriod(){let found=periods.find(p=>p.id===activePeriodId)||periods.find(p=>p.active)||periods[0]||{id:'pkl-2026',name:'PKL 2026',year:'2026'};activePeriodId=found.id;return found;}
function periodStudents(){return students.filter(s=>String(s.periodId||'pkl-2026')===String(activePeriod().id));}
function appState(){return {students:students.map(x=>({...x,periodId:x.periodId||'pkl-2026'})),teachers:teachers.map(x=>({...x})),indicators:indicators.map(x=>[...x]),rooms:[...seminarRooms],cohort,periods:periods.map(x=>({...x})),activePeriodId};}
function loadAppState(){try{const raw=localStorage.getItem('seminar-pkl-state-v8')||localStorage.getItem('seminar-pkl-state-v7');if(!raw)return;const d=JSON.parse(raw);if(Array.isArray(d.students))students.splice(0,students.length,...d.students);if(Array.isArray(d.teachers))teachers.splice(0,teachers.length,...d.teachers);if(Array.isArray(d.indicators))indicators=d.indicators;if(Array.isArray(d.rooms))seminarRooms=d.rooms;if(d.cohort)cohort=d.cohort;if(Array.isArray(d.periods)&&d.periods.length)periods=d.periods;if(d.activePeriodId)activePeriodId=d.activePeriodId;students.forEach(x=>{if(!x.periodId)x.periodId='pkl-2026'});}catch(e){console.warn('Data lokal tidak dapat dibaca',e)}}
let cloudSnapshot=null,cloudReady=false,cloudSaveChain=Promise.resolve();
const GAS_API_URL=(window.SEMINAR_API_URL||'').trim();
function persistAppState(){const current=appState();try{localStorage.setItem('seminar-pkl-state-v8',JSON.stringify(current))}catch(e){console.warn('Penyimpanan lokal gagal',e)}if(!GAS_API_URL||!cloudReady)return;const changes=makeCloudChanges(cloudSnapshot||{students:[],teachers:[],indicators:[],rooms:[],cohort:''},current);if(!changes.hasChanges)return;cloudSnapshot=current;cloudSaveChain=cloudSaveChain.then(()=>sendCloudChanges(changes)).catch(e=>{console.error('Sinkronisasi Google Spreadsheet gagal',e);toast('Sinkronisasi gagal. Periksa koneksi dan URL Apps Script.')});}
function makeCloudChanges(prev,next){const diff=(a,b,key)=>{const old=new Map((a||[]).map(x=>[String(key(x)),x])),now=new Map((b||[]).map(x=>[String(key(x)),x]));return {upsert:[...now].filter(([k,v])=>!old.has(k)||JSON.stringify(old.get(k))!==JSON.stringify(v)).map(x=>x[1]),deleted:[...old.keys()].filter(k=>!now.has(k))}};const st=diff(prev.students,next.students,x=>x.id),tc=diff(prev.teachers,next.teachers,x=>x.name);const indicatorsChanged=JSON.stringify(prev.indicators)!==JSON.stringify(next.indicators),roomsChanged=JSON.stringify(prev.rooms)!==JSON.stringify(next.rooms),cohortChanged=prev.cohort!==next.cohort,periodsChanged=JSON.stringify(prev.periods||[])!==JSON.stringify(next.periods||[])||prev.activePeriodId!==next.activePeriodId;return {hasChanges:!!(st.upsert.length||st.deleted.length||tc.upsert.length||tc.deleted.length||indicatorsChanged||roomsChanged||cohortChanged||periodsChanged),students:st,teachers:tc,indicators:indicatorsChanged?next.indicators:null,rooms:roomsChanged?next.rooms:null,cohort:cohortChanged?next.cohort:null,periods:periodsChanged?next.periods:null,activePeriodId:periodsChanged?next.activePeriodId:null};}
function gasJsonp(action){return new Promise((resolve,reject)=>{const cb='__seminar_cb_'+Date.now()+'_'+Math.floor(Math.random()*10000),script=document.createElement('script'),timeout=setTimeout(()=>{cleanup();reject(new Error('Waktu koneksi Apps Script habis'))},20000);function cleanup(){clearTimeout(timeout);delete window[cb];script.remove()}window[cb]=data=>{cleanup();resolve(data)};script.onerror=()=>{cleanup();reject(new Error('Tidak dapat menghubungi Google Apps Script'))};script.src=GAS_API_URL+'?action='+encodeURIComponent(action)+'&callback='+encodeURIComponent(cb)+'&_='+Date.now();document.head.appendChild(script)});}
async function sendCloudChanges(changes){const body=new URLSearchParams({action:'saveChanges',payload:JSON.stringify(changes)});await fetch(GAS_API_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8'},body});}
function applyCloudState(state){if(!state)return; if(Array.isArray(state.students))students.splice(0,students.length,...state.students);if(Array.isArray(state.teachers))teachers.splice(0,teachers.length,...state.teachers);if(Array.isArray(state.indicators))indicators=state.indicators;if(Array.isArray(state.rooms))seminarRooms=state.rooms;if(state.cohort)cohort=state.cohort;if(Array.isArray(state.periods)&&state.periods.length)periods=state.periods;if(state.activePeriodId)activePeriodId=state.activePeriodId;students.forEach(x=>{if(!x.periodId)x.periodId='pkl-2026'});}
async function initializeCloud(){if(!GAS_API_URL){cloudReady=true;cloudSnapshot=appState();return}try{const result=await gasJsonp('getState');if(!result||!result.ok)throw new Error(result?.message||'Respons backend tidak valid');if(result.state&&result.state.initialized){applyCloudState(result.state);cloudSnapshot=appState();localStorage.setItem('seminar-pkl-state-v8',JSON.stringify(cloudSnapshot));if(user)render();}else{cloudSnapshot={students:[],teachers:[],indicators:[],rooms:[],cohort:''};cloudReady=true;persistAppState();}cloudReady=true;return true}catch(e){console.error(e);cloudReady=false;return false}}
loadAppState();
const cloudInitialization=initializeCloud();
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
async function hashPassword(value){const bytes=new TextEncoder().encode(String(value));const digest=await crypto.subtle.digest('SHA-256',bytes);return [...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,'0')).join('');}
$('#loginForm').addEventListener('submit',async e=>{e.preventDefault();$('#loginError').textContent='';if(GAS_API_URL){$('#loginError').textContent='Menghubungkan ke database...';const ready=await cloudInitialization;if(!ready){$('#loginError').textContent='Backend Google Apps Script belum dapat dihubungi. Periksa URL Web App pada config.js.';return}}let u=$('#username').value.trim().toLowerCase(),p=$('#password').value;let matched=users[u]&&users[u].password===p?{...users[u],username:u}:null;if(!matched){const suppliedHash=await hashPassword(p);const teacher=teachers.find(t=>String(t.username||'').toLowerCase()===u&&t.passwordHash===suppliedHash&&teacherRoles(t).length);if(teacher){let roles=teacherRoles(teacher);matched={username:u,name:teacher.name,initials:initials(teacher.name),role:roles.includes('penguji')?'penguji':'pembimbing',teacherId:teacher.id||teacher.name};}}if(!matched){$('#loginError').textContent='Username atau password tidak sesuai.';return}user=matched;$('#loginError').textContent='';$('#loginView').classList.add('hidden');$('#appView').classList.remove('hidden');$('#userName').textContent=user.name;$('#userRole').textContent=user.role==='admin'?'Administrator':user.role==='pembimbing'?'Guru Pembimbing':'Guru Penguji';$('#avatar').textContent=user.initials;page='dashboard';render()});
$('#togglePass').onclick=()=>$('#password').type=$('#password').type==='password'?'text':'password';
$('#forgot').onclick=e=>{e.preventDefault();toast('Silakan hubungi administrator untuk reset password.')};
$('#logout').onclick=()=>{user=null;$('#appView').classList.add('hidden');$('#loginView').classList.remove('hidden');$('#password').value='';$('#username').value='admin'};
$('#userMenu').onclick=()=>$('#userDrop').classList.toggle('hidden');
$('#profile').onclick=()=>{modal('Profil Akun',`<p><b>${esc(user.name)}</b><br>Username: ${esc(user.username)}<br>Hak akses: ${user.role==='admin'?'Administrator':user.role==='pembimbing'?'Guru Pembimbing':'Guru Penguji'}</p>`);$('#userDrop').classList.add('hidden')};
$('#notify').onclick=()=>toast('Tidak ada notifikasi baru.');
const savedTheme=localStorage.getItem('seminar-theme')||'light';document.documentElement.dataset.theme=savedTheme;
function updateThemeButton(){let theme=document.documentElement.dataset.theme||'light';let labels={light:'Light',bluesky:'BlueSky',dark:'Dark'};let icons={light:'☼',bluesky:'☁',dark:'☾'};let b=$('#themeToggle');if(b)b.innerHTML=icons[theme]+' <span>'+labels[theme]+'</span>'}
updateThemeButton();$('#themeToggle').onclick=()=>{let order=['light','bluesky','dark'],current=document.documentElement.dataset.theme||'light',next=order[(order.indexOf(current)+1)%order.length];document.documentElement.dataset.theme=next;localStorage.setItem('seminar-theme',next);updateThemeButton();toast('Tema '+({light:'Light',bluesky:'BlueSky',dark:'Dark'}[next])+' aktif.')};
const navIcons={
 dashboard:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 students:'<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
 teachers:'<path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 9h.01M15 9h.01"/>',
 schedule:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h3M8 17h6"/>',
 assignments:'<path d="M9 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m8 14 2 2 5-5"/>',
 indicators:'<path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 6-7"/><path d="M16 6h4v4"/>',
 scores:'<path d="M8 6h13M8 12h13M8 18h13"/><path d="m3 6 1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2"/>',
 reports:'<path d="M6 2h9l5 5v15H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
 mySchedule:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h3"/>',
 myStudents:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 11a3 3 0 1 0 0-6M18 14a5 5 0 0 1 3 5v1"/>',
 assessment:'<path d="M8 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="m8 14 2 2 5-5"/>',
 periods:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18M8 14h3M8 17h7"/>',
 history:'<path d="M3 12a9 9 0 1 0 2.64-6.36L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>'
};
function navItems(){if(user.role==='admin')return [['dashboard','Dashboard'],['students','Data Siswa'],['teachers','Data Guru'],['schedule','Jadwal Seminar'],['assignments','Penugasan'],['periods','Periode PKL'],['indicators','Indikator'],['scores','Hasil Penilaian'],['reports','Cetak Laporan']];if(user.role==='pembimbing')return [['dashboard','Dashboard'],['mySchedule','Jadwal Bimbingan'],['myStudents','Siswa Bimbingan']];return [['dashboard','Dashboard'],['mySchedule','Jadwal Saya'],['myStudents','Daftar Peserta'],['assessment','Input Penilaian'],['history','Riwayat']]}
function navIcon(key){return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${navIcons[key]||''}</svg>`}
const meta={periods:['Periode Prakerin','Kelola periode PKL dan tentukan periode yang sedang aktif.'],dashboard:['Dashboard','Ringkasan aktivitas seminar Praktik Kerja Lapangan.'],students:['Data Siswa','Kelola data peserta seminar PKL.'],teachers:['Data Guru','Kelola identitas dan akun guru penguji.'],schedule:['Jadwal Seminar','Kelola agenda pelaksanaan seminar PKL.'],assignments:['Penugasan Penguji','Hubungkan peserta dengan guru penguji.'],indicators:['Indikator Penilaian','Atur kriteria dan bobot penilaian seminar.'],scores:['Hasil Penilaian','Pantau dan tinjau seluruh hasil penilaian seminar.'],reports:['Cetak Laporan','Cetak rekap nilai angkatan, hasil penilaian individu, dan form penilaian penguji.'],mySchedule:['Jadwal Saya','Agenda seminar yang menjadi tugas Anda.'],myStudents:['Daftar Peserta','Peserta seminar yang ditugaskan kepada Anda.'],assessment:['Input Penilaian','Isi nilai berdasarkan indikator penilaian.'],history:['Riwayat Penilaian','Lihat penilaian yang telah diselesaikan.']};
function render(){ persistAppState(); $('#nav').innerHTML=navItems().map(([k,v])=>`<button class="nav-link ${page===k?'active':''}" data-page="${k}" title="${v}" aria-label="${v}" aria-current="${page===k?'page':'false'}">${navIcon(k)}<span class="nav-tooltip">${v}</span></button>`).join('');$$('[data-page]').forEach(b=>b.onclick=()=>go(b.dataset.page));let [t,s]=meta[page];$('#title').textContent=t;$('#subtitle').textContent=s;$('#crumb').textContent=t;$('#content').innerHTML=views()[page]();let periodBadge=$('.period');if(periodBadge)periodBadge.textContent='● '+activePeriod().name;bind();bindAssignmentFilters();initTablePagination()}
function go(p){page=p;render();scrollTo({top:0,behavior:'smooth'})}
function views(){return {dashboard:user.role==='admin'?adminDash:user.role==='pembimbing'?supervisorDash:examDash,students:studentPage,teachers:teacherPage,schedule:schedulePage,assignments:assignmentPage,periods:periodPage,indicators:indicatorPage,scores:scorePage,reports:reportPage,mySchedule:mySchedulePage,myStudents:()=>studentTable(periodStudents().filter(s=>user.role==='pembimbing'?s.supervisor===user.name:s.examiner===user.name),user.role!=='pembimbing'),assessment:()=>studentTable(periodStudents().filter(s=>s.examiner===user.name&&s.status!=='done'),true),history:historyPage}}
function stat(label,value,icon,cls,foot){return `<article class="stat"><div class="stat-top">${label}<i class="stat-icon ${cls}">${icon}</i></div><div class="stat-value">${value}</div><div class="stat-foot">${foot}</div></article>`}
function agenda(day,title,detail){let raw=String(day||'').trim(),parts=raw.split(/\s+/),dayNum=parts[0]||'—',month=parts[1]||'',year=parts[2]||'';if(/^\d{4}-\d{2}-\d{2}$/.test(raw)){let d=new Date(raw+'T00:00:00');dayNum=String(d.getDate()).padStart(2,'0');month=d.toLocaleDateString('id-ID',{month:'short'});year=String(d.getFullYear())}return `<div class="agenda-row"><div class="date-box"><b>${esc(dayNum)}</b><small>${esc(month.slice(0,3).toUpperCase())} ${esc(year)}</small></div><div class="agenda-info"><b>${esc(title)}</b><small>${esc(detail)}</small></div></div>`}
function datesAgenda(){let rows=periodStudents();return [...new Set(rows.map(s=>s.day).filter(Boolean))].slice(0,3).map(d=>{let first=rows.find(s=>s.day===d),count=rows.filter(s=>s.day===d).length;return agenda(d.split(',')[0].slice(0,3),d,`${count} peserta · mulai ${first.time} WITA`)}).join('')}
function adminDash(){
 const rows=periodStudents();const done=rows.filter(s=>s.status==='done'&&Number.isFinite(Number(s.score))),pending=rows.length-done.length;
 const avg=done.length?done.reduce((a,s)=>a+Number(s.score),0)/done.length:null,max=done.length?Math.max(...done.map(s=>Number(s.score))):null;
 const dist=[['A',90,100],['B',80,89.99],['C',70,79.99],['D',0,69.99]].map(([g,min,maxv])=>({g,n:done.filter(s=>Number(s.score)>=min&&Number(s.score)<=maxv).length}));
 return `<div class="stats">${stat('Total Peserta',rows.length,'▣','blue','Terdaftar pada periode aktif')}${stat('Sudah Dinilai',done.length,'✓','green',`${rows.length?Math.round(done.length/rows.length*100):0}% dari seluruh peserta`)}${stat('Belum Dinilai',pending,'◷','purple','Menunggu proses penilaian')}${stat('Rata-rata Nilai',avg===null?'—':avg.toFixed(2),'∑','orange','Dari penilaian yang selesai')}${stat('Nilai Tertinggi',max===null?'—':max.toFixed(2),'★','blue','Nilai terbaik saat ini')}</div>
 <div class="dash-grid"><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Distribusi Hasil Seminar</h3><div class="panel-sub">Sebaran predikat berdasarkan nilai akhir</div></div></div><div class="panel-body"><div class="distribution">${dist.map(d=>`<div class="dist-row"><b>${d.g}</b><div class="dist-track"><i style="width:${done.length?d.n/done.length*100:0}%"></i></div><span>${d.n} peserta</span></div>`).join('')}</div><small class="muted-note">Rentang: A (90–100), B (80–89,99), C (70–79,99), D (di bawah 70).</small></div></section><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Agenda Terdekat</h3><div class="panel-sub">Jadwal seminar berikutnya</div></div><button class="link" data-go="schedule">Lihat semua →</button></div><div class="panel-body agenda">${datesAgenda()}</div></section></div>
 <section class="panel"><div class="panel-head"><div><h3 class="panel-title">Peserta Seminar Terbaru</h3><div class="panel-sub">Ringkasan status peserta pada angkatan aktif</div></div><button class="link" data-go="students">Semua peserta →</button></div>${studentTable(rows.slice(0,5),false)}</section><div class="quick-grid">${quick('＋','Tambah Data Siswa','Input peserta baru','students')}${quick('▦','Atur Jadwal Seminar','Buat agenda seminar','schedule')}${quick('▤','Kelola Indikator','Atur kriteria penilaian','indicators')}</div>`
}
function examDash(){let mine=periodStudents().filter(s=>s.examiner===user.name);return `<div class="stats">${stat('Peserta Ditugaskan',mine.length,'♙','blue','Pada periode ${esc(activePeriod().name)}')}${stat('Jadwal Seminar',new Set(mine.map(s=>s.day)).size,'▦','orange','Hari tugas pengujian')}${stat('Sudah Dinilai',mine.filter(s=>s.status==='done').length,'✓','green','Penilaian telah difinalisasi')}${stat('Menunggu Penilaian',mine.filter(s=>s.status!=='done').length,'◷','purple','Perlu tindak lanjut')}</div><div class="dash-grid"><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Jadwal Seminar Saya</h3><div class="panel-sub">Agenda pengujian terdekat</div></div><button class="link" data-go="mySchedule">Lihat jadwal →</button></div><div class="panel-body agenda">${mine.slice(0,3).map(s=>agenda(s.date,s.name,`${s.time} WITA · ${s.school}`)).join('')}</div></section><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Progres Penilaian</h3><div class="panel-sub">Status peserta yang Anda uji</div></div></div><div class="panel-body"><div style="font:800 34px Manrope;color:#173b68">${mine.length?Math.round(mine.filter(s=>s.status==='done').length/mine.length*100):0}%</div><div style="height:8px;background:#edf1f5;border-radius:20px;overflow:hidden;margin:12px 0"><div style="width:${mine.length?mine.filter(s=>s.status==='done').length/mine.length*100:0}%;height:100%;background:#3b8b69"></div></div><small style="color:#8b98a8">${mine.filter(s=>s.status==='done').length} dari ${mine.length} peserta telah selesai</small></div></section></div><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Peserta yang Perlu Dinilai</h3><div class="panel-sub">Pilih peserta untuk mulai mengisi penilaian</div></div><button class="link" data-go="myStudents">Semua peserta →</button></div>${studentTable(mine.filter(s=>s.status!=='done'),true)}</section>`}

function supervisorDash(){let mine=periodStudents().filter(s=>s.supervisor===user.name);let scheduled=mine.filter(s=>s.day).sort((a,b)=>(seminarDateKey(a.day)+' '+a.time).localeCompare(seminarDateKey(b.day)+' '+b.time));return `<div class="stats">${stat('Siswa Bimbingan',mine.length,'♙','blue','Pada periode aktif')}${stat('Sudah Terjadwal',scheduled.length,'▦','orange','Peserta memiliki jadwal seminar')}${stat('Belum Terjadwal',mine.length-scheduled.length,'◷','purple','Perlu koordinasi jadwal')}</div><section class="panel"><div class="panel-head"><div><h3 class="panel-title">Jadwal Seminar Siswa Bimbingan</h3><div class="panel-sub">Agenda siswa yang menjadi tanggung jawab Anda</div></div><button class="link" data-go="mySchedule">Lihat semua →</button></div>${studentTable(scheduled,false)}</section>`}
function mySchedulePage(){let mine=periodStudents().filter(s=>user.role==='pembimbing'?s.supervisor===user.name:s.examiner===user.name);let rows=mine.filter(s=>s.day).sort((a,b)=>(seminarDateKey(a.day)+' '+String(a.time||'')).localeCompare(seminarDateKey(b.day)+' '+String(b.time||'')));let groups=[...new Set(rows.map(s=>s.day))];return `<section class="panel"><div class="panel-head"><div><h3 class="panel-title">${user.role==='pembimbing'?'Jadwal Seminar Siswa Bimbingan':'Jadwal Seminar Saya'}</h3><div class="panel-sub">${rows.length} agenda pada ${esc(activePeriod().name)} · diurutkan berdasarkan tanggal dan waktu</div></div></div><div class="agenda-list">${groups.length?groups.map(day=>`<section class="agenda-day"><div class="agenda-day-head"><b>${esc(day)}</b><span>${rows.filter(s=>s.day===day).length} peserta</span></div>${rows.filter(s=>s.day===day).map(s=>`<article class="agenda-card"><div class="agenda-time"><b>${esc(s.time||'—')}</b><small>${esc(s.duration||20)} menit</small></div><div class="agenda-card-main"><strong>${esc(s.name)}</strong><small>${esc(s.kelas||'—')} · ${esc(s.school||'—')}</small><small>Ruang: ${esc(s.venue||'Belum ditentukan')} · Penguji: ${esc(s.examiner||'—')}</small></div><div>${status(s.status)}</div></article>`).join('')}</section>`).join(''):`<div class="empty-state"><b>Belum ada jadwal seminar</b><p>Belum ditemukan agenda untuk Anda pada periode aktif.</p></div>`}</div></section>`}
function quick(i,t,d,p){return `<button class="quick" data-go="${p}"><i>${i}</i><span><b>${t}</b><small>${d}</small></span></button>`}
function grade(n){n=Number(n);return n>=90?'A':n>=80?'B':n>=70?'C':'D'}
function status(s){let x={done:['Selesai','done'],pending:['Belum dinilai','pending'],scheduled:['Terjadwal','scheduled']}[s]||[s,'scheduled'];return `<span class="status ${x[1]}">${x[0]}</span>`}
function studentTable(rows,actions){return `<div class="table-wrap"><table><thead><tr><th>Peserta</th><th>Kelas</th><th>Tempat PKL</th><th>Jadwal</th><th>Status</th>${actions?'<th>Aksi</th>':''}</tr></thead><tbody>${rows.map(s=>`<tr><td><div class="student"><i class="avatar-mini">${initials(s.name)}</i><span><strong>${s.name}</strong><small class="sub">${s.nis}</small></span></div></td><td>${s.kelas}</td><td>${s.school}</td><td>${s.date}<small class="sub">${s.time}</small></td><td>${status(s.status)}</td>${actions?`<td>${s.status==='done'?iconBtn('view','Lihat / edit nilai',`data-assess="${s.id}"`):iconBtn('grade','Input nilai',`data-assess="${s.id}"`,'icon-primary')}</td>`:''}</tr>`).join('')}</tbody></table></div><div class="table-foot"><span>${rows.length} data demonstrasi</span><span>Halaman 1</span></div>`}
function initials(n){return n.split(' ').slice(0,2).map(x=>x[0]).join('').toUpperCase()}
function listPage(title,heads,rows,button){return `<section class="panel"><div class="panel-head"><div><h3 class="panel-title">${title}</h3><div class="panel-sub">Kelola data ${title.toLowerCase()} pada angkatan aktif.</div></div><div class="toolbar"><input class="search" id="search" placeholder="Cari data..."><button class="btn btn-primary btn-sm" data-add="${title}">＋ ${button}</button></div></div><div class="table-wrap"><table id="dataTable"><thead><tr>${heads.map(h=>`<th>${h}</th>`).join('')}<th>Aksi</th></tr></thead><tbody>${rows.map((r,i)=>`<tr>${r.map((v,j)=>`<td>${j===0?`<strong>${v}</strong>`:v}</td>`).join('')}<td><button class="link">•••</button></td></tr>`).join('')}</tbody></table></div><div class="table-foot"><span>${rows.length} data demonstrasi</span><span>Halaman 1　›</span></div></section>`}
function indicatorPage(){let total=indicators.reduce((a,x)=>a+Number(x[1]||0),0);return `<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Komponen Penilaian Seminar</h3><div class="panel-sub">Atur komponen, bobot, dan pastikan total bobot tepat 100%.</div></div><button class="btn btn-primary btn-sm" id="addIndicator">＋ Tambah Komponen</button></div><div class="table-wrap"><table><thead><tr><th>No.</th><th>Komponen Penilaian</th><th>Bobot</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${indicators.map((x,i)=>`<tr><td>${i+1}</td><td><strong>${esc(x[0])}</strong></td><td><b>${Number(x[1])}%</b></td><td>${status('done')}</td><td><button class="link" data-edit="${i}">Edit</button>　<button class="link" data-del="${i}">Hapus</button></td></tr>`).join('')}</tbody></table></div><div class="table-foot"><span>${indicators.length} komponen aktif</span><b style="color:${total===100?'#23845b':'#c94c4c'}">Total bobot: ${total}% ${total===100?'✓':'(harus 100%)'}</b></div></section><div class="hint-box">Perubahan bobot digunakan untuk perhitungan penilaian berikutnya. Penilaian yang sudah disimpan mempertahankan nilai komponen masing-masing.</div>`}
function scorePage(){let rows=periodStudents().slice().sort((a,b)=>a.name.localeCompare(b.name));let done=rows.filter(s=>s.status==='done'&&Number.isFinite(Number(s.score)));let avg=done.length?done.reduce((a,s)=>a+Number(s.score),0)/done.length:0;return `<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Hasil Penilaian Seminar</h3><div class="panel-sub">Pantau status, nilai akhir, catatan, dan rekomendasi penguji.</div></div><div class="toolbar"><input id="search" class="search" placeholder="Cari peserta / penguji..."><button class="btn btn-outline btn-sm" data-go="reports">Cetak Laporan</button></div></div><div class="table-wrap"><table id="dataTable"><thead><tr><th>Nama Peserta</th><th>Kelas</th><th>Penguji</th><th>Nilai Akhir</th><th>Predikat</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${rows.map(s=>`<tr><td><strong>${esc(s.name)}</strong><small class="sub">${esc(s.nis||'—')}</small></td><td>${esc(s.kelas||'—')}</td><td>${esc(s.examiner||'—')}</td><td><b>${s.score==null?'—':Number(s.score).toFixed(2)}</b></td><td>${s.score==null?'—':grade(s.score)}</td><td>${status(s.status)}</td><td>${s.status==='done'?iconBtn('view','Lihat / edit nilai',`data-assess="${esc(s.id)}"`):iconBtn('grade','Input nilai',`data-assess="${esc(s.id)}"`,'icon-primary')}</td></tr>`).join('')}</tbody></table></div><div class="table-foot"><span>${done.length} dari ${rows.length} peserta telah dinilai</span><b>Rata-rata: ${done.length?avg.toFixed(2):'—'}</b></div></section>`}
function reportPage(){return `<div class="report-grid"><article class="report-card"><div class="report-icon">▤</div><h3>Rekap Nilai Angkatan</h3><p>Daftar seluruh peserta, penguji, nilai akhir, predikat, dan status penilaian.</p><button class="btn btn-primary" data-print="cohort">Buka Halaman Cetak</button></article><article class="report-card"><div class="report-icon">▧</div><h3>Hasil Penilaian Individu</h3><p>Lembar hasil penilaian lengkap berdasarkan indikator untuk satu peserta.</p><div class="field"><label>Pilih peserta</label><select id="individualStudent">${periodStudents().map(s=>`<option value="${s.id}">${esc(s.name)} — ${esc(s.nis)}</option>`).join('')}</select></div><button class="btn btn-primary" data-print="individual">Buka Halaman Cetak</button></article><article class="report-card"><div class="report-icon">▣</div><h3>Form Penilaian Penguji</h3><p>Form kosong siap cetak untuk penguji, lengkap dengan indikator dan kolom nilai.</p><div class="field"><label>Nama penguji</label><select id="formExaminer">${teachers.map(t=>`<option>${esc(t.name)}</option>`).join('')}</select></div><button class="btn btn-primary" data-print="examiner">Buka Halaman Cetak</button></article></div><div class="hint-box">Halaman cetak akan dibuka dalam tab baru. Gunakan perintah <b>Print / Cetak</b> pada browser, lalu pilih printer atau Simpan sebagai PDF.</div>`}
function historyPage(){let rows=periodStudents().filter(s=>s.examiner===user.name&&s.status==='done');return `<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Riwayat Penilaian</h3><div class="panel-sub">Penilaian yang telah difinalisasi. Anda dapat membuka kembali untuk koreksi.</div></div></div>${studentTable(rows,true)}</section>`}
function initTablePagination(){
  $$('.table-wrap table').forEach((table,index)=>{
    if(!table.id)table.id='autoTable'+index;
    let host=table.closest('.table-wrap');
    let controls=host.nextElementSibling;
    if(!controls||!controls.classList.contains('pagination-controls')){
      controls=document.createElement('div');controls.className='pagination-controls';
      host.insertAdjacentElement('afterend',controls);
    }
    if(!table.dataset.pageSize)table.dataset.pageSize='10';
    if(!table.dataset.currentPage)table.dataset.currentPage='1';
    refreshTablePagination(table);
  });
}
function refreshTablePagination(table){
  if(!table)return;
  let host=table.closest('.table-wrap'),controls=host?.nextElementSibling;
  if(!controls||!controls.classList.contains('pagination-controls')){controls=document.createElement('div');controls.className='pagination-controls';host.insertAdjacentElement('afterend',controls)}
  let all=[...table.querySelectorAll('tbody tr')],filtered=all.filter(r=>r.dataset.filteredOut!=='true');
  let size=Number(table.dataset.pageSize)||10,pages=Math.max(1,Math.ceil(filtered.length/size));
  let current=Math.min(Math.max(1,Number(table.dataset.currentPage)||1),pages);table.dataset.currentPage=String(current);
  let start=(current-1)*size,end=Math.min(start+size,filtered.length);
  all.forEach(r=>r.hidden=true);filtered.slice(start,end).forEach(r=>r.hidden=false);
  controls.innerHTML=`<span class="pagination-info">Menampilkan ${filtered.length?start+1:0}–${end} dari ${filtered.length} data</span><div class="pagination-actions"><label>Baris <select class="page-size"><option value="10" ${size===10?'selected':''}>10</option><option value="20" ${size===20?'selected':''}>20</option><option value="50" ${size===50?'selected':''}>50</option></select></label><button type="button" class="page-btn" data-page-step="-1" ${current===1?'disabled':''}>‹</button><span class="page-number">${current} / ${pages}</span><button type="button" class="page-btn" data-page-step="1" ${current===pages?'disabled':''}>›</button></div>`;
  controls.querySelector('.page-size').onchange=e=>{table.dataset.pageSize=e.target.value;table.dataset.currentPage='1';refreshTablePagination(table)};
  controls.querySelectorAll('[data-page-step]').forEach(b=>b.onclick=()=>{table.dataset.currentPage=String(current+Number(b.dataset.pageStep));refreshTablePagination(table)});
}
function bindAssignmentFilters(){let t=$('#dataTable'),q=$('#search'),k=$('#assignKelas'),st=$('#assignStatus');if(!t||!k||!st)return;
 const apply=()=>{const term=(q.value||'').toLowerCase();$$('#dataTable tbody tr').forEach(r=>{const out=(term&&!r.textContent.toLowerCase().includes(term))||(k.value&&r.dataset.kelas!==k.value)||(st.value&&r.dataset.assigned!==st.value);r.dataset.filteredOut=String(!!out);if(out){const c=r.querySelector('[data-student-check]');if(c)c.checked=false}});t.dataset.currentPage='1';const all=$('#selectAllStudents');if(all)all.checked=false;refreshTablePagination(t)};
 q.oninput=apply;k.onchange=apply;st.onchange=apply;
 const all=$('#selectAllStudents');if(all)all.onchange=()=>{$$('#dataTable tbody tr').forEach(r=>{const c=r.querySelector('[data-student-check]');if(c)c.checked=all.checked&&r.dataset.filteredOut!=='true'})}}
function bind(){let ap=$('#addPeriod');if(ap)ap.onclick=()=>periodForm();$$('[data-edit-period]').forEach(b=>b.onclick=()=>periodForm(b.dataset.editPeriod));$$('[data-activate-period]').forEach(b=>b.onclick=()=>activatePeriod(b.dataset.activatePeriod));$$('[data-assignment-tab]').forEach(b=>b.onclick=()=>{assignmentTab=b.dataset.assignmentTab;render()});$$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));$$('[data-assess]').forEach(b=>b.onclick=()=>assessment(b.dataset.assess));let s=$('#search');if(s)s.oninput=()=>{let table=$('#dataTable');if(table){$$('#dataTable tbody tr').forEach(r=>r.dataset.filteredOut=String(!r.textContent.toLowerCase().includes(s.value.toLowerCase())));refreshTablePagination(table)}};let add=$('[data-add]');if(add)add.onclick=()=>genericForm(add.dataset.add);let ai=$('#addIndicator');if(ai)ai.onclick=()=>indicatorForm();$$('[data-edit]').forEach(b=>b.onclick=()=>indicatorForm(+b.dataset.edit));$$('[data-del]').forEach(b=>b.onclick=()=>{let i=+b.dataset.del;if(confirm('Hapus indikator demonstrasi?')){indicators.splice(i,1);render()}});let sd=$('#scheduleDay'),se=$('#scheduleExaminer'),ss=$('#scheduleSearch');if(sd||se||ss){let filterSchedule=()=>{let table=$('#scheduleTable');if(!table)return;$$('#scheduleTable tbody tr').forEach(r=>r.dataset.filteredOut=String(!!((sd&&sd.value&&r.dataset.day!==sd.value)||(se&&se.value&&r.dataset.examiner!==se.value)||(ss&&!r.textContent.toLowerCase().includes(ss.value.toLowerCase())))));refreshTablePagination(table)};if(sd)sd.onchange=filterSchedule;if(se)se.onchange=filterSchedule;if(ss)ss.oninput=filterSchedule}let rooms=$('#manageRooms');if(rooms)rooms.onclick=manageSeminarRooms;let addSchedule=$('#addSchedule');if(addSchedule)addSchedule.onclick=scheduleForm;let ps=$('#printSchedule');if(ps)ps.onclick=printSchedule;$$('[data-print-student]').forEach(b=>b.onclick=()=>printReport('individual',b.dataset.printStudent));let mr=$('#makeReport');if(mr)mr.onclick=()=>toast('Simulasi laporan.');let imp=$('#importStudents');if(imp)imp.onclick=()=>$('#studentFile').click();let file=$('#studentFile');if(file)file.onchange=importStudents;let sample=$('#downloadStudentTemplate');if(sample)sample.onclick=downloadStudentTemplate;let batch=$('#applyBatch');if(batch)batch.onclick=applyBatchAssignment;let all=$('#selectAllStudents');if(all)all.onchange=()=>$$('[data-student-check]').forEach(c=>c.checked=all.checked);$$('[data-print]').forEach(b=>b.onclick=()=>printReport(b.dataset.print));
$$('[data-edit-student]').forEach(b=>b.onclick=()=>studentForm(b.dataset.editStudent));
$$('[data-delete-student]').forEach(b=>b.onclick=()=>{let s=students.find(x=>x.id===b.dataset.deleteStudent);if(s&&confirm('Hapus data siswa '+s.name+'? Data penilaian dan jadwal siswa ini juga akan terhapus dari sesi demo.')){students.splice(students.indexOf(s),1);render();toast('Data siswa dihapus.')}});
$$('[data-edit-teacher]').forEach(b=>b.onclick=()=>teacherForm(Number(b.dataset.editTeacher)));
$$('[data-delete-teacher]').forEach(b=>b.onclick=()=>{let i=Number(b.dataset.deleteTeacher),t=teachers[i];if(t&&confirm('Hapus guru '+t.name+'?')){teachers.splice(i,1);render();toast('Data guru dihapus.')}});
$$('[data-edit-schedule]').forEach(b=>b.onclick=()=>scheduleCrudForm(b.dataset.editSchedule));
$$('[data-delete-schedule]').forEach(b=>b.onclick=()=>{let s=students.find(x=>x.id===b.dataset.deleteSchedule);if(s&&confirm('Hapus jadwal seminar '+s.name+'?')){s.day='';s.date='Belum dijadwalkan';s.time='—';s.duration=20;s.note='';render();toast('Jadwal seminar dihapus.')}});
}
function modal(title,body){$('#modalRoot').innerHTML=`<div class="modal-backdrop"><div class="modal"><div class="modal-head"><h3>${title}</h3><button data-close>×</button></div><div class="modal-body">${body}</div></div></div>`;$$('[data-close]').forEach(b=>b.onclick=closeModal);$('.modal-backdrop').onclick=e=>{if(e.target.classList.contains('modal-backdrop'))closeModal()}}
function closeModal(){$('#modalRoot').innerHTML=''}
function assessment(id){let s=students.find(x=>x.id===id);if(!s)return;let existing=Array.isArray(s.indicatorScores)?s.indicatorScores:[];let fields=indicators.map((x,i)=>`<div class="field"><label>${esc(x[0])} (${Number(x[1])}%)</label><input class="score" data-weight="${Number(x[1])}" type="number" min="0" max="100" step="0.01" value="${existing[i]??''}" placeholder="0–100" required></div>`).join('');let totalWeight=indicators.reduce((a,x)=>a+Number(x[1]||0),0);modal('Form Penilaian Seminar',`<p><b>${esc(s.name)}</b><br><small>${esc(s.nis||'—')} · ${esc(s.kelas||'—')} · ${esc(s.school||'—')}</small></p><div class="assessment-summary"><span>Penguji: <b>${esc(s.examiner||user.name)}</b></span><span>Status: ${status(s.status)}</span></div><div class="form-grid">${fields}<div class="field full"><label>Catatan Penguji</label><textarea id="note" placeholder="Catatan terhadap pelaksanaan seminar...">${esc(s.assessmentNote||'')}</textarea></div><div class="field full"><label>Rekomendasi Penguji</label><textarea id="recommendation" placeholder="Rekomendasi perbaikan / tindak lanjut...">${esc(s.recommendation||'')}</textarea></div><div class="field full" id="preview">Nilai akhir sementara: —</div><div class="field full"><small class="muted-note">Total bobot aktif: <b>${totalWeight}%</b>. Penilaian hanya dapat difinalisasi jika total bobot tepat 100% dan seluruh komponen terisi.</small></div></div><div class="modal-actions"><button class="btn btn-outline" data-close>Batal</button><button class="btn btn-primary" id="save">Simpan Penilaian</button></div>`);$$('.score').forEach(i=>i.oninput=preview);preview();$('#save').onclick=()=>{let inputs=$$('.score'),vals=inputs.map(i=>i.value===''?NaN:+i.value);if(totalWeight!==100){toast('Total bobot komponen harus tepat 100% sebelum penilaian disimpan.');return}if(vals.some(v=>!Number.isFinite(v)||v<0||v>100)){toast('Isi seluruh komponen dengan nilai 0–100.');return}let sum=vals.reduce((a,v,i)=>a+v*Number(indicators[i][1])/100,0);s.score=Number(sum.toFixed(2));s.indicatorScores=vals;s.assessmentNote=$('#note').value.trim();s.recommendation=$('#recommendation').value.trim();s.status='done';s.assessedBy=user.name;s.assessedAt=new Date().toISOString();closeModal();render();toast('Penilaian berhasil disimpan: '+sum.toFixed(2))}}
function preview(){let a=$$('.score'),complete=a.length>0&&a.every(i=>i.value!==''),sum=a.reduce((n,i)=>n+(+i.value||0)*(+i.dataset.weight)/100,0),total=a.reduce((n,i)=>n+(+i.dataset.weight||0),0);let el=$('#preview');if(el)el.innerHTML=`Nilai akhir sementara: <b>${complete&&total===100?sum.toFixed(2):'Lengkapi komponen / periksa bobot'}</b>`}
function indicatorForm(i=null){let x=i===null?['',1]:indicators[i];modal(i===null?'Tambah Komponen Penilaian':'Edit Komponen Penilaian',`<div class="form-grid"><div class="field full"><label>Nama komponen</label><input id="iname" value="${esc(x[0])}"></div><div class="field"><label>Bobot (%)</label><input id="iweight" type="number" min="1" max="100" value="${x[1]}"></div><div class="field full" id="weightWarning"></div></div><div class="modal-actions"><button class="btn btn-outline" data-close>Batal</button><button class="btn btn-primary" id="saveIndicator">Simpan</button></div>`);$('#saveIndicator').onclick=()=>{let n=$('#iname').value.trim(),w=Number($('#iweight').value);if(!n||!Number.isFinite(w)||w<1||w>100){toast('Nama dan bobot harus valid (1–100).');return}let next=indicators.reduce((a,x,j)=>a+(j===i?0:Number(x[1])),0)+w;if(next>100&&!confirm(`Total bobot menjadi ${next}%. Simpan sementara? Penilaian tidak dapat difinalisasi sampai total kembali 100%.`))return;if(i===null)indicators.push([n,w]);else indicators[i]=[n,w];closeModal();render();toast('Komponen dan bobot diperbarui.')}}
function genericForm(type){if(type==='Data Siswa')return studentForm();if(type==='Data Guru')return teacherForm();} 

function periodPage(){return `<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Periode Prakerin</h3><div class="panel-sub">Hanya data pada periode aktif yang ditampilkan pada dashboard, jadwal, peserta, penilaian, dan laporan.</div></div><button class="btn btn-primary btn-sm" id="addPeriod">＋ Tambah Periode</button></div><div class="table-wrap"><table><thead><tr><th>Nama Periode</th><th>Tahun</th><th>Tanggal Mulai</th><th>Tanggal Selesai</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${periods.map((p,i)=>`<tr><td><strong>${esc(p.name)}</strong></td><td>${esc(p.year||'—')}</td><td>${esc(p.startDate||'—')}</td><td>${esc(p.endDate||'—')}</td><td>${p.id===activePeriodId?'<span class="status done">Periode Aktif</span>':'<span class="status pending">Arsip</span>'}</td><td>${p.id!==activePeriodId?`<button type="button" class="icon-btn" title="Jadikan aktif" aria-label="Jadikan aktif" data-activate-period="${esc(p.id)}">${IC.power}</button>`:''} <button type="button" class="icon-btn" title="Edit" aria-label="Edit" data-edit-period="${esc(p.id)}">${IC.edit}</button></td></tr>`).join('')}</tbody></table></div><div class="table-foot"><span>${periods.length} periode tersimpan</span><span>${periodStudents().length} siswa pada periode aktif</span></div></section><div class="hint-box">Mengganti periode aktif tidak menghapus data periode sebelumnya. Data lama tetap tersimpan dan dapat ditampilkan kembali dengan mengaktifkan periodenya.</div>`}
function periodForm(id=null){let p=periods.find(x=>x.id===id)||{name:'',year:String(new Date().getFullYear()),startDate:'',endDate:''};modal(id?'Edit Periode Prakerin':'Tambah Periode Prakerin',`<form id="periodForm" class="form-grid"><div class="field full"><label>Nama Periode *</label><input id="periodName" required value="${esc(p.name)}" placeholder="Contoh: PKL 2027"></div><div class="field"><label>Tahun</label><input id="periodYear" value="${esc(p.year||'')}"></div><div class="field"><label>Tanggal Mulai</label><input id="periodStart" type="date" value="${esc(p.startDate||'')}"></div><div class="field"><label>Tanggal Selesai</label><input id="periodEnd" type="date" value="${esc(p.endDate||'')}"></div><div class="field full modal-actions"><button type="button" class="btn btn-outline" data-close>Batal</button><button class="btn btn-primary" type="submit">Simpan</button></div></form>`);$('#periodForm').onsubmit=e=>{e.preventDefault();let data={name:$('#periodName').value.trim(),year:$('#periodYear').value.trim(),startDate:$('#periodStart').value,endDate:$('#periodEnd').value};if(!data.name)return;if(id)Object.assign(p,data);else periods.push({id:'period-'+Date.now(),...data,active:false});closeModal();render();toast('Periode berhasil disimpan.')}}
function activatePeriod(id){let p=periods.find(x=>x.id===id);if(!p)return;activePeriodId=id;periods.forEach(x=>x.active=x.id===id);cohort=p.year||cohort;render();toast('Periode aktif diubah ke '+p.name+'.')}
function teacherRoles(t){let usedSupervisor=students.some(s=>s.supervisor===t.name),usedExaminer=students.some(s=>s.examiner===t.name);return t.roles||(usedSupervisor&&usedExaminer?['pembimbing','penguji']:usedSupervisor?['pembimbing']:usedExaminer?['penguji']:['pembimbing','penguji'])}
function teacherPage(){return `<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Data Guru</h3><div class="panel-sub">Kelola identitas, peran, dan akun login guru.</div></div><div class="toolbar"><input class="search" id="search" placeholder="Cari guru..."><button class="btn btn-primary btn-sm" data-add="Data Guru">＋ Tambah Guru</button></div></div><div class="table-wrap"><table id="dataTable"><thead><tr><th>Nama Guru</th><th>NIP</th><th>Jabatan</th><th>Akun Login</th><th>Aksi</th></tr></thead><tbody>${teachers.map((t,i)=>{let r=teacherRoles(t);return `<tr><td><strong>${esc(t.name)}</strong></td><td>${esc(t.nip||'—')}</td><td>${r.map(x=>x==='pembimbing'?'Guru Pembimbing':'Guru Penguji').join(' · ')}</td><td>${t.username?`<span class="status done">Aktif · ${esc(t.username)}</span>`:'<span class="status pending">Belum dibuat</span>'}</td><td><button type="button" class="icon-btn" title="Edit" aria-label="Edit" data-edit-teacher="${i}">${IC.edit}</button> <button type="button" class="icon-btn icon-danger" title="Hapus" aria-label="Hapus" data-delete-teacher="${i}">${IC.trash}</button></td></tr>`}).join('')}</tbody></table></div><div class="table-foot"><span>${teachers.length} guru terdaftar</span><span>Username dan password digunakan untuk login guru</span></div></section>`}
function studentForm(id){let s=id?students.find(x=>x.id===id):{};modal(id?'Edit Data Siswa':'Tambah Data Siswa',`<form id="studentCrud" class="form-grid"><div class="field"><label>NIS</label><input id="crudNis" value="${esc(s.nis||'')}"></div><div class="field"><label>Nama Siswa *</label><input id="crudName" required value="${esc(s.name||'')}"></div><div class="field"><label>Kelas</label><input id="crudClass" value="${esc(s.kelas||'')}"></div><div class="field"><label>Tempat PKL</label><input id="crudPlace" value="${esc(s.school||'')}"></div><div class="field"><label>Angkatan</label><input id="crudCohort" value="${esc(s.angkatan||cohort)}"></div><div class="field"><label>Periode Prakerin</label><select id="crudPeriod">${periods.map(p=>`<option value="${esc(p.id)}" ${(s.periodId||activePeriod().id)===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select></div><div class="field full modal-actions"><button type="button" class="btn btn-outline" data-close>Batal</button><button class="btn btn-primary" type="submit">Simpan</button></div></form>`);$('#studentCrud').onsubmit=e=>{e.preventDefault();let data={nis:$('#crudNis').value.trim(),name:$('#crudName').value.trim(),kelas:$('#crudClass').value.trim()||'—',school:$('#crudPlace').value.trim()||'—',angkatan:$('#crudCohort').value.trim()||cohort,periodId:$('#crudPeriod').value||activePeriod().id};if(id)Object.assign(s,data);else students.push({id:String(Date.now()),...data,date:'Belum dijadwalkan',time:'—',day:'',status:'pending',score:null,supervisor:'',examiner:''});closeModal();render();toast('Data siswa berhasil disimpan.')}}
function teacherForm(index){let t=Number.isInteger(index)?teachers[index]:null;let roles= t?teacherRoles(t):[];modal(t?'Edit Data Guru':'Tambah Data Guru',`<form id="teacherCrud" class="form-grid"><div class="field"><label>Nama Guru *</label><input id="teacherName" required value="${esc(t?.name||'')}"></div><div class="field"><label>NIP</label><input id="teacherNip" value="${esc(t?.nip||'')}"></div><div class="field"><label>Username Login</label><input id="teacherUsername" autocomplete="off" value="${esc(t?.username||'')}" placeholder="contoh: fadli"></div><div class="field"><label>Password ${t?.passwordHash?'(kosongkan jika tidak diubah)':'Login'}</label><input id="teacherPassword" type="password" autocomplete="new-password" placeholder="${t?.passwordHash?'Biarkan kosong untuk tetap':'Buat password login'}"></div><div class="field full"><label>Jabatan Guru</label><div class="check-row"><label><input type="checkbox" id="roleSupervisor" ${roles.includes('pembimbing')?'checked':''}> Guru Pembimbing</label><label><input type="checkbox" id="roleExaminer" ${roles.includes('penguji')?'checked':''}> Guru Penguji</label></div></div><div class="field full modal-actions"><button type="button" class="btn btn-outline" data-close>Batal</button><button class="btn btn-primary" type="submit">Simpan</button></div></form>`);$('#teacherCrud').onsubmit=async e=>{e.preventDefault();let name=$('#teacherName').value.trim(),r=[];if($('#roleSupervisor').checked)r.push('pembimbing');if($('#roleExaminer').checked)r.push('penguji');if(!r.length){toast('Pilih minimal satu jabatan guru.');return}let username=$('#teacherUsername').value.trim().toLowerCase(),password=$('#teacherPassword').value;if(username&&teachers.some(x=>x!==t&&String(x.username||'').toLowerCase()===username)){toast('Username sudah digunakan guru lain.');return}if(password&&password.length<6){toast('Password minimal 6 karakter.');return}if(username&&!password&&!t?.passwordHash){toast('Isi password untuk akun baru.');return}let data={name,nip:$('#teacherNip').value.trim()||'—',roles:r,username:username||'',...(password?{passwordHash:await hashPassword(password)}:t?.passwordHash?{passwordHash:t.passwordHash}:{})};if(t){let old=t.name;Object.assign(t,data);students.forEach(s=>{if(s.supervisor===old)s.supervisor=name;if(s.examiner===old)s.examiner=name})}else teachers.push(data);closeModal();render();toast('Data guru berhasil disimpan.')}}
function seminarDateKey(day){let m=(day||'').match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);let months={'Januari':'01','Februari':'02','Maret':'03','April':'04','Mei':'05','Juni':'06','Juli':'07','Agustus':'08','September':'09','Oktober':'10','November':'11','Desember':'12'};return m?`${m[3]}-${months[m[2]]||'12'}-${String(m[1]).padStart(2,'0')}`:''}
function seminarTimeMinutes(value){let m=(value||'').match(/(\d{1,2})[.:](\d{2})/);return m?Number(m[1])*60+Number(m[2]):0}
function seminarConflict(student,date,time,duration,venue,examiner,supervisor){let start=seminarTimeMinutes(time),end=start+Number(duration||20);return periodStudents().filter(x=>x.id!==student.id&&x.day&&seminarDateKey(x.day)===date&&start<seminarTimeMinutes(x.time)+(Number(x.duration)||20)&&seminarTimeMinutes(x.time)<end).map(x=>({student:x,room:!!venue&&String(x.venue||'').trim().toLowerCase()===venue.trim().toLowerCase(),examiner:!!examiner&&x.examiner===examiner,supervisor:!!supervisor&&x.supervisor===supervisor})).filter(x=>x.room||x.examiner||x.supervisor)}
function warnSeminarConflict(conflicts,venue,examiner){if(!conflicts||!conflicts.length)return true;let detail=conflicts.map(c=>`${c.student.name} · ${c.student.time} · ${c.student.venue||'Ruang belum diisi'}${c.room?' [RUANG BENTROK]':''}${c.examiner?' [PENGUJI BENTROK]':''}${c.supervisor?' [PEMBIMBING BENTROK]':''}`).join('\n');return confirm(`PERINGATAN BENTROK JADWAL!\n\n${detail}\n\nRuang yang dipilih: ${venue||'-'}\nPenguji: ${examiner||'-'}\n\nTetap simpan jadwal ini?`) }
function scheduleCrudForm(id){let s=students.find(x=>x.id===id);if(!s)return;let toISO=()=>seminarDateKey(s.day)||'2026-12-08';let tval=(s.time||'08:00').match(/\d{2}[.:]\d{2}/);modal('Edit Jadwal Seminar',`<form id="scheduleEditForm" class="form-grid"><div class="field full"><label>Peserta</label><input value="${esc(s.name)}" disabled></div><div class="field"><label>Tanggal Seminar</label><input id="editSchDate" type="date" value="${toISO()}" required></div><div class="field"><label>Waktu Mulai</label><input id="editSchTime" type="time" value="${tval?tval[0].replace('.',':'):'08:00'}" required></div><div class="field"><label>Durasi (menit)</label><input id="editSchDuration" type="number" min="5" value="${s.duration||20}"></div><div class="field"><label>Tempat PKL</label><input id="editSchPlace" value="${esc(s.school||'')}"></div><div class="field full"><label>Tempat Seminar *</label><input id="editSchVenue" list="seminarRoomOptions" value="${esc(s.venue||'')}" placeholder="Pilih / ketik ruang seminar" required><datalist id="seminarRoomOptions">${seminarRooms.map(r=>`<option value="${esc(r)}"></option>`).join('')}</datalist></div><div class="field"><label>Guru Pembimbing</label><select id="editSchSupervisor">${teachers.filter(x=>teacherRoles(x).includes('pembimbing')).map(x=>`<option ${x.name===s.supervisor?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div><div class="field"><label>Guru Penguji</label><select id="editSchExaminer">${teachers.filter(x=>teacherRoles(x).includes('penguji')).map(x=>`<option ${x.name===s.examiner?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div><div class="field full"><label>Keterangan</label><textarea id="editSchNote">${esc(s.note||'')}</textarea></div><div class="field full modal-actions"><button type="button" class="btn btn-outline" data-close>Batal</button><button class="btn btn-primary" type="submit">Simpan Perubahan</button></div></form>`);$('#scheduleEditForm').onsubmit=e=>{e.preventDefault();let dt=$('#editSchDate').value,time=$('#editSchTime').value,duration=Number($('#editSchDuration').value)||20,venue=$('#editSchVenue').value.trim(),examiner=$('#editSchExaminer').value,supervisor=$('#editSchSupervisor').value,conflict=seminarConflict(s,dt,time,duration,venue,examiner,supervisor);if(!warnSeminarConflict(conflict,venue,examiner))return;let d=new Date(dt+'T00:00:00'),day=new Intl.DateTimeFormat('id-ID',{weekday:'long',day:'2-digit',month:'long',year:'numeric'}).format(d);s.day=day.charAt(0).toUpperCase()+day.slice(1);s.date=day.replace(/^.+?,\s*/,'');s.time=time.replace(':','.')+' WITA';s.duration=duration;s.school=$('#editSchPlace').value;s.venue=venue;s.supervisor=$('#editSchSupervisor').value;s.examiner=$('#editSchExaminer').value;s.note=$('#editSchNote').value;closeModal();render();toast(conflict.length?'Jadwal disimpan dengan catatan bentrok.':'Jadwal berhasil diperbarui.')}}

function manageSeminarRooms(){modal('Pengaturan Ruang Seminar',`<div class="field"><label>Daftar ruang (satu ruang per baris)</label><textarea id="roomList" rows="7">${esc(seminarRooms.join('\n'))}</textarea><small class="muted-note">Daftar ini muncul sebagai saran saat mengisi Tempat Seminar. Nama ruang yang sudah dipakai pada jadwal tidak akan dihapus dari jadwal.</small></div><div class="modal-actions"><button class="btn btn-outline" data-close>Batal</button><button class="btn btn-primary" id="saveRooms">Simpan Ruang</button></div>`);$('#saveRooms').onclick=()=>{seminarRooms=[...new Set($('#roomList').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean))];persistAppState();closeModal();toast(`${seminarRooms.length} ruang seminar tersimpan.`)}}
function schedulePage(){let currentStudents=periodStudents();let dates=[...new Set(currentStudents.map(s=>s.day).filter(Boolean))].sort((a,b)=>seminarDateKey(a).localeCompare(seminarDateKey(b)));let examiners=[...new Set(currentStudents.map(s=>s.examiner).filter(Boolean))].sort();return `<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Jadwal Seminar PKL</h3><div class="panel-sub">Kelola jadwal, filter tanggal dan penguji, atur ruang, serta cetak jadwal.</div></div><div class="toolbar"><select id="schedulePrintDay" class="search"><option value="">Semua tanggal</option>${dates.map(d=>`<option value="${esc(d)}">${esc(d)}</option>`).join('')}</select><select id="schedulePrintExaminer" class="search"><option value="">Semua penguji</option>${examiners.map(x=>`<option>${esc(x)}</option>`).join('')}</select><button class="btn btn-outline btn-sm" id="printSchedule">▤ Cetak Jadwal</button><button class="btn btn-outline btn-sm" id="manageRooms">⚙ Ruang Seminar</button><button class="btn btn-primary btn-sm" id="addSchedule">＋ Tambah Jadwal</button></div></div><div class="panel-body"><div class="form-grid schedule-filters"><div class="field"><label>Filter — Hari / Tanggal</label><select id="scheduleDay"><option value="">Semua hari</option>${dates.map(d=>`<option value="${esc(d)}">${esc(d)}</option>`).join('')}</select></div><div class="field"><label>Filter — Guru Penguji</label><select id="scheduleExaminer"><option value="">Semua penguji</option>${examiners.map(x=>`<option>${esc(x)}</option>`).join('')}</select></div><div class="field"><label>Cari peserta / tempat</label><input id="scheduleSearch" placeholder="Ketik kata kunci..."></div></div></div><div class="table-wrap schedule-table-wrap"><table id="scheduleTable"><thead><tr><th>No.</th><th>Hari / Tanggal</th><th>Waktu</th><th>Durasi</th><th>Nama Siswa</th><th>Tempat Seminar</th><th>Tempat PKL</th><th>Guru Pembimbing</th><th>Penguji</th><th>Keterangan</th><th>Aksi</th></tr></thead><tbody>${currentStudents.filter(s=>s.day).sort((a,b)=>(seminarDateKey(a.day)+' '+a.time).localeCompare(seminarDateKey(b.day)+' '+b.time)).map((s,i)=>`<tr data-day="${esc(s.day)}" data-examiner="${esc(s.examiner||'')}"><td>${i+1}</td><td>${esc(s.day)}</td><td>${esc(s.time)}</td><td>${esc(s.duration||20)} menit</td><td><strong>${esc(s.name)}</strong></td><td>${esc(s.venue||'Belum ditentukan')}</td><td>${esc(s.school)}</td><td>${esc(s.supervisor||'-')}</td><td>${esc(s.examiner||'-')}</td><td>${esc(s.note||'Sesuai Jadwal')}</td><td><button type="button" class="icon-btn" title="Edit" aria-label="Edit" data-edit-schedule="${esc(s.id)}">${IC.edit}</button> <button type="button" class="icon-btn icon-danger" title="Hapus" aria-label="Hapus" data-delete-schedule="${esc(s.id)}">${IC.trash}</button></td></tr>`).join('')}</tbody></table></div><div class="table-foot"><span>${currentStudents.filter(s=>s.day).length} peserta terjadwal</span><span>Filter tanggal/penguji dan cetak jadwal tersedia</span></div></section><div class="hint-box">Peringatan bentrok memeriksa penggunaan ruang seminar yang sama serta jadwal guru penguji dan pembimbing yang bertumpang tindih.</div>`}
function scheduleForm(){let available=periodStudents().slice().sort((a,b)=>a.name.localeCompare(b.name));let today='2026-12-08';modal('Tambah Jadwal Seminar',`<form id="scheduleForm" class="form-grid"><div class="field full"><label>Peserta / Siswa</label><select id="scheduleStudent" required ${available.length?'':'disabled'}>${available.map(s=>`<option value="${esc(s.id)}">${esc(s.name)} — ${esc(s.nis||'NIS belum diisi')}</option>`).join('')}</select>${available.length?'':'<small class="sub">Tidak ada siswa pada periode aktif.</small>'}</div><div class="field"><label>Tanggal Seminar</label><input id="newScheduleDate" type="date" value="${today}" required></div><div class="field"><label>Waktu Mulai</label><input id="newScheduleTime" type="time" value="08:00" required></div><div class="field"><label>Durasi (menit)</label><input id="newScheduleDuration" type="number" min="5" step="5" value="20" required></div><div class="field"><label>Tempat PKL</label><input id="newSchedulePlace" placeholder="Tempat PKL"></div><div class="field full"><label>Tempat Seminar *</label><input id="newScheduleVenue" list="seminarRoomOptions" placeholder="Pilih / ketik ruang seminar" required><datalist id="seminarRoomOptions">${seminarRooms.map(r=>`<option value="${esc(r)}"></option>`).join('')}</datalist></div><div class="field"><label>Guru Pembimbing / Moderator</label><select id="newScheduleSupervisor"><option value="">Pilih guru pembimbing</option>${teachers.filter(t=>teacherRoles(t).includes('pembimbing')).map(t=>`<option>${esc(t.name)}</option>`).join('')}</select></div><div class="field"><label>Guru Penguji</label><select id="newScheduleExaminer"><option value="">Pilih guru penguji</option>${teachers.filter(t=>teacherRoles(t).includes('penguji')).map(t=>`<option>${esc(t.name)}</option>`).join('')}</select></div><div class="field full"><label>Keterangan</label><textarea id="newScheduleNote" placeholder="Catatan jadwal seminar..."></textarea></div><div class="field full modal-actions"><button type="button" class="btn btn-outline" data-close>Batal</button><button type="submit" class="btn btn-primary">Simpan Jadwal</button></div></form>`);$('#scheduleForm').onsubmit=e=>{e.preventDefault();let student=students.find(x=>x.id===$('#scheduleStudent').value);if(!student)return;let dateValue=$('#newScheduleDate').value,time=$('#newScheduleTime').value,duration=Number($('#newScheduleDuration').value)||20,venue=$('#newScheduleVenue').value.trim();if(!dateValue||!venue){toast('Tanggal dan tempat seminar wajib diisi.');return}let examiner=$('#newScheduleExaminer').value,supervisor=$('#newScheduleSupervisor').value,conflict=seminarConflict(student,dateValue,time,duration,venue,examiner,supervisor);if(!warnSeminarConflict(conflict,venue,examiner))return;let d=new Date(dateValue+'T00:00:00'),day=new Intl.DateTimeFormat('id-ID',{weekday:'long',day:'2-digit',month:'long',year:'numeric'}).format(d);student.day=day.charAt(0).toUpperCase()+day.slice(1);student.date=day.replace(/^.+?,\s*/,'');student.time=time.replace(':','.')+' WITA';student.duration=duration;student.school=$('#newSchedulePlace').value||student.school;student.venue=venue;student.supervisor=$('#newScheduleSupervisor').value;student.examiner=$('#newScheduleExaminer').value;student.note=$('#newScheduleNote').value||'Jadwal seminar';student.status=student.status||'pending';closeModal();toast(conflict.length?'Jadwal disimpan dengan catatan bentrok.':'Jadwal seminar berhasil ditambahkan.');render()}}
function printSchedule(){let selected=$('#schedulePrintDay')?.value||'',examiner=$('#schedulePrintExaminer')?.value||'';let rows=periodStudents().filter(s=>s.day&&(!selected||s.day===selected)&&(!examiner||s.examiner===examiner)).sort((a,b)=>(seminarDateKey(a.day)+' '+a.time).localeCompare(seminarDateKey(b.day)+' '+b.time));if(!rows.length){toast('Tidak ada jadwal sesuai filter.');return}let title='JADWAL SEMINAR PKL'+(selected?' — '+selected:'')+(examiner?' — PENGUJI '+examiner:'');let css=`<style>body{font:11px Arial,sans-serif;color:#17283d;margin:18mm}h1{text-align:center;font-size:18px;margin:0 0 5px}.sub{text-align:center;margin:0 0 18px;color:#53657a}table{width:100%;border-collapse:collapse}th,td{border:1px solid #9eacbc;padding:6px 7px;text-align:left;vertical-align:top}th{background:#eaf1f8}.foot{margin-top:12px;font-weight:bold}@media print{body{margin:12mm}}</style>`;let body=`<h1>${esc(title)}</h1><p class="sub">SMK NEGERI 2 SEBULU · PROGRAM KEAHLIAN TEKNIK OTOMOTIF</p><table><thead><tr><th>No.</th><th>Hari / Tanggal</th><th>Waktu</th><th>Durasi</th><th>Nama Siswa</th><th>Tempat Seminar</th><th>Guru Pembimbing</th><th>Penguji</th></tr></thead><tbody>${rows.map((s,i)=>`<tr><td>${i+1}</td><td>${esc(s.day)}</td><td>${esc(s.time)}</td><td>${esc(s.duration||20)} menit</td><td>${esc(s.name)}</td><td>${esc(s.venue||'-')}</td><td>${esc(s.supervisor||'-')}</td><td>${esc(s.examiner||'-')}</td></tr>`).join('')}</tbody></table><p class="foot">Jumlah peserta: ${rows.length}</p>`;let w=window.open('','_blank');if(!w){toast('Izinkan pop-up browser untuk membuka halaman cetak.');return}w.document.write(`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${esc(title)}</title>${css}</head><body>${body}<p><button class="no-print" onclick="window.print()">Cetak / Simpan PDF</button></p><script>setTimeout(()=>window.print(),500)<\/script></body></html>`);w.document.close()}
function studentPage(){return `<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Data Siswa</h3><div class="panel-sub">Kelola peserta seminar, ubah, hapus, dan impor data secara massal.</div></div><div class="toolbar"><input class="search" id="search" placeholder="Cari siswa..."><button class="btn btn-outline btn-sm" id="downloadStudentTemplate">Unduh Template CSV</button><button class="btn btn-outline btn-sm" id="importStudents">⇧ Import CSV</button><input id="studentFile" type="file" accept=".csv,text/csv" hidden><button class="btn btn-primary btn-sm" data-add="Data Siswa">＋ Tambah Siswa</button></div></div><div class="table-wrap"><table id="dataTable"><thead><tr><th>Nama Siswa</th><th>NIS</th><th>Kelas</th><th>Tempat PKL</th><th>Angkatan</th><th>Guru Pembimbing</th><th>Penguji</th><th>Jadwal</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${periodStudents().map(s=>`<tr><td><strong>${esc(s.name)}</strong></td><td>${esc(s.nis||'—')}</td><td>${esc(s.kelas||'—')}</td><td>${esc(s.school)}</td><td>${esc(s.angkatan||cohort)}</td><td>${esc(s.supervisor||'—')}</td><td>${esc(s.examiner||'—')}</td><td>${esc(s.time||'—')}<small class="sub">${esc(s.date||'Belum dijadwalkan')}</small></td><td>${status(s.status)}</td><td><button type="button" class="icon-btn" title="Edit" aria-label="Edit" data-edit-student="${esc(s.id)}">${IC.edit}</button> <button type="button" class="icon-btn icon-danger" title="Hapus" aria-label="Hapus" data-delete-student="${esc(s.id)}">${IC.trash}</button> <button type="button" class="icon-btn" title="Cetak hasil penilaian individu" aria-label="Cetak hasil penilaian" data-print-student="${esc(s.id)}">${IC.print}</button></td></tr>`).join('')}</tbody></table></div><div class="table-foot"><span>${periodStudents().length} siswa pada periode aktif</span><span>Import menerima file CSV UTF-8</span></div></section><div class="hint-box">Format kolom CSV: <b>NIS, Nama, Kelas, Tempat PKL, Angkatan</b>. Sistem akan melewati NIS yang sudah terdaftar.</div>`}
function downloadStudentTemplate(){let csv='NIS,Nama,Kelas,Tempat PKL,Angkatan\n220101007,Contoh Siswa,XII TKRO 1,Bengkel Contoh,2026';downloadBlob('\ufeff'+csv,'template_import_siswa.csv','text/csv;charset=utf-8')}
function downloadBlob(content,name,type){let a=document.createElement('a'),url=URL.createObjectURL(new Blob([content],{type}));a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}
function parseCSV(text){let rows=[],row=[],cell='',q=false;for(let i=0;i<text.length;i++){let c=text[i];if(c==='"'&&q&&text[i+1]==='"'){cell+='"';i++}else if(c==='"')q=!q;else if(c===','&&!q){row.push(cell.trim());cell=''}else if((c==='\n'||c==='\r')&&!q){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell.trim());if(row.some(Boolean))rows.push(row);row=[];cell=''}else cell+=c}row.push(cell.trim());if(row.some(Boolean))rows.push(row);return rows}
function importStudents(e){let f=e.target.files[0];if(!f)return;let reader=new FileReader();reader.onload=()=>{let rows=parseCSV(String(reader.result).replace(/^\ufeff/,''));if(rows.length<2){toast('CSV kosong atau tidak memiliki data.');return}let head=rows.shift().map(x=>x.toLowerCase().trim()),idx=k=>head.indexOf(k),required=['nis','nama','kelas','tempat pkl'];if(required.some(k=>idx(k)<0)){toast('Kolom wajib: NIS, Nama, Kelas, Tempat PKL.');return}let added=0,skipped=0;rows.forEach(r=>{let nis=r[idx('nis')],name=r[idx('nama')];if(!nis||!name||students.some(s=>s.nis===nis)){skipped++;return}students.push({id:String(Date.now()+Math.random()),nis,name,periodId:activePeriod().id,kelas:r[idx('kelas')]||'-',school:r[idx('tempat pkl')]||'-',date:'Belum dijadwalkan',time:'-',examiner:'',status:'pending',score:null,angkatan:idx('angkatan')>=0?(r[idx('angkatan')]||cohort):cohort,periodId:activePeriod().id});added++});toast(`Import selesai: ${added} ditambahkan, ${skipped} dilewati.`);render()};reader.readAsText(f);e.target.value=''}
function assignmentPage(){let isSupervisor=assignmentTab==='supervisor';let field=isSupervisor?'supervisor':'examiner';let heading=isSupervisor?'Penugasan Guru Pembimbing':'Penugasan Guru Penguji';let desc=isSupervisor?'Tetapkan guru pembimbing PKL untuk beberapa siswa sekaligus.':'Pilih beberapa siswa dan tetapkan guru penguji dalam satu proses.';return `<section class="panel"><div class="panel-head"><div><h3 class="panel-title">Pengaturan Penugasan</h3><div class="panel-sub">Kelola pembimbing PKL dan penguji seminar melalui tab berikut.</div></div></div><div class="panel-body"><div class="assignment-tabs"><button class="assignment-tab ${isSupervisor?'active':''}" data-assignment-tab="supervisor">Guru Pembimbing</button><button class="assignment-tab ${!isSupervisor?'active':''}" data-assignment-tab="examiner">Guru Penguji</button></div><div class="assignment-intro"><div><h3>${heading}</h3><p>${desc}</p></div><span class="status scheduled">Input massal</span></div><div class="form-grid"><div class="field"><label>${isSupervisor?'Guru Pembimbing':'Guru Penguji'}</label><select id="batchTeacher">${teachers.filter(t=>teacherRoles(t).includes(isSupervisor?'pembimbing':'penguji')).map(t=>`<option>${esc(t.name)}</option>`).join('')}</select></div><div class="field"><label>Periode Aktif</label><input value="${esc(activePeriod().name)}" disabled></div></div><div class="assign-filters"><div class="field"><label for="search">Cari siswa</label><input class="search" id="search" placeholder="Nama, NIS, tempat PKL..."></div><div class="field"><label for="assignKelas">Kelas</label><select id="assignKelas"><option value="">Semua kelas</option>${[...new Set(periodStudents().map(x=>x.kelas||'—'))].sort().map(k=>`<option value="${esc(k)}">${esc(k)}</option>`).join('')}</select></div><div class="field"><label for="assignStatus">Status penugasan</label><select id="assignStatus"><option value="">Semua siswa</option><option value="0">Belum ditugaskan (${periodStudents().filter(x=>!x[field]).length})</option><option value="1">Sudah ditugaskan (${periodStudents().filter(x=>x[field]).length})</option></select></div></div><div class="toolbar" style="margin:4px 0 16px"><button class="btn btn-primary btn-sm" id="applyBatch">${isSupervisor?'Terapkan pembimbing':'Terapkan penguji'}</button></div><div class="table-wrap"><table id="dataTable"><thead><tr><th><input type="checkbox" id="selectAllStudents" aria-label="Pilih semua"></th><th>Nama Siswa</th><th>NIS</th><th>Kelas</th><th>Tempat PKL</th><th>Guru Pembimbing</th><th>Guru Penguji</th></tr></thead><tbody>${periodStudents().map(s=>`<tr data-kelas="${esc(s.kelas||'—')}" data-assigned="${s[field]?'1':'0'}"><td><input type="checkbox" data-student-check value="${s.id}"></td><td><strong>${esc(s.name)}</strong></td><td>${esc(s.nis)}</td><td>${esc(s.kelas)}</td><td>${esc(s.school)}</td><td>${esc(s.supervisor||'Belum ditugaskan')}</td><td>${esc(s.examiner||'Belum ditugaskan')}</td></tr>`).join('')}</tbody></table></div><div class="table-foot"><span>${periodStudents().length} siswa</span><span>Pilih satu atau banyak siswa</span></div></div></section><div class="hint-box">Penugasan baru akan menggantikan ${isSupervisor?'guru pembimbing':'guru penguji'} sebelumnya pada siswa yang dipilih. Data penugasan lainnya, jadwal, dan nilai tidak dihapus.</div>`}
function applyBatchAssignment(){let ids=$$('[data-student-check]:checked').map(x=>x.value),teacher=$('#batchTeacher').value;if(!ids.length){toast('Pilih minimal satu siswa.');return}let field=assignmentTab==='supervisor'?'supervisor':'examiner';students.filter(s=>ids.includes(s.id)).forEach(s=>s[field]=teacher);toast(`${ids.length} siswa ditugaskan kepada ${teacher}.`);render()}
function printReport(type,studentId){let title='',subtitle='',body='';const css=`<style>body{font:12px Arial,sans-serif;color:#17283d;margin:28px}h1{font-size:20px;margin:0 0 5px}p{color:#53657a;margin:4px 0 18px}.head{text-align:center;border-bottom:2px solid #173b68;padding-bottom:14px;margin-bottom:18px}.meta{display:grid;grid-template-columns:1fr 1fr;gap:0;border:1px solid #b8c3d0;margin:14px 0 18px}.meta>span{display:block;padding:9px 11px;line-height:1.65;border-bottom:1px solid #d7dee7}.meta>span:nth-child(odd){border-right:1px solid #d7dee7}.meta>span:nth-last-child(-n+2){border-bottom:0}.identity-title{font-weight:700;background:#edf3fa;padding:8px 10px;border:1px solid #b8c3d0;border-bottom:0;margin-top:12px}.identity-grid{width:100%;border-collapse:collapse;margin:0 0 18px}.identity-grid td{width:33.33%;height:38px;padding:8px 10px;vertical-align:middle}table{width:100%;border-collapse:collapse}th,td{border:1px solid #b8c3d0;padding:8px;text-align:left;font-size:11px}th{background:#edf3fa}.sign{display:flex;justify-content:space-around;margin-top:55px;text-align:center}.sign div{width:220px}.line{border-top:1px solid #333;margin-top:65px;padding-top:7px}@media print{body{margin:12mm}.no-print{display:none}}@media(max-width:600px){.assignment-tabs{flex-wrap:wrap}.assignment-intro{align-items:flex-start;flex-direction:column}}</style>`;
if(type==='cohort'){title='REKAP NILAI SEMINAR PKL ANGKATAN '+cohort;subtitle='Daftar hasil penilaian seluruh peserta';body=`<table><thead><tr><th>No</th><th>Nama Siswa</th><th>NIS</th><th>Kelas</th><th>Tempat PKL</th><th>Guru Pembimbing</th><th>Penguji</th><th>Jadwal</th><th>Nilai</th><th>Predikat</th><th>Status</th></tr></thead><tbody>${periodStudents().map((s,i)=>`<tr><td>${i+1}</td><td>${esc(s.name)}</td><td>${esc(s.nis)}</td><td>${esc(s.kelas)}</td><td>${esc(s.school)}</td><td>${esc(s.supervisor||'-')}</td><td>${esc(s.examiner||'-')}</td><td>${esc(s.day||'-')}<br>${esc(s.time||'-')}</td><td>${s.score==null?'-':s.score.toFixed(2)}</td><td>${s.score==null?'-':grade(s.score)}</td><td>${s.status==='done'?'Selesai':'Belum dinilai'}</td></tr>`).join('')}</tbody></table><p style="margin-top:14px">Jumlah peserta: ${periodStudents().length} · Sudah dinilai: ${periodStudents().filter(s=>s.status==='done').length}</p>`}
if(type==='individual'){let s=periodStudents().find(x=>x.id===(studentId||($('#individualStudent')&&$('#individualStudent').value)))||periodStudents()[0];if(!s){toast('Tidak ada siswa pada periode aktif.');return}title='HASIL PENILAIAN INDIVIDU';subtitle='Seminar Praktik Kerja Lapangan';body=`<div class="identity-title">IDENTITAS PESERTA</div><table class="identity-grid"><tbody><tr><td><b>Nama Siswa</b><br>${esc(s.name)}</td><td><b>NIS</b><br>${esc(s.nis)}</td><td><b>Kelas</b><br>${esc(s.kelas)}</td></tr><tr><td><b>Tempat PKL</b><br>${esc(s.school)}</td><td><b>Guru Pembimbing</b><br>${esc(s.supervisor||'-')}</td><td><b>Angkatan</b><br>${cohort}</td></tr><tr><td><b>Hari / Tanggal</b><br>${esc(s.day||'-')}</td><td><b>Waktu</b><br>${esc(s.time||'-')} WITA</td><td><b>Durasi</b><br>${esc(s.duration||20)} menit</td></tr><tr><td colspan="3"><b>Guru Penguji</b><br>${esc(s.examiner||'-')}</td></tr></tbody></table><table><thead><tr><th>No</th><th>Indikator Penilaian</th><th>Bobot</th><th>Nilai</th><th>Nilai Bobot</th></tr></thead><tbody>${indicators.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x[0])}</td><td>${x[1]}%</td><td>${s.status==='done'&&s.indicatorScores?s.indicatorScores[i]:'-'}</td><td>${s.status==='done'&&s.indicatorScores?(s.indicatorScores[i]*x[1]/100).toFixed(2):'-'}</td></tr>`).join('')}</tbody></table><h3>Nilai Akhir: ${s.score==null?'Belum dinilai':Number(s.score).toFixed(2)} · Predikat ${s.score==null?'—':grade(s.score)}</h3><p><b>Catatan Penguji:</b> ${esc(s.assessmentNote||'-')}</p><p><b>Rekomendasi:</b> ${esc(s.recommendation||'-')}</p><div class="sign"><div>Penguji<div class="line">${esc(s.examiner||'........................')}</div></div><div>Peserta Seminar<div class="line">${esc(s.name)}</div></div></div>`}
if(type==='examiner'){let examiner=$('#formExaminer').value;title='FORM PENILAIAN SEMINAR PKL';subtitle='Lembar penilaian penguji';body=`<div class="meta"><span>Nama Penguji: <b>${esc(examiner)}</b><br>Angkatan: ${cohort}</span><span>Hari/Tanggal: ................................<br>Tempat: ................................</span></div><div class="identity-title">IDENTITAS PESERTA</div><table class="identity-grid"><tbody><tr><td><b>Nama Siswa</b><br>................................................</td><td><b>NIS</b><br>............................</td><td><b>Kelas</b><br>............................</td></tr><tr><td><b>Tempat PKL</b><br>................................</td><td><b>Guru Pembimbing</b><br>................................</td><td><b>Angkatan</b><br>${cohort}</td></tr></tbody></table><table><thead><tr><th>No</th><th>Indikator Penilaian</th><th>Bobot</th><th>Nilai (0–100)</th><th>Nilai Bobot</th></tr></thead><tbody>${indicators.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x[0])}</td><td>${x[1]}%</td><td style="height:32px"></td><td></td></tr>`).join('')}</tbody></table><h3>Nilai Akhir: ....................................</h3><p>Catatan dan rekomendasi penguji:</p><p style="height:65px;border-bottom:1px dotted #777"></p><div class="sign"><div>Penguji<div class="line">${esc(examiner)}</div></div><div>Mengetahui,<div class="line">Ketua Program Keahlian</div></div></div>`}
let w=window.open('','_blank');if(!w){toast('Izinkan pop-up browser untuk membuka halaman cetak.');return}w.document.write(`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${title}</title>${css}</head><body><div class="head"><h1>${title}</h1><p>${subtitle}</p><b>SMK NEGERI 2 SEBULU</b></div>${body}<p class="no-print" style="margin-top:24px"><button onclick="window.print()">Cetak / Simpan PDF</button></p><script>setTimeout(()=>window.print(),500)<\/script></body></html>`);w.document.close()}

function toast(msg){let t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('show'),2600)}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
