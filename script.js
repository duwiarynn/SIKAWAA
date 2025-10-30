// Data untuk game
const gameData = {
    level1: [
        {
            question: "Aku tuku 2 buku = ꦲꦏꦸꦠꦸꦏꦸ꧇꧒꧇ꦧꦸꦏꦸ꧉",
            options: ["Bener", "Salah"],
            correct: 0,
            explanation: "Penulisan angka Jawa sudah benar, diapit oleh pada pangkat (꧇)"
        },
        {
            question: "Budi diparingi arta simbah 4000 rupiyah. ꦧꦸꦢꦶꦢꦶꦥꦼꦫꦶꦔꦶꦲꦂꦠꦼꦱꦶꦩ꧀ꦧꦃ꧔꧐꧐꧐ꦫꦶꦸꦥꦼꦶꦪꦃ꧉",
            options: ["Bener", "Salah"],
            correct: 1,
            explanation: "Salah, boten diapit pada pangkat (angka 4000 tidak diapit ꧇)"
        },
        {
            question: "Ibu tumbas tahu 10 lan tempe 3. ꦆꦧꦸꦠꦸꦩ꧀ꦧꦱ꧀ꦠꦲꦸ꧇꧑꧐꧇ꦭꦤ꧀ꦠꦺꦩ꧀ꦥꦺ꧇꧓꧇꧉",
            options: ["Bener", "Salah"],
            correct: 0,
            explanation: "Penulisan angka Jawa sudah benar, kedua angka (10 dan 3) diapit pada pangkat"
        },
         {
            question: "Bapak wangsul tabuh 5 sore. ꦧꦥꦼꦏꦮꦁꦱꦸꦭꦠꦧꦸꦃ꧇꧔꧇ꦱꦺꦴꦫꦺ꧉",
            options: ["Bener", "Salah"],
            correct: 1,
            explanation: "Salah, ingkang dipunserat angka 4 (seharusnya angka 5)"
        },
        {
            question: "Candra tuku sate cacahe 10 regane 9000 rupiyah. ꦕꦤ꧀ꦢꦿꦠꦸꦏꦸꦱꦠꦺꦕꦕꦃꦤꦺ꧑꧐ꦫꦺꦒꦤꦺ꧇꧙꧐꧐꧐꧇ꦫꦸꦥꦶꦪꦃ꧉",
            options: ["Bener", "Salah"],
            correct: 1,
            explanation: "Salah, boten wonten pada pangkat ing angka 10 (angka 10 tidak diapit ꧇)"
        },
        {
            question: "Indonesia merdeka taun 1945. ꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦩꦼꦂꦢꦺꦏꦠꦲꦸꦤ꧀꧇꧑꧙꧔꧕꧉",
            options: ["Bener", "Salah"],
            correct: 0,
            explanation: "Penulisan angka Jawa sudah benar"
        },
        {
            question: "Jihad gadhah iwak abang 2, kuning 3, putih 5 ing akuarium. ꦗꦶꦲꦢꦒꦝꦃꦲꦶꦮꦏ꧀ꦲꦧꦁ꧇꧒꧇ꦏꦸꦤꦶꦁ꧇꧓꧇ꦥꦸꦠꦶꦃ꧇꧔꧇ꦲꦁꦏꦸꦲꦫꦶꦲꦸꦩ꧉",
            options: ["Bener", "Salah"],
            correct: 1,
            explanation: "Salah, menika angka 4 (seharusnya angka 5 untuk 'putih')"
        },
        {
            question: "Daleme dinda ana ing Jalan Banjararum 5 Yogyakarta. ꦢꦭꦺꦩꦺꦢꦶꦤ꧀ꦢꦲꦤꦲꦶꦁꦗꦭꦤ꧀ꦧꦚ꧀ꦗꦫꦫꦸꦩ꧇꧕꧇ꦔꦾꦺꦴꦒꦾꦏꦂꦠ꧉",
            options: ["Bener", "Salah"],
            correct: 0,
            explanation: "Penulisan angka Jawa sudah benar"
        },
        {
            question: "Simbahku saking bapak gadhah anak 5, wadon 3, lanang 2. ꦱꦶꦩ꧀ꦧꦃꦏꦸꦱꦏꦶꦁꦧꦥꦏ꧀ꦒꦝꦃꦲꦤꦏ꧇꧕꧇ꦮꦢꦺꦴꦤ꧇꧓꧇ꦭꦤꦁ꧇꧒꧇꧉",
            options: ["Bener", "Salah"],
            correct: 0,
            explanation: "Penulisan angka Jawa sudah benar"
        },
        {
            question: "Bapak kondur tabuh 16.15 dene ibu wangsul tabuh 15.00. ꦧꦥꦏ꧀ꦏꦺꦴꦤ꧀ꦢꦸꦂꦠꦧꦸꦃ꧇꧑꧖꧈꧑꧕꧇ꦢꦺꦤꦺꦲꦶꦧꦸꦮꦁꦱꦸꦭꦠꦧꦸꦃ꧇꧑꧕꧈꧐꧐꧇꧉",
            options: ["Bener", "Salah"],
            correct: 0,
            explanation: "Penulisan angka Jawa sudah benar"
        }
    ],
    level2: [
        {
            question: "Upacara dinten senin dipunwiwiti tabuh 07.30.",
            options: [
                "ꦲꦸꦥꦕꦫꦢꦶꦤ꧀ꦠꦺꦤ꧀ꦱꦼꦤꦶꦤ꧀ꦢꦶꦥꦸꦤ꧀ꦮꦶꦮꦶꦠꦶꦠꦧꦸꦃ꧇꧐꧗꧈꧓꧐꧇꧉",
                "ꦲꦸꦥꦕꦫꦢꦶꦤ꧀ꦠꦺꦤ꧀ꦱꦼꦤꦶꦤ꧀ꦢꦶꦥꦸꦤ꧀ꦮꦶꦮꦶꦠꦶꦠꦧꦸꦃ꧇꧐꧗꧈꧓꧑꧇꧉",
                "ꦲꦸꦥꦕꦫꦢꦶꦤ꧀ꦠꦺꦤ꧀ꦱꦼꦤꦶꦤ꧀ꦢꦶꦥꦸꦤ꧀ꦮꦶꦮꦶꦠꦶꦠꦧꦸꦃ꧇꧐꧘꧈꧓꧐꧇꧉",
                "ꦲꦸꦥꦕꦫꦢꦶꦤ꧀ꦠꦺꦤ꧀ꦱꦼꦤꦶꦤ꧀ꦢꦶꦥꦸꦤ꧀ꦮꦶꦮꦶꦠꦶꦠꦧꦸꦃ꧇꧐꧗꧈꧓꧐꧇꧉"
            ],
            correct: 0,
            explanation: "Jawaban a benar karena angka 07.30 ditulis dengan tepat: ꧇꧐꧗꧈꧓꧐꧇"
        },
        {
            question: "Sumpah pemuda dipunmangeti 28 Oktober.",
            options: [
                "ꦱꦸꦩ꧀ꦥꦃꦥꦼꦩꦸꦢꦢꦶꦥꦸꦤ꧀ꦩꦔꦺꦠꦶ꧇꧒꧘ꦆꦏ꧀ꦠꦺꦴꦧꦼꦂ꧉",
                "ꦱꦸꦩ꧀ꦥꦃꦥꦼꦩꦸꦢꦢꦶꦥꦸꦤ꧀ꦩꦔꦺꦠꦶ꧇꧓꧙꧇ꦆꦏ꧀ꦠꦺꦴꦧꦼꦂ꧉",
                "ꦱꦸꦩ꧀ꦥꦃꦥꦼꦩꦸꦢꦢꦶꦥꦸꦤ꧀ꦩꦔꦺꦠꦶ꧇꧒꧘꧇ꦆꦏ꧀ꦠꦺꦴꦧꦼꦂ꧉",
                "ꦱꦸꦩ꧀ꦥꦃꦥꦼꦩꦸꦢꦢꦶꦥꦸꦤ꧀ꦩꦔꦺꦠꦶ꧇꧒꧙꧇ꦆꦏ꧀ꦠꦺꦴꦧꦼꦂ꧉"
            ],
            correct: 2,
            explanation: "Jawaban c benar karena angka 28 ditulis dengan tepat: ꧇꧒꧘꧇ dan diapit pada pangkat"
        },
         {
            question: "Tanggal 21 Mei 2004 kula lair ing donya.",
            options: [
                "ꦠꦁꦒꦭ꧀꧇꧒꧑꧇ꦩꦺꦆ꧇꧒꧐꧐꧔꧇ꦏꦸꦭꦭꦲꦶꦂꦲꦶꦁꦢꦺꦴꦚꦗ꧉",
                "ꦠꦁꦒꦭ꧀꧇꧒꧑꧇ꦩꦺꦆ꧇꧓꧐꧐꧕꧇ꦏꦸꦭꦭꦲꦶꦂꦲꦶꦁꦢꦺꦴꦚꦗ꧉",
                "ꦠꦁꦒꦭ꧀꧇꧒꧑꧇ꦩꦺꦆ꧇꧒꧐꧐꧕꧇ꦏꦸꦭꦭꦲꦶꦂꦲꦶꦁꦢꦺꦴꦚꦗ꧉",
                "ꦠꦁꦒꦭ꧀꧇꧒꧑꧇ꦩꦺꦆ꧇꧒꧐꧐꧔꧇ꦏꦸꦭꦭꦲꦶꦂꦲꦶꦁꦢꦺꦴꦚꦗ꧉"
            ],
            correct: 3,
            explanation: "Jawaban d benar karena angka 2004 ditulis dengan tepat: ꧇꧒꧐꧐꧔꧇"
        },
        {
            question: "Jarak omabe udin karo kampus 15 kilometer.",
            options: [
                "ꦗꦫꦏ꧀ꦲꦺꦴꦩꦲꦺꦈꦢꦶꦤ꧀ꦏꦫꦺꦴꦏꦩ꧀ꦥꦸꦱ꧇꧑꧕꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ꧉",
                "ꦗꦫꦏ꧀ꦲꦺꦴꦩꦲꦺꦈꦢꦶꦤ꧀ꦏꦫꦺꦴꦏꦩ꧀ꦥꦸꦱ꧇꧑꧔꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ꧉",
                "ꦗꦫꦏ꧀ꦲꦺꦴꦩꦲꦺꦈꦢꦶꦤ꧀ꦏꦫꦺꦴꦏꦩ꧀ꦥꦸꦱ꧇꧕꧑꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ꧉",
                "ꦗꦫꦏ꧀ꦲꦺꦴꦩꦲꦺꦈꦢꦶꦤ꧀ꦏꦫꦺꦴꦏꦩ꧀ꦥꦸꦱ꧇꧑꧕꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ꧉"
            ],
            correct: 0,
            explanation: "Jawaban a benar karena angka 15 ditulis dengan tepat: ꧇꧑꧕꧇"
        },
        {
            question: "Ucok ngarit suket 1 bagor kanggo makani 2 sapi.",
            options: [
                "ꦈꦕꦺꦴꦏ꧀ꦔꦫꦶꦠ꧀ꦱꦸꦏꦼꦠ꧇꧑꧇ꦧꦒꦺꦴꦂꦏꦁꦒꦺꦴꦩꦏꦤꦶ꧇꧒꧇ꦱꦥꦶ꧉",
                "ꦈꦕꦺꦴꦏ꧀ꦔꦫꦶꦠ꧀ꦱꦸꦏꦼꦠ꧇꧑꧇ꦧꦒꦺꦴꦂꦏꦁꦒꦺꦴꦩꦏꦤꦶ꧇꧓꧇ꦱꦥꦶ꧉",
                "ꦈꦕꦺꦴꦏ꧀ꦔꦫꦶꦠ꧀ꦱꦸꦏꦼꦠ꧇꧙꧇ꦧꦒꦺꦴꦂꦏꦁꦒꦺꦴꦩꦏꦤꦶ꧇꧓꧇ꦱꦥꦶ꧉",
                "ꦈꦕꦺꦴꦏ꧀ꦔꦫꦶꦠ꧀ꦱꦸꦏꦼꦠ꧇꧑꧇ꦧꦒꦺꦴꦂꦏꦁꦒꦺꦴꦩꦏꦤꦶ꧇꧒꧇ꦱꦥꦶ꧉"
            ],
            correct: 3,
            explanation: "Jawaban d benar karena angka 1 dan 2 ditulis dengan tepat: ꧇꧑꧇ dan ꧇꧒꧇"
        },
        {
            question: "Kipasku regane 175.000 rupiyah.",
            options: [
                "ꦏꦶꦥꦱ꧀ꦏꦸꦫꦺꦒꦤꦺ꧇꧙꧗꧕꧈꧐꧐꧐꧇ꦫꦸꦥꦶꦪꦃ꧉",
                "ꦏꦶꦥꦱ꧀ꦏꦸꦫꦺꦒꦤꦺ꧇꧑꧗꧔꧈꧐꧐꧐꧇ꦫꦸꦥꦶꦪꦃ꧉",
                "ꦏꦶꦥꦱ꧀ꦏꦸꦫꦺꦒꦤꦺ꧇꧑꧗꧕꧈꧐꧐꧐꧇ꦫꦸꦥꦶꦪꦃ꧉",
                "ꦏꦶꦥꦱ꧀ꦏꦸꦫꦺꦒꦤꦺ꧇꧙꧗꧔꧈꧐꧐꧐꧇ꦫꦸꦥꦶꦪꦃ꧉"
            ],
            correct: 2,
            explanation: "Jawaban c benar karena angka 175.000 ditulis dengan tepat: ꧇꧑꧗꧕꧈꧐꧐꧐꧇"
        },
        {
            question: "Wonten maneka buah : apel 5, jeruk 2, mangga 6, anggur 1, kelengkeng 12 ing kulkas.",
            options: [
                "ꦮꦺꦴꦤ꧀ꦠꦺꦤ꧀ꦩꦤꦺꦏꦧꦸꦮꦃꦲꦥꦼꦭ꧀꧇꧔꧇ꦗꦼꦫꦸꦏ꧀꧇꧒꧇ꦩꦁꦒ꧇꧖꧇ꦲꦁꦒꦸꦂ꧇꧑꧇ꦏꦼꦭꦼꦁꦏꦁ꧇꧑꧒꧇ꦲꦶꦁꦏꦸꦭ꧀ꦏꦱ꧉",
                "ꦮꦺꦴꦤ꧀ꦠꦺꦤ꧀ꦩꦤꦺꦏꦧꦸꦮꦃꦲꦥꦼꦭ꧀꧇꧕꧇ꦗꦼꦫꦸꦏ꧀꧇꧓꧇ꦩꦁꦒ꧇꧖꧇ꦲꦁꦒꦸꦂ꧇꧑꧇ꦏꦼꦭꦼꦁꦏꦁ꧇꧑꧒꧇ꦲꦶꦁꦏꦸꦭ꧀ꦏꦱ꧉",
                "ꦮꦺꦴꦤ꧀ꦠꦺꦤ꧀ꦩꦤꦺꦏꦧꦸꦮꦃꦲꦥꦼꦭ꧀꧇꧕꧇ꦗꦼꦫꦸꦏ꧀꧇꧒꧇ꦩꦁꦒ꧇꧖꧇ꦲꦁꦒꦸꦂ꧇꧑꧇ꦏꦼꦭꦼꦁꦏꦁ꧇꧑꧓꧇ꦲꦶꦁꦏꦸꦭ꧀ꦏꦱ꧉",
                "ꦮꦺꦴꦤ꧀ꦠꦺꦤ꧀ꦩꦤꦺꦏꦧꦸꦮꦃꦲꦥꦼꦭ꧀꧇꧕꧇ꦗꦼꦫꦸꦏ꧀꧇꧒꧇ꦩꦁꦒ꧇꧖꧇ꦲꦁꦒꦸꦂ꧇꧑꧇ꦏꦼꦭꦼꦁꦏꦁ꧇꧑꧒꧇ꦲꦶꦁꦏꦸꦭ꧀ꦏꦱ꧉"
            ],
            correct: 3,
            explanation: "Jawaban d benar karena semua angka ditulis dengan tepat: apel 5 (꧕), jeruk 2 (꧒), mangga 6 (꧖), anggur 1 (꧑), kelengkeng 12 (꧑꧒)"
        },
        {
            question: "Biji ujian jono apik : basa indonesia 98, basa inggris 87, matematika 94.",
            options: [
                "ꦧꦶꦗꦶꦲꦸꦗꦶꦲꦤ꧀ꦗꦺꦴꦤꦺꦴꦲꦥꦶꦏ꧀ꦧꦱꦲꦶꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲ꧇꧑꧘꧇ꦧꦱꦲꦶꦁꦒꦿꦶꦱ꧇꧘꧗꧇ꦩꦠꦼꦩꦠꦶꦏ꧇꧙꧔꧇꧉",
                "ꦧꦶꦗꦶꦲꦸꦗꦶꦲꦤ꧀ꦗꦺꦴꦤꦺꦴꦲꦥꦶꦏ꧀ꦧꦱꦲꦶꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲ꧇꧙꧘꧇ꦧꦱꦲꦶꦁꦒꦿꦶꦱ꧇꧘꧙꧇ꦩꦠꦼꦩꦠꦶꦏ꧇꧙꧕꧇꧉",
                "ꦧꦶꦗꦶꦲꦸꦗꦶꦲꦤ꧀ꦗꦺꦴꦤꦺꦴꦲꦥꦶꦏ꧀ꦧꦱꦲꦶꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲ꧇꧑꧘꧇ꦧꦱꦲꦶꦁꦒꦿꦶꦱ꧇꧘꧗꧇ꦩꦠꦼꦩꦠꦶꦏ꧇꧙꧕꧇꧉",
                "ꦧꦶꦗꦶꦲꦸꦗꦶꦲꦤ꧀ꦗꦺꦴꦤꦺꦴꦲꦥꦶꦏ꧀ꦧꦱꦲꦶꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲ꧇꧙꧘꧇ꦧꦱꦲꦶꦁꦒꦿꦶꦱ꧇꧘꧗꧇ꦩꦠꦼꦩꦠꦶꦏ꧇꧙꧔꧇꧉"
            ],
            correct: 3,
            explanation: "Jawaban d benar karena angka 98 (꧙꧘), 87 (꧘꧗), dan 94 (꧙꧔) ditulis dengan tepat"
        },
        {
            question: "Sigit menyang kalimantan taun 2018 banjur bali taun 2026.",
            options: [
                "ꦱꦶꦒꦶꦠ꧀ꦩꦼꦚꦁꦏꦭꦶꦩꦤ꧀ꦠꦤ꧀ꦠꦲꦸꦤ꧀꧇꧓꧐꧑꧖꧇ꦧꦚ꧀ꦗꦸꦂꦧꦭꦶꦠꦲꦸꦤ꧀꧇꧒꧐꧒꧖꧇꧉",
                "ꦱꦶꦒꦶꦠ꧀ꦩꦼꦚꦁꦏꦭꦶꦩꦤ꧀ꦠꦤ꧀ꦠꦲꦸꦤ꧀꧇꧒꧐꧑꧘꧇ꦧꦚ꧀ꦗꦸꦂꦧꦭꦶꦠꦲꦸꦤ꧀꧇꧒꧐꧒꧖꧇꧉",
                "ꦱꦶꦒꦶꦠ꧀ꦩꦼꦚꦁꦏꦭꦶꦩꦤ꧀ꦠꦤ꧀ꦠꦲꦸꦤ꧀꧇꧓꧐꧑꧘꧇ꦧꦚ꧀ꦗꦸꦂꦧꦭꦶꦠꦲꦸꦤ꧀꧇꧒꧐꧒꧖꧇꧉",
                "ꦱꦶꦒꦶꦠ꧀ꦩꦼꦚꦁꦏꦭꦶꦩꦤ꧀ꦠꦤ꧀ꦠꦲꦸꦤ꧀꧇꧒꧐꧑꧖꧇ꦧꦚ꧀ꦗꦸꦂꦧꦭꦶꦠꦲꦸꦤ꧀꧇꧒꧐꧒꧖꧇꧉"
            ],
            correct: 1,
            explanation: "Jawaban b benar karena angka 2018 (꧇꧒꧐꧑꧘꧇) dan 2026 (꧇꧒꧐꧒꧖꧇) ditulis dengan tepat"
        },
        {
            question: "Jalan Kebonagung 16, Minggir 55562, nomor telepon 17567.",
            options: [
                "ꦗꦭꦤ꧀ꦏꦼꦧꦺꦴꦤꦒꦸꦁ꧇꧑꧖꧇ꦩꦶꦁꦒꦶꦂ꧇꧕꧕꧕꧖꧒꧇ꦤꦺꦴꦩꦺꦴꦂꦠꦼꦭꦺꦥꦺꦴꦤ꧀꧇꧑꧗꧕꧖꧗꧇꧉",
                "ꦗꦭꦤ꧀ꦏꦼꦧꦺꦴꦤꦒꦸꦁ꧇꧑꧘꧇ꦩꦶꦁꦒꦶꦂ꧇꧕꧕꧕꧖꧒꧇ꦤꦺꦴꦩꦺꦴꦂꦠꦼꦭꦺꦥꦺꦴꦤ꧀꧇꧑꧗꧔꧖꧗꧇꧉",
                "ꦗꦭꦤ꧀ꦏꦼꦧꦺꦴꦤꦒꦸꦁ꧇꧑꧖꧇ꦩꦶꦁꦒꦶꦂ꧇꧕꧕꧕꧖꧒꧇ꦤꦺꦴꦩꦺꦴꦂꦠꦼꦭꦺꦥꦺꦴꦤ꧀꧇꧙꧗꧕꧖꧗꧇꧉",
                "ꦗꦭꦤ꧀ꦏꦼꦧꦺꦴꦤꦒꦸꦁ꧇꧑꧘꧇ꦩꦶꦁꦒꦶꦂ꧇꧕꧕꧕꧖꧒꧇ꦤꦺꦴꦩꦺꦴꦂꦠꦼꦭꦺꦥꦺꦴꦤ꧀꧇꧑꧗꧕꧖꧗꧇꧉"
            ],
            correct: 0,
            explanation: "Jawaban a benar karena semua angka ditulis dengan tepat: 16 (꧑꧖), 55562 (꧕꧕꧕꧖꧒), 17567 (꧑꧗꧕꧖꧗)"
        }
    ],
    level3: [
        {
            latin: "28 Oktober",
            jawa: "꧇꧒꧘꧇ꦆꦏ꧀ꦠꦺꦴꦧꦼꦂ"
        },
        {
            latin: "1945 Indonesia Merdeka",
            jawa: "꧇꧑꧙꧔꧕꧇ꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺꦩꦼꦂꦢꦺꦏ"
        },
        {
            latin: "Aku kelas 8",
            jawa: "ꦲꦏꦸꦏꦼꦭꦼꦱ꧀꧇꧘꧇"
        },
         {
            latin: "2019 Pandemi teka ing Indonesia",
            jawa: "꧇꧒꧐꧑꧙꧇ꦥꦤ꧀ꦢꦺꦩꦶꦠꦺꦏꦲꦶꦁꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺ"
        },
        {
            latin: "02045",
            jawa: "꧇꧐꧒꧐꧔꧕꧇"
        },
        {
            latin: "170 meter",
            jawa: "꧇꧑꧗꧐꧇ꦩꦺꦠꦼꦂ"
        },
        {
            latin: "9167",
            jawa: "꧇꧙꧑꧖꧗꧇"
        },
         {
            latin: "2024",
            jawa: "꧇꧒꧐꧒꧔꧇"
        },
        {
            latin: "2154",
            jawa: "꧇꧒꧑꧕꧔꧇"
        },
        {
            latin: "190 centimeter",
            jawa: "꧇꧑꧙꧐꧇ꦕꦺꦤ꧀ꦠꦶꦩꦺꦠꦼꦂ"
        }
    ]
};

