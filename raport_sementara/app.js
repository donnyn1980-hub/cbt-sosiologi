// Data siswa: NISN -> {nama, kelas, nilai}. Edit di sini untuk menambah/mengubah nilai.
const DATA={
  "0075702137": {"nama": "Aditya Kusuma Wardana", "kelas": "XII-G", "nilai": 91},
  "3096167508": {"nama": "Ailla Myiesha Bahri", "kelas": "XII-G", "nilai": 91},
  "0098373960": {"nama": "Alfiana Damayanti", "kelas": "XII-G", "nilai": 91},
  "0099758822": {"nama": "Alya Yulianti", "kelas": "XII-G", "nilai": 92},
  "0092660356": {"nama": "Anandia Rizky Ghinatry", "kelas": "XII-G", "nilai": 94},
  "0081663959": {"nama": "Ariel Ardiansah", "kelas": "XII-G", "nilai": 90},
  "0082950420": {"nama": "Asya Syahfitri Suseno Putri", "kelas": "XII-G", "nilai": 93},
  "0093441336": {"nama": "Azzahrah Al Khalifi", "kelas": "XII-G", "nilai": 90},
  "0098932705": {"nama": "Bintang Pratama", "kelas": "XII-G", "nilai": 93},
  "0089604798": {"nama": "Desi Octapia", "kelas": "XII-G", "nilai": 93},
  "0085559497": {"nama": "Dian Janati Firdaus", "kelas": "XII-G", "nilai": 92},
  "3096441574": {"nama": "Firda Kamalia", "kelas": "XII-G", "nilai": 93},
  "0087070177": {"nama": "Haikal Ahmad Ghany", "kelas": "XII-G", "nilai": 89},
  "0095997763": {"nama": "Manik Nita Smart Handayani", "kelas": "XII-G", "nilai": 93},
  "0106796138": {"nama": "Meysa Aqila Andriani", "kelas": "XII-G", "nilai": 93},
  "0086472155": {"nama": "Moch Fachry Adhary", "kelas": "XII-G", "nilai": 93},
  "0097273899": {"nama": "Muhammad Hidayat Tulloh", "kelas": "XII-G", "nilai": 91},
  "0083169155": {"nama": "Niken Ayudia Samudra", "kelas": "XII-G", "nilai": 93},
  "0089732810": {"nama": "Novieta Putri Santoso", "kelas": "XII-G", "nilai": 92},
  "0099556995": {"nama": "Putri Kinanti", "kelas": "XII-G", "nilai": 93},
  "0087473000": {"nama": "Raihan Ibrahim", "kelas": "XII-G", "nilai": 91},
  "0089909032": {"nama": "Riska Pandini", "kelas": "XII-G", "nilai": 93},
  "0095798616": {"nama": "Rufatul Fushiyah", "kelas": "XII-G", "nilai": 93},
  "0094681724": {"nama": "Shirin Balquez Maulida Mulyana", "kelas": "XII-G", "nilai": 94},
  "0087906726": {"nama": "Sifa Nurfadilah", "kelas": "XII-G", "nilai": 92},
  "0096630073": {"nama": "Sri Mulyani", "kelas": "XII-G", "nilai": 93},
  "0085015332": {"nama": "Syifa Fitria Salsabilla", "kelas": "XII-G", "nilai": 93},
  "0086336271": {"nama": "Tegar Muhammad", "kelas": "XII-G", "nilai": 89},
  "0094308443": {"nama": "Tolandang Steven Gerald", "kelas": "XII-G", "nilai": 89},
  "0089363086": {"nama": "Yusuf Bahtiar", "kelas": "XII-G", "nilai": 92},
  "0099165157": {"nama": "Zahra Riskia Denaira", "kelas": "XII-G", "nilai": 93}
};
const $=id=>document.getElementById(id);
function esc(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function cek(){
  const v=$('nisn').value.trim().replace(/\D/g,'');
  const out=$('hasil');
  if(!v){out.innerHTML='<p class="err">Silakan masukkan NISN terlebih dahulu.</p>';return}
  const s=DATA[v];
  if(!s){out.innerHTML='<p class="err">NISN tidak ditemukan. Periksa kembali nomor yang kamu masukkan, atau hubungi Pak Donny di <a href="https://wa.me/6285819988809">085819988809</a>.</p>';return}
  out.innerHTML='<p class="hello">Selamat Datang <b>'+esc(s.nama)+'</b> dari kelas <b>'+esc(s.kelas)+'</b>,<br>Nilai Raport Sosiologi sementara Kamu adalah:</p>'+
  '<div class="nilai"><div class="n">'+s.nilai+'</div><div class="l">Nilai Raport Sementara</div></div>'+
  '<p class="note">Hubungi Pak Donny di <a href="https://wa.me/6285819988809">085819988809</a> jika menurutmu ada yang perlu diperbaiki. Terima kasih 🙏</p>';
}
$('cek').addEventListener('click',cek);
$('nisn').addEventListener('keydown',e=>{if(e.key==='Enter')cek()});
