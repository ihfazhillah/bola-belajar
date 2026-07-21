# 📋 Daftar Lengkap Suara & Mapping File

Naskah untuk merekam/generate seluruh suara aplikasi. Kolom **File tujuan** = lokasi mp3 final di `public/audio/`. Kalau merekam manual, simpan rekaman mentah ke `tools/build/wav/<path>.wav` lalu jalankan `bash tools/encode.sh` (lihat [TUTORIAL-SUARA.md](./TUTORIAL-SUARA.md)).

## 1. UI (2 file)

| File tujuan | Teks yang diucapkan |
|---|---|
| `ui/selamat_datang.mp3` | Selamat datang di Bola Belajar! |
| `ui/pilih_permainan.mp3` | Ayo pilih permainan! |

## 2. Komentator (22 file)

Gaya: komentator bola yang bersemangat, ramah anak.

| File tujuan | Teks yang diucapkan | Dipakai saat |
|---|---|---|
| `komentator/ayo_main.mp3` | Ayo kita main bola! | mulai permainan |
| `komentator/tendang_ke.mp3` | Tendang bola ke huruf... | Penalti — sebelum nama huruf |
| `komentator/oper_ke.mp3` | Oper bolanya ke pemain huruf... | Oper — sebelum nama huruf |
| `komentator/sebutkan.mp3` | Lihat papan skor! Sebutkan huruf ini! | Komentator Cilik |
| `komentator/dengarkan.mp3` | Dengarkan baik-baik ya! | Kata di Layar |
| `komentator/gol_1.mp3` | Goooool! Hebat sekali! | gol (acak) |
| `komentator/gol_2.mp3` | Gol yang luar biasa! | gol (acak) |
| `komentator/gol_3.mp3` | Dia menendang... dan goooool! | gol (acak) |
| `komentator/gol_salto.mp3` | Wow! Gol salto! Luar biasa! | ucapan sangat jelas |
| `komentator/hampir_1.mp3` | Wah, hampir! Coba lagi ya! | jawaban salah (acak) |
| `komentator/hampir_2.mp3` | Hup! Ditangkap kiper. Ayo coba sekali lagi! | jawaban salah (acak) |
| `komentator/direbut.mp3` | Aduh, bolanya direbut! Tidak apa-apa, coba lagi! | Oper — salah pilih |
| `komentator/hebat_1.mp3` | Hebat! | pujian (acak) |
| `komentator/hebat_2.mp3` | Keren sekali! | pujian (acak) |
| `komentator/hebat_3.mp3` | Kamu pintar! | pujian (acak) |
| `komentator/ini_huruf.mp3` | Ini huruf... | eksplorasi huruf |
| `komentator/untuk.mp3` | untuk | penghubung ("B untuk Bola") |
| `komentator/lineup.mp3` | Inilah para pemain kita malam ini! | pembuka Line-up |
| `komentator/nomor_punggung.mp3` | Dengan nomor punggung... huruf... | Line-up per pemain |
| `komentator/istirahat.mp3` | Saatnya istirahat! Ayo lihat layar stadion! | pembuka Kata di Layar |
| `komentator/piala.mp3` | Selamat! Kamu mendapatkan piala! | layar piala |
| `komentator/mic_siap.mp3` | Bicara yang keras ya, aku mendengarkan! | pembuka mode mikrofon |

## 3. Huruf alfabet (26 file)

Ucapkan **nama hurufnya** saja, jelas dan agak pelan.

| File tujuan | Ucapan | | File tujuan | Ucapan |
|---|---|---|---|---|
| `alfabet/a.mp3` | a | | `alfabet/n.mp3` | en |
| `alfabet/b.mp3` | be | | `alfabet/o.mp3` | o |
| `alfabet/c.mp3` | ce | | `alfabet/p.mp3` | pe |
| `alfabet/d.mp3` | de | | `alfabet/q.mp3` | ki |
| `alfabet/e.mp3` | e | | `alfabet/r.mp3` | er |
| `alfabet/f.mp3` | ef | | `alfabet/s.mp3` | es |
| `alfabet/g.mp3` | ge | | `alfabet/t.mp3` | te |
| `alfabet/h.mp3` | ha | | `alfabet/u.mp3` | u |
| `alfabet/i.mp3` | i | | `alfabet/v.mp3` | ve |
| `alfabet/j.mp3` | je | | `alfabet/w.mp3` | we |
| `alfabet/k.mp3` | ka | | `alfabet/x.mp3` | eks |
| `alfabet/l.mp3` | el | | `alfabet/y.mp3` | ye |
| `alfabet/m.mp3` | em | | `alfabet/z.mp3` | zet |