// Data untuk teka-teki silang
const crosswordData = {
    title: "Teka-Teki Silang Angka Jawa",
    description: "Isilah teka-teki silang berikut dengan angka Jawa yang tepat!",
    grid: [
        [null, null, null, null, null, null, null],
        [null, '1', '2', '3', '4', '5', null],
        [null, '6', null, null, null, null, null],
        [null, '7', null, null, null, null, null],
        [null, '8', null, null, null, null, null],
        [null, '9', null, null, null, null, null],
        [null, '10', null, null, null, null, null]
    ],
    questions: {
        across: [
            { number: 1, question: "Angka Jawa untuk 0", answer: "꧐", start: { row: 1, col: 1 }, length: 1 },
            { number: 2, question: "Angka Jawa untuk 1", answer: "꧑", start: { row: 1, col: 2 }, length: 1 },
            { number: 3, question: "Angka Jawa untuk 2", answer: "꧒", start: { row: 1, col: 3 }, length: 1 },
            { number: 4, question: "Angka Jawa untuk 3", answer: "꧓", start: { row: 1, col: 4 }, length: 1 },
            { number: 5, question: "Angka Jawa untuk 4", answer: "꧔", start: { row: 1, col: 5 }, length: 1 },
            { number: 6, question: "Angka Jawa untuk 5", answer: "꧕", start: { row: 2, col: 1 }, length: 1 },
            { number: 7, question: "Angka Jawa untuk 6", answer: "꧖", start: { row: 3, col: 1 }, length: 1 },
            { number: 8, question: "Angka Jawa untuk 7", answer: "꧗", start: { row: 4, col: 1 }, length: 1 },
            { number: 9, question: "Angka Jawa untuk 8", answer: "꧘", start: { row: 5, col: 1 }, length: 1 },
            { number: 10, question: "Angka Jawa untuk 9", answer: "꧙", start: { row: 6, col: 1 }, length: 1 }
        ],
        down: [
            { number: 1, question: "Lambang untuk nol dalam aksara Jawa", answer: "꧐", start: { row: 1, col: 1 }, length: 6 },
            { number: 2, question: "Angka setelah nol", answer: "꧑", start: { row: 1, col: 2 }, length: 6 },
            { number: 3, question: "Dua dalam aksara Jawa", answer: "꧒", start: { row: 1, col: 3 }, length: 6 },
            { number: 4, question: "Tiga dalam angka Jawa", answer: "꧓", start: { row: 1, col: 4 }, length: 6 },
            { number: 5, question: "Empat dalam hanacaraka", answer: "꧔", start: { row: 1, col: 5 }, length: 6 }
        ]
    }
};

// Variabel untuk teka-teki silang
let crosswordGame = {
    currentSelection: null,
    solvedCount: 0,
    startTime: null,
    timer: null,
    elapsedTime: 0
};

// Variabel global
let currentLevel = null;
let currentQuestion = 0;
let score = 0;
let draggedItem = null;

// ==================== FUNGSI UTILITAS ====================

// Fungsi untuk mengacak array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Fungsi untuk mengubah tampilan layar
function showScreen(screenId) {
    // Sembunyikan semua layar
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Tampilkan layar yang dipilih (aman)
    const target = document.getElementById(screenId);
    if (target) target.classList.add('active');

    // Jika masuk ke layar dolanan, inisialisasi papan memory (bukan crossword)
    if (screenId === 'dolanan') {
        setTimeout(() => {
            if (typeof initMemoryBoard === 'function') initMemoryBoard();
        }, 100);
    }
}

// Fungsi untuk memformat waktu
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// ==================== TEKA-TEKI SILANG ====================

// Mulai crossword, buat papan, dsb. (fungsi disesuaikan agar tidak bentrok nama)
function startCrosswordGame() {
    const crosswordElement = document.getElementById('crossword-game');
    const crosswordStats = document.getElementById('crossword-stats');
    const crosswordResult = document.getElementById('crossword-result');

    // Reset state
    crosswordGame = {
        currentSelection: null,
        solvedCount: 0,
        startTime: new Date(),
        timer: null,
        elapsedTime: 0
    };

    if (crosswordResult) crosswordResult.style.display = 'none';
    if (crosswordElement) {
        crosswordElement.style.display = 'block';
        crosswordElement.innerHTML = '<div class="loading-message">Menyiapkan teka-teki silang...</div>';
    }
    if (crosswordStats) crosswordStats.style.display = 'flex';

    setTimeout(() => {
        createCrosswordBoard();
        displayCrosswordQuestions();
        startCrosswordTimer();
        updateCrosswordStats();
    }, 500);
}