## 4. Kata sehari-hari (20 file)

| File tujuan | Ucapan | | File tujuan | Ucapan |
|---|---|---|---|---|
| `kata/bola.mp3` | bola | | `kata/ikan.mp3` | ikan |
| `kata/sepatu.mp3` | sepatu | | `kata/mata.mp3` | mata |
| `kata/baju.mp3` | baju | | `kata/tangan.mp3` | tangan |
| `kata/topi.mp3` | topi | | `kata/kaki.mp3` | kaki |
| `kata/susu.mp3` | susu | | `kata/buku.mp3` | buku |
| `kata/roti.mp3` | roti | | `kata/mobil.mp3` | mobil |
| `kata/apel.mp3` | apel | | `kata/rumah.mp3` | rumah |
| `kata/pisang.mp3` | pisang | | `kata/bintang.mp3` | bintang |
| `kata/kucing.mp3` | kucing | | `kata/bulan.mp3` | bulan |
| `kata/ayam.mp3` | ayam | | `kata/matahari.mp3` | matahari |

## 5. Huruf hijaiyah (28 file)

Saat ini memakai rekaman asli santri tahfidz (dataset Reinjin, harakat **fathah**). Kalau mau merekam sendiri, ucapkan hurufnya **berharakat fathah** dengan makhraj yang benar.

| File tujuan | Huruf | Ucapan (fathah) | | File tujuan | Huruf | Ucapan (fathah) |
|---|---|---|---|---|---|---|
| `hijaiyah/alif.mp3` | ا | a | | `hijaiyah/tho.mp3` | ط | tho |
| `hijaiyah/ba.mp3` | ب | ba | | `hijaiyah/zho.mp3` | ظ | zho |
| `hijaiyah/ta.mp3` | ت | ta | | `hijaiyah/ain.mp3` | ع | 'a |
| `hijaiyah/tsa.mp3` | ث | tsa | | `hijaiyah/ghoin.mp3` | غ | gho |
| `hijaiyah/jim.mp3` | ج | ja | | `hijaiyah/fa.mp3` | ف | fa |
| `hijaiyah/ha.mp3` | ح | ḥa | | `hijaiyah/qof.mp3` | ق | qo |
| `hijaiyah/kho.mp3` | خ | kho | | `hijaiyah/kaf.mp3` | ك | ka |
| `hijaiyah/dal.mp3` | د | da | | `hijaiyah/lam.mp3` | ل | la |
| `hijaiyah/dzal.mp3` | ذ | dza | | `hijaiyah/mim.mp3` | م | ma |
| `hijaiyah/ro.mp3` | ر | ro | | `hijaiyah/nun.mp3` | ن | na |
| `hijaiyah/za.mp3` | ز | za | | `hijaiyah/wawu.mp3` | و | wa |
| `hijaiyah/sin.mp3` | س | sa | | `hijaiyah/haa.mp3` | ه | ha |
| `hijaiyah/syin.mp3` | ش | sya | | `hijaiyah/ya.mp3` | ي | ya |
| `hijaiyah/shod.mp3` | ص | sho | | | | |
| `hijaiyah/dhod.mp3` | ض | dho | | | | |

**Total: 98 file** (2 UI + 22 komentator + 26 alfabet + 20 kata + 28 hijaiyah).

> Catatan: frasa yang berakhiran "..." (tendang_ke, oper_ke, ini_huruf, nomor_punggung) disambung otomatis dengan klip nama huruf saat dimainkan — rekamlah dengan intonasi menggantung.