function createCrosswordBoard() {
    const crosswordElement = document.getElementById('crossword-game');
    if (!crosswordElement) return;

    crosswordElement.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'crossword-container';

    const title = document.createElement('h2');
    title.textContent = crosswordData.title;
    title.className = 'crossword-title';
    container.appendChild(title);

    const description = document.createElement('p');
    description.textContent = crosswordData.description;
    description.className = 'crossword-description';
    container.appendChild(description);

    const gridContainer = document.createElement('div');
    gridContainer.className = 'crossword-grid';

    for (let row = 0; row < crosswordData.grid.length; row++) {
        for (let col = 0; col < crosswordData.grid[row].length; col++) {
            const cellValue = crosswordData.grid[row][col];
            const cell = document.createElement('div');
            cell.className = 'crossword-cell';
            cell.dataset.row = row;
            cell.dataset.col = col;

            if (cellValue === null) {
                cell.classList.add('blocked');
            } else {
                cell.classList.add('empty');
                if (cellValue !== ' ') {
                    const number = document.createElement('div');
                    number.className = 'cell-number';
                    number.textContent = cellValue;
                    cell.appendChild(number);
                }
                const input = document.createElement('input');
                input.type = 'text';
                input.maxLength = 1;
                input.className = 'cell-input';
                input.dataset.row = row;
                input.dataset.col = col;
                input.addEventListener('focus', handleCellFocus);
                input.addEventListener('input', handleCellInput);
                input.addEventListener('keydown', handleCellKeydown);
                cell.appendChild(input);
            }

            gridContainer.appendChild(cell);
        }
    }

    container.appendChild(gridContainer);
    crosswordElement.appendChild(container);
}

function displayCrosswordQuestions() {
    const questionsElement = document.getElementById('crossword-questions');
    if (!questionsElement) return;
    questionsElement.innerHTML = '';

    const container = document.createElement('div');
    container.className = 'questions-container';

    const acrossSection = document.createElement('div');
    acrossSection.className = 'questions-section';
    const acrossTitle = document.createElement('h3');
    acrossTitle.textContent = 'Mendatar →';
    acrossTitle.className = 'questions-title';
    acrossSection.appendChild(acrossTitle);
    crosswordData.questions.across.forEach(q => {
        const questionElement = createQuestionElement(q, 'across');
        acrossSection.appendChild(questionElement);
    });

    const downSection = document.createElement('div');
    downSection.className = 'questions-section';
    const downTitle = document.createElement('h3');
    downTitle.textContent = 'Menurun ↓';
    downTitle.className = 'questions-title';
    downSection.appendChild(downTitle);
    crosswordData.questions.down.forEach(q => {
        const questionElement = createQuestionElement(q, 'down');
        downSection.appendChild(questionElement);
    });

    container.appendChild(acrossSection);
    container.appendChild(downSection);
    questionsElement.appendChild(container);
}

function createQuestionElement(question, direction) {
    const questionElement = document.createElement('div');
    questionElement.className = `question-item ${direction}`;
    questionElement.dataset.number = question.number;
    questionElement.dataset.direction = direction;

    const number = document.createElement('span');
    number.className = 'question-number';
    number.textContent = question.number + '.';

    const text = document.createElement('span');
    text.className = 'question-text';
    text.textContent = question.question;

    questionElement.appendChild(number);
    questionElement.appendChild(text);

    questionElement.addEventListener('click', () => {
        selectQuestion(question, direction);
    });

    return questionElement;
}

function selectQuestion(question, direction) {
    crosswordGame.currentSelection = { question, direction };

    document.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
    const el = document.querySelector(`.question-item[data-number="${question.number}"][data-direction="${direction}"]`);
    if (el) el.classList.add('active');

    const startCell = document.querySelector(`.cell-input[data-row="${question.start.row}"][data-col="${question.start.col}"]`);
    if (startCell) startCell.focus();
}

function handleCellFocus(e) {
    const input = e.target;
    const row = parseInt(input.dataset.row);
    const col = parseInt(input.dataset.col);

    let foundQuestion = null;
    let foundDirection = null;

    crosswordData.questions.across.forEach(q => {
        if (q.start.row === row && q.start.col <= col && col < q.start.col + q.length) {
            foundQuestion = q;
            foundDirection = 'across';
        }
    });

    crosswordData.questions.down.forEach(q => {
        if (q.start.col === col && q.start.row <= row && row < q.start.row + q.length) {
            foundQuestion = q;
            foundDirection = 'down';
        }
    });

    if (foundQuestion) selectQuestion(foundQuestion, foundDirection);
}

function handleCellInput(e) {
    const input = e.target;
    const value = input.value;
    const row = parseInt(input.dataset.row);
    const col = parseInt(input.dataset.col);

    if (value && crosswordGame.currentSelection) {
        const { question, direction } = crosswordGame.currentSelection;

        setTimeout(() => {
            let nextRow = row;
            let nextCol = col;

            if (direction === 'across') {
                nextCol = col + 1;
                if (nextCol >= question.start.col + question.length) {
                    nextCol = question.start.col;
                    nextRow = row + 1;
                }
            } else {
                nextRow = row + 1;
                if (nextRow >= question.start.row + question.length) {
                    nextRow = question.start.row;
                    nextCol = col + 1;
                }
            }

            const nextInput = document.querySelector(`.cell-input[data-row="${nextRow}"][data-col="${nextCol}"]`);
            if (nextInput) nextInput.focus();
        }, 10);

        // Periksa jawaban teka-teki silang
        checkCrosswordAnswers();
    }
}

function handleCellKeydown(e) {
    const input = e.target;
    const row = parseInt(input.dataset.row);
    const col = parseInt(input.dataset.col);

    if (e.key === 'ArrowRight') {
        e.preventDefault();
        const nextInput = document.querySelector(`.cell-input[data-row="${row}"][data-col="${col + 1}"]`);
        if (nextInput) nextInput.focus();
    } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prevInput = document.querySelector(`.cell-input[data-row="${row}"][data-col="${col - 1}"]`);
        if (prevInput) prevInput.focus();
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        const nextInput = document.querySelector(`.cell-input[data-row="${row + 1}"][data-col="${col}"]`);
        if (nextInput) nextInput.focus();
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prevInput = document.querySelector(`.cell-input[data-row="${row - 1}"][data-col="${col}"]`);
        if (prevInput) prevInput.focus();
    }
}

function checkCrosswordAnswers() {
    let solved = true;
    const allQuestions = [...crosswordData.questions.across, ...crosswordData.questions.down];

    allQuestions.forEach(q => {
        const isCorrect = checkQuestionAnswer(q);
        if (!isCorrect) solved = false;
    });

    crosswordGame.solvedCount = allQuestions.filter(q => checkQuestionAnswer(q)).length;
    updateCrosswordStats();

    if (solved) finishCrosswordGame();
}

function checkQuestionAnswer(question) {
    let userAnswer = '';
    const { row, col } = question.start;

    for (let i = 0; i < question.length; i++) {
        let currentRow = row;
        let currentCol = col;
        if (crosswordData.questions.across.includes(question)) currentCol = col + i;
        else currentRow = row + i;

        const input = document.querySelector(`.cell-input[data-row="${currentRow}"][data-col="${currentCol}"]`);
        if (input) userAnswer += input.value || '';
    }

    const isCorrect = userAnswer === question.answer;

    for (let i = 0; i < question.length; i++) {
        let currentRow = row;
        let currentCol = col;
        if (crosswordData.questions.across.includes(question)) currentCol = col + i;
        else currentRow = row + i;

        const input = document.querySelector(`.cell-input[data-row="${currentRow}"][data-col="${currentCol}"]`);
        const cell = document.querySelector(`.crossword-cell[data-row="${currentRow}"][data-col="${currentCol}"]`);

        if (input && cell) {
            if (isCorrect && userAnswer) {
                input.classList.add('correct');
                cell.classList.add('solved');
            } else if (userAnswer && !isCorrect) {
                input.classList.add('incorrect');
            } else {
                input.classList.remove('correct', 'incorrect');
                cell.classList.remove('solved');
            }
        }
    }

    return isCorrect && userAnswer.length === question.length;
}

function startCrosswordTimer() {
    crosswordGame.startTime = new Date();
    if (crosswordGame.timer) clearInterval(crosswordGame.timer);
    crosswordGame.timer = setInterval(() => {
        const now = new Date();
        crosswordGame.elapsedTime = Math.floor((now - crosswordGame.startTime) / 1000);
        updateCrosswordStats();
    }, 1000);
}

function updateCrosswordStats() {
    const timeElement = document.getElementById('crossword-time');
    const solvedElement = document.getElementById('crossword-solved');
    const totalElement = document.getElementById('crossword-total');
    const progressElement = document.getElementById('crossword-progress');

    const totalQuestions = crosswordData.questions.across.length + crosswordData.questions.down.length;

    if (timeElement) timeElement.textContent = formatTime(crosswordGame.elapsedTime);
    if (solvedElement) solvedElement.textContent = crosswordGame.solvedCount;
    if (totalElement) totalElement.textContent = totalQuestions;

    if (progressElement) {
        const progress = (crosswordGame.solvedCount / totalQuestions) * 100;
        progressElement.style.width = `${progress}%`;
    }
}

function finishCrosswordGame() {
    if (crosswordGame.timer) clearInterval(crosswordGame.timer);

    const finalTime = crosswordGame.elapsedTime;
    const starRating = calculateCrosswordStarRating();

    saveHighScore(calculateCrosswordScore());

    const finalTimeElement = document.getElementById('final-crossword-time');
    const finalSolvedElement = document.getElementById('final-crossword-solved');
    const starsElement = document.getElementById('final-crossword-stars');

    if (finalTimeElement) finalTimeElement.textContent = formatTime(finalTime);
    if (finalSolvedElement) finalSolvedElement.textContent = `${crosswordGame.solvedCount} dari ${crosswordData.questions.across.length + crosswordData.questions.down.length}`;
    if (starsElement) starsElement.innerHTML = '⭐'.repeat(starRating) + '☆'.repeat(3 - starRating);

    const highScoresHTML = showHighScores();
    const resultStats = document.querySelector('.crossword-result .result-stats');
    if (resultStats) {
        resultStats.innerHTML = '';
        if (highScoresHTML) resultStats.insertAdjacentHTML('beforeend', highScoresHTML);
    }

    const crosswordElement = document.getElementById('crossword-game');
    const crosswordStats = document.getElementById('crossword-stats');
    const crosswordResult = document.getElementById('crossword-result');
    const questionsElement = document.getElementById('crossword-questions');

    if (crosswordElement) crosswordElement.style.display = 'none';
    if (questionsElement) questionsElement.style.display = 'none';
    if (crosswordStats) crosswordStats.style.display = 'none';
    if (crosswordResult) crosswordResult.style.display = 'block';
}

function calculateCrosswordStarRating() {
    const totalTime = crosswordGame.elapsedTime;
    if (totalTime <= 120) return 3;
    if (totalTime <= 300) return 2;
    return 1;
}

function calculateCrosswordScore() {
    const timeBonus = Math.max(0, 1000 - crosswordGame.elapsedTime * 2);
    const solvedBonus = crosswordGame.solvedCount * 100;
    return timeBonus + solvedBonus;
}

function resetCrosswordGame() {
    if (crosswordGame.timer) clearInterval(crosswordGame.timer);
    startCrosswordGame();
}

// ==================== MEMORY GAME (Dolanan) ====================

// Struktur kartu memory: pasangan antara angka latin dan aksara Jawa
const jawaDigits = ['꧐','꧑','꧒','꧓','꧔','꧕','꧖','꧗','꧘','꧙'];
const latinDigits = ['0','1','2','3','4','5','6','7','8','9'];

let memoryState = {
    cards: [],
    flipped: [],
    matchedCount: 0,
    moves: 0,
    startTime: null,
    timer: null,
    elapsed: 0,
    running: false
};

function initMemoryBoard() {
    const memoryGameEl = document.getElementById('memory-game');
    const memoryResultEl = document.getElementById('memory-result');
    if (memoryResultEl) memoryResultEl.style.display = 'none';
    if (!memoryGameEl) return;

    const pairs = [];
    for (let i = 0; i < 10; i++) {
        pairs.push({ id: `j-${i}`, value: jawaDigits[i], kind: 'jawa', key: String(i) });
        pairs.push({ id: `l-${i}`, value: latinDigits[i], kind: 'latin', key: String(i) });
    }

    const shuffled = shuffleArray(pairs.slice());
    memoryState.cards = shuffled;
    memoryState.flipped = [];
    memoryState.matchedCount = 0;
    memoryState.moves = 0;
    memoryState.elapsed = 0;
    memoryState.running = false;

    renderMemoryBoard();
    updateMemoryStatsDisplay();
}

function renderMemoryBoard() {
    const memoryGameEl = document.getElementById('memory-game');
    if (!memoryGameEl) return;
    memoryGameEl.innerHTML = '';

    memoryState.cards.forEach((card, idx) => {
        const cardEl = document.createElement('div');
        cardEl.className = 'memory-card';
        cardEl.dataset.index = idx;
        cardEl.dataset.key = card.key;

        const front = document.createElement('div');
        front.className = 'card-front';
        front.textContent = card.value;

        const back = document.createElement('div');
        back.className = 'card-back';
        back.textContent = '';

        cardEl.appendChild(front);
        cardEl.appendChild(back);

        cardEl.addEventListener('click', handleMemoryCardClick);

        memoryGameEl.appendChild(cardEl);
    });
}

function startMemoryGame() {
    if (memoryState.running) return;
    memoryState.running = true;
    memoryState.startTime = new Date();
    if (memoryState.timer) clearInterval(memoryState.timer);
    memoryState.timer = setInterval(() => {
        const now = new Date();
        memoryState.elapsed = Math.floor((now - memoryState.startTime) / 1000);
        updateMemoryStatsDisplay();
    }, 1000);
}

function resetMemoryGame() {
    if (memoryState.timer) {
        clearInterval(memoryState.timer);
        memoryState.timer = null;
    }
    initMemoryBoard();
}

function handleMemoryCardClick(e) {
    const cardEl = e.currentTarget;
    const idx = parseInt(cardEl.dataset.index, 10);

    if (!memoryState.running) startMemoryGame();
    if (cardEl.classList.contains('matched') || cardEl.classList.contains('flipped')) return;

    flipCard(cardEl, idx);

    if (memoryState.flipped.length === 2) {
        memoryState.moves++;
        const allCards = document.querySelectorAll('.memory-card');
        allCards.forEach(c => c.style.pointerEvents = 'none');

        setTimeout(() => {
            const [aIdx, bIdx] = memoryState.flipped;
            const a = memoryState.cards[aIdx];
            const b = memoryState.cards[bIdx];

            if (a.key === b.key) {
                const aEl = document.querySelector(`.memory-card[data-index="${aIdx}"]`);
                const bEl = document.querySelector(`.memory-card[data-index="${bIdx}"]`);
                if (aEl) aEl.classList.add('matched');
                if (bEl) bEl.classList.add('matched');
                memoryState.matchedCount++;
            } else {
                const aEl = document.querySelector(`.memory-card[data-index="${aIdx}"]`);
                const bEl = document.querySelector(`.memory-card[data-index="${bIdx}"]`);
                if (aEl) aEl.classList.remove('flipped');
                if (bEl) bEl.classList.remove('flipped');
            }

            memoryState.flipped = [];
            allCards.forEach(c => c.style.pointerEvents = '');
            updateMemoryStatsDisplay();

            if (memoryState.matchedCount >= 10) finishMemoryGame();
        }, 800);
    }
}

function flipCard(cardEl, idx) {
    if (!cardEl) return;
    cardEl.classList.add('flipped');
    memoryState.flipped.push(idx);
}

function updateMemoryStatsDisplay() {
    const movesEl = document.getElementById('memory-moves');
    const timeEl = document.getElementById('memory-time');
    const pairsEl = document.getElementById('memory-pairs');
    const scoreEl = document.getElementById('memory-score');

    if (movesEl) movesEl.textContent = memoryState.moves;
    if (timeEl) timeEl.textContent = formatTime(memoryState.elapsed);
    if (pairsEl) pairsEl.textContent = `${memoryState.matchedCount}/10`;
    if (scoreEl) scoreEl.textContent = calculateMemoryScore();
}

function calculateMemoryScore() {
    const base = memoryState.matchedCount * 100;
    const penalty = Math.max(0, memoryState.moves - memoryState.matchedCount) * 5;
    const timePenalty = Math.floor(memoryState.elapsed / 5);
    return Math.max(0, base - penalty - timePenalty);
}

function calculateMemoryStarRating() {
    const t = memoryState.elapsed;
    if (t <= 60) return 3;
    if (t <= 180) return 2;
    return 1;
}

function finishMemoryGame() {
    if (memoryState.timer) {
        clearInterval(memoryState.timer);
        memoryState.timer = null;
    }
    memoryState.running = false;

    const finalMoves = document.getElementById('final-moves');
    const finalTime = document.getElementById('final-time');
    const finalScore = document.getElementById('final-score');
    const finalStars = document.getElementById('final-stars');

    if (finalMoves) finalMoves.textContent = memoryState.moves;
    if (finalTime) finalTime.textContent = formatTime(memoryState.elapsed);
    if (finalScore) finalScore.textContent = calculateMemoryScore();
    if (finalStars) {
        const stars = calculateMemoryStarRating();
        finalStars.innerHTML = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
    }

    const memoryResultEl = document.getElementById('memory-result');
    if (memoryResultEl) memoryResultEl.style.display = 'block';
}

// ==================== GLADHEN GAME ====================

// Fungsi untuk memulai game
function startGame(level) {
    currentLevel = level;
    currentQuestion = 0;
    score = 0;

    const gameArea = document.getElementById('game-area');
    if (gameArea) {
        gameArea.innerHTML = '';
    }

    if (level === '3') {
        showSingleQuestionGame();
    } else {
        showQuestion();
    }
}

// Menampilkan pertanyaan untuk level 1 & 2
function showQuestion() {
    const gameArea = document.getElementById('game-area');
    if (!gameArea) return;

    const questionData = gameData[`level${currentLevel}`][currentQuestion];

    let gameHTML = `
        <div class="question">
            <h3>Pertanyaan ${currentQuestion + 1} / ${gameData[`level${currentLevel}`].length}</h3>
            <p>${questionData.question}</p>
        </div>
        <div class="options">
    `;

    questionData.options.forEach((option, index) => {
        gameHTML += `
            <div class="option" data-index="${index}">
                ${option}
            </div>
        `;
    });

    gameHTML += `</div>`;

    gameArea.innerHTML = gameHTML;

    // Event listener menggunakan nama fungsi unik
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', function() {
            checkGladhenAnswer(parseInt(this.getAttribute('data-index')));
        });
    });
}

// Fungsi check untuk Gladhen (nama unik agar tidak menimpa fungsi lain)
function checkGladhenAnswer(selectedIndex) {
    const questionData = gameData[`level${currentLevel}`][currentQuestion];
    const options = document.querySelectorAll('.option');
    const correctIndex = questionData.correct;

    options.forEach((option, index) => {
        if (index === correctIndex) {
            option.classList.add('correct');
        } else if (index === selectedIndex && index !== correctIndex) {
            option.classList.add('incorrect');
        }
    });

    if (selectedIndex === correctIndex) {
        score++;
    }

    const feedback = document.createElement('div');
    feedback.classList.add('feedback');
    if (selectedIndex === correctIndex) {
        feedback.classList.add('correct');
        feedback.innerHTML = `
            <div>ꦗꦮꦧꦤ꧀ꦤꦺꦴꦤꦺꦴꦱꦼꦣꦢꦺꦴꦱ꧀ꦧꦼꦤꦼꦂ! (Jawaban Panjenengan Bener!)</div>
        `;
    } else {
        feedback.classList.add('incorrect');
        feedback.innerHTML = `
            <div>ꦗꦮꦧꦤ꧀ꦤꦺꦴꦤꦺꦴꦱꦼꦣꦢꦺꦴꦱ꧀ꦱꦭꦃ! (Jawaban Panjenengan Salah!)</div>
        `;
    }

    if (questionData.explanation) {
        const explanation = document.createElement('div');
        explanation.classList.add('explanation');
        explanation.textContent = questionData.explanation;
        feedback.appendChild(explanation);
    }

    const gameArea = document.getElementById('game-area');
    if (gameArea) gameArea.appendChild(feedback);

    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < gameData[`level${currentLevel}`].length) {
            showQuestion();
        } else {
            showGameResult();
        }
    }, 1500);
}

// Level 3 drag-drop game (tidak diubah nama fungsi)
function showSingleQuestionGame() {
    const gameArea = document.getElementById('game-area');
    if (!gameArea) return;

    const questionData = gameData.level3[currentQuestion];
    const jawaCharacters = questionData.jawa.split('');
    const shuffledCharacters = shuffleArray([...jawaCharacters]);

    let gameHTML = `
        <div class="single-question-game">
            <div class="question-number">Pertanyaan ${currentQuestion + 1} / ${gameData.level3.length}</div>
            <div class="question-text">${questionData.latin}</div>

            <div class="character-pieces">
    `;

    shuffledCharacters.forEach((char, index) => {
        gameHTML += `
            <div class="character-piece draggable" draggable="true" data-char="${char}" id="char-${index}">
                ${char}
            </div>
        `;
    });

    gameHTML += `
            </div>

            <div class="answer-area" id="answer-area">
                <span class="drop-text">Taruh potongan aksara Jawa di sini untuk membentuk jawaban</span>
            </div>

            <div class="navigation-buttons">
                <button id="check-answer" class="btn-primary">Priksa Jawaban</button>
                <button id="reset-answer" class="btn-secondary">Ulangi</button>
            </div>
        </div>
    `;

    gameArea.innerHTML = gameHTML;
    setupSingleQuestionDragAndDrop();

    const checkAnswerBtn = document.getElementById('check-answer');
    if (checkAnswerBtn) checkAnswerBtn.addEventListener('click', function() {
        checkSingleQuestionAnswer(questionData.jawa);
    });

    const resetAnswerBtn = document.getElementById('reset-answer');
    if (resetAnswerBtn) resetAnswerBtn.addEventListener('click', function() {
        showSingleQuestionGame();
    });
}

function setupSingleQuestionDragAndDrop() {
    const draggables = document.querySelectorAll('.character-piece');
    const answerArea = document.getElementById('answer-area');
    if (!answerArea) return;

    draggables.forEach(draggable => {
        draggable.addEventListener('dragstart', handleSingleDragStart);
        draggable.addEventListener('dragend', handleSingleDragEnd);
    });

    answerArea.addEventListener('dragover', handleSingleDragOver);
    answerArea.addEventListener('dragenter', handleSingleDragEnter);
    answerArea.addEventListener('dragleave', handleSingleDragLeave);
    answerArea.addEventListener('drop', handleSingleDrop);
}

function handleSingleDragStart(e) {
    draggedItem = this;
    this.classList.add('dragging');
    try { e.dataTransfer.setData('text/plain', this.id); } catch (err) {}
}

function handleSingleDragEnd() {
    this.classList.remove('dragging');
    draggedItem = null;
}

function handleSingleDragOver(e) { e.preventDefault(); }
function handleSingleDragEnter(e) { e.preventDefault(); this.classList.add('drag-over'); }
function handleSingleDragLeave() { this.classList.remove('drag-over'); }

function handleSingleDrop(e) {
    e.preventDefault();
    this.classList.remove('drag-over');

    if (this.querySelector('.drop-text')) this.innerHTML = '';

    if (!draggedItem) return;

    const clonedItem = draggedItem.cloneNode(true);
    clonedItem.classList.remove('dragging', 'draggable');
    clonedItem.draggable = false;
    clonedItem.addEventListener('click', function() {
        this.remove();
        const originalChar = document.createElement('div');
        originalChar.className = 'character-piece draggable';
        originalChar.draggable = true;
        originalChar.textContent = this.textContent;
        originalChar.setAttribute('data-char', this.getAttribute('data-char'));
        originalChar.id = 'char-' + Date.now();
        originalChar.addEventListener('dragstart', handleSingleDragStart);
        originalChar.addEventListener('dragend', handleSingleDragEnd);
        const characterPieces = document.querySelector('.character-pieces');
        if (characterPieces) characterPieces.appendChild(originalChar);
    });

    this.appendChild(clonedItem);
    draggedItem.style.display = 'none';
}

function checkSingleQuestionAnswer(correctAnswer) {
    const answerArea = document.getElementById('answer-area');
    if (!answerArea) return;

    const userAnswer = Array.from(answerArea.children).map(child => child.textContent).join('');

    if (userAnswer === correctAnswer) {
        answerArea.classList.add('correct');
        answerArea.classList.remove('incorrect');

        const feedback = document.createElement('div');
        feedback.classList.add('feedback', 'correct');
        feedback.innerHTML = `<div>ꦗꦮꦧꦤ꧀ꦤꦺꦴꦤꦺꦴꦱꦼꦣꦢꦺꦴꦱ꧀ꦧꦼꦤꦼꦂ! (Jawaban Panjenengan Bener!)</div>`;
        const singleQuestionGame = document.querySelector('.single-question-game');
        if (singleQuestionGame) singleQuestionGame.appendChild(feedback);

        score++;
        setTimeout(() => {
            currentQuestion++;
            if (currentQuestion < gameData.level3.length) showSingleQuestionGame();
            else showGameResult();
        }, 1200);
    } else {
        answerArea.classList.add('incorrect');
        answerArea.classList.remove('correct');

        const feedback = document.createElement('div');
        feedback.classList.add('feedback', 'incorrect');
        feedback.innerHTML = `<div>ꦗꦮꦧꦤ꧀ꦤꦺꦴꦤꦺꦴꦱꦼꦣꦢꦺꦴꦱ꧀ꦱꦭꦃ! (Jawaban Panjenengan Salah!)</div>`;
        const singleQuestionGame = document.querySelector('.single-question-game');
        if (singleQuestionGame) singleQuestionGame.appendChild(feedback);
    }
}

function showGameResult() {
    const gameArea = document.getElementById('game-area');
    if (!gameArea) return;

    const totalQuestions = gameData[`level${currentLevel}`].length;
    const percentage = Math.round((score / totalQuestions) * 100);

    let message = '';
    let achievement = '';

    if (percentage >= 80) {
        message = 'Sugeng, panjenengan sampun menguasai materi!';
        achievement = 'Master of Angka Jawa';
    } else if (percentage >= 60) {
        message = 'Lumayan, terus belajar!';
        achievement = 'Apprentice Learner';
    } else {
        message = 'Mangga sinau maneh!';
        achievement = 'Persistent Student';
    }

    gameArea.innerHTML = `
        <div class="game-result">
            <h2>Hasil Gladhen</h2>
            <p>Panjenengan sampun mangsuli ${totalQuestions} pitakonan</p>
            <p>Jawaban bener: ${score} saking ${totalQuestions}</p>
            <p>Skor: ${percentage}%</p>
            <p><strong>${message}</strong></p>
            ${achievement ? `<div class="achievement-badge">🏆 ${achievement}</div>` : ''}
            <div class="result-buttons">
                <button id="play-again" class="btn-primary">Gladhen Maneh</button>
                <button id="back-to-menu" class="btn-secondary">Kembali Menu</button>
            </div>
        </div>
    `;

    const playAgainBtn = document.getElementById('play-again');
    if (playAgainBtn) playAgainBtn.addEventListener('click', function() { startGame(currentLevel); });

    const backToMenuBtn = document.getElementById('back-to-menu');
    if (backToMenuBtn) backToMenuBtn.addEventListener('click', function() { showScreen('gladhen'); });
}

// ==================== FITUR TAMBAHAN ====================

function saveHighScore(score) {
    try {
        const highScores = JSON.parse(localStorage.getItem('sikawaHighScores') || '[]');
        highScores.push({
            score: score,
            date: new Date().toLocaleDateString('id-ID'),
            time: new Date().toLocaleTimeString('id-ID'),
            type: 'crossword'
        });
        highScores.sort((a, b) => b.score - a.score);
        const topScores = highScores.slice(0, 10);
        localStorage.setItem('sikawaHighScores', JSON.stringify(topScores));
    } catch (error) {
        console.error('Error saving high score:', error);
    }
}

function getHighScores() {
    try {
        return JSON.parse(localStorage.getItem('sikawaHighScores') || '[]');
    } catch (error) {
        console.error('Error getting high scores:', error);
        return [];
    }
}

function showHighScores() {
    const highScores = getHighScores();
    const crosswordScores = highScores.filter(score => score.type === 'crossword');

    if (crosswordScores.length === 0) {
        return '<p class="no-scores">Belum ada skor tinggi yang tercatat.</p>';
    }

    let html = '<div class="high-scores"><h3>🏆 Skor Tertinggi Teka-Teki Silang</h3><ol>';
    crosswordScores.forEach((score, index) => {
        const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🔸';
        html += `<li>${medal} ${score.score} poin - ${score.date} ${score.time}</li>`;
    });
    html += '</ol></div>';

    return html;
}

function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) existingNotification.remove();

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        font-weight: 500;
        max-width: 300px;
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
        if (notification.parentNode) notification.remove();
    }, 3000);
}

// ==================== EVENT LISTENERS ====================

document.addEventListener('DOMContentLoaded', function() {
    // Tombol Wiwit di kaca pembuka
    const wiwitBtn = document.getElementById('wiwit-btn');
    if (wiwitBtn) wiwitBtn.addEventListener('click', () => showScreen('menu-utama'));

    // Tombol Medal di menu utama
    const medalBtn = document.getElementById('medal-btn');
    if (medalBtn) medalBtn.addEventListener('click', () => showScreen('medal'));

    // Tombol konfirmasi keluar
    const confirmExitBtn = document.getElementById('confirm-exit');
    if (confirmExitBtn) confirmExitBtn.addEventListener('click', () => showScreen('thank-you'));

    // Tombol batal keluar
    const cancelExitBtn = document.getElementById('cancel-exit');
    if (cancelExitBtn) cancelExitBtn.addEventListener('click', () => showScreen('menu-utama'));

    // Tombol mulai ulang
    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) restartBtn.addEventListener('click', () => showScreen('pembuka'));

    // Menu item di menu utama
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            showScreen(target);
        });
    });

    // Tombol kembali
    document.querySelectorAll('.back-btn').forEach(button => {
        button.addEventListener('click', () => showScreen('menu-utama'));
    });

    // Level selector di kaca gladhen
    document.querySelectorAll('.level-card').forEach(card => {
        card.addEventListener('click', function() {
            const level = this.getAttribute('data-level');
            startGame(level);
        });
    });

    // Event listeners untuk teka-teki silang (jika elemen ada)
    const startCrosswordBtn = document.getElementById('start-crossword');
    if (startCrosswordBtn) startCrosswordBtn.addEventListener('click', startCrosswordGame);

    const resetCrosswordBtn = document.getElementById('reset-crossword');
    if (resetCrosswordBtn) resetCrosswordBtn.addEventListener('click', resetCrosswordGame);

    const playAgainCrosswordBtn = document.getElementById('play-again-crossword');
    if (playAgainCrosswordBtn) playAgainCrosswordBtn.addEventListener('click', startCrosswordGame);

    const backToMenuCrosswordBtn = document.getElementById('back-to-menu-crossword');
    if (backToMenuCrosswordBtn) backToMenuCrosswordBtn.addEventListener('click', function() {
        if (crosswordGame.timer) clearInterval(crosswordGame.timer);
        showScreen('menu-utama');
    });

    // Memory game controls
    const startMemoryBtn = document.getElementById('start-memory');
    if (startMemoryBtn) startMemoryBtn.addEventListener('click', () => {
        initMemoryBoard();
        startMemoryGame();
    });

    const resetMemoryBtn = document.getElementById('reset-memory');
    if (resetMemoryBtn) resetMemoryBtn.addEventListener('click', () => resetMemoryGame());

    const playAgainMemoryBtn = document.getElementById('play-again-memory');
    if (playAgainMemoryBtn) playAgainMemoryBtn.addEventListener('click', () => {
        initMemoryBoard();
        startMemoryGame();
    });

    const backToMenuMemoryBtn = document.getElementById('back-to-menu-memory');
    if (backToMenuMemoryBtn) backToMenuMemoryBtn.addEventListener('click', () => {
        if (memoryState.timer) clearInterval(memoryState.timer);
        showScreen('menu-utama');
    });

    // Handle error gambar profil (fallback)
    document.querySelectorAll('.profile-photo').forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiByeD0iNzUiIGZpbGw9IiNGRjhGQkEiLz4KPHBhdGggZD0iTTc1IDM3LjVDODcuNDI2NCAzNy41IDk3LjUgNDcuNTczNiA5Ny41IDYwQzk3LjUgNzIuNDI2NCA4Ny40MjY0IDgyLjUgNzUgODIuNUM2Mi41NzM2IDgyLjUgNTIuNSA3Mi40MjY0IDUyLjUgNjBDNTIuNSA0Ny41NzM2IDYyLjU3MzYgMzcuNSA3NSAzNy41Wk03NSAxMDUuNUM5OC4xOTY3IDEwNS41IDExNy41IDEyNC44MDMgMTE3LjUgMTQ4SDMyLjVWNzVDMzIuNSA2MS4xOTY3IDUxLjgwMzMgNDEuNSA3NSA0MS41Qzk4LjE5NjcgNDEuNSAxMTcuNSA2MS4xOTY3IDExNy41IDc1VjE0OEg3NVoiIGZpbGw9IiNGRjhGQkEiLz4KPC9zdmc+';
            this.alt = 'Foto profil tidak tersedia';
        });
    });

    // Tampilkan layar pembuka saat load
    showScreen('pembuka');

    // Siapkan papan memory jika halaman dolanan aktif secara langsung
    const active = document.querySelector('.screen.active');
    if (active && active.id === 'dolanan') initMemoryBoard();
});