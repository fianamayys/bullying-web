const menuBtn=document.getElementById('menuBtn'), navlinks=document.getElementById('navlinks');
menuBtn.addEventListener('click',()=>navlinks.classList.toggle('open'));
navlinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navlinks.classList.remove('open')));
const backtop=document.getElementById('backtop');
window.addEventListener('scroll',()=>backtop.style.display=window.scrollY>500?'block':'none');
backtop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

const questions=[
 {q:'Apa yang dimaksud dengan bullying?',o:['Bermain bersama teman','Menyakiti atau merendahkan orang lain secara sengaja dan berulang','Berbeda pendapat satu kali'],a:1,why:'Bullying merupakan perilaku menyakiti yang dilakukan sengaja dan berulang, biasanya disertai ketidakseimbangan kekuatan.'},
 {q:'Rani sering diejek karena bentuk tubuhnya. Apa yang sebaiknya dilakukan?',o:['Ikut menertawakan','Membiarkannya saja','Mendukung Rani dan melapor kepada guru'],a:2,why:'Dukung teman yang menjadi korban dan ceritakan kepada guru atau orang dewasa yang dipercaya.'},
 {q:'Manakah contoh bullying sosial?',o:['Mengucilkan teman dari kelompok bermain secara berulang','Belajar bersama','Meminjamkan pensil'],a:0,why:'Mengucilkan atau mengajak orang lain menjauhi seseorang termasuk bullying sosial.'},
 {q:'Siapa yang bertanggung jawab mencegah bullying?',o:['Guru saja','Siswa saja','Seluruh warga sekolah bersama orang tua'],a:2,why:'Pencegahan membutuhkan kerja sama siswa, guru, sekolah, dan orang tua.'},
 {q:'Apa yang harus dilakukan jika mengalami bullying?',o:['Membalas dengan kekerasan','Menceritakan kepada guru atau orang tua','Menyimpan semuanya sendirian'],a:1,why:'Kamu tidak salah dan tidak harus menghadapinya sendirian. Cari bantuan orang dewasa yang dipercaya.'},
 {q:'Apa yang sebaiknya dilakukan saat melihat teman di-bully?',o:['Merekam lalu menyebarkannya','Tertawa bersama pelaku','Tidak mendukung pelaku, bantu dengan aman, dan laporkan'],a:2,why:'Jangan ikut mempermalukan korban. Temani korban jika aman dan laporkan kepada guru.'}
];
let index=0,score=0,answered=false;
const qCount=document.getElementById('qCount'),qScore=document.getElementById('qScore'),progress=document.getElementById('progress'),question=document.getElementById('question'),options=document.getElementById('options'),feedback=document.getElementById('feedback'),next=document.getElementById('next'),quiz=document.getElementById('quiz'),result=document.getElementById('result');
function render(){
 answered=false;let item=questions[index];qCount.textContent=`PERTANYAAN ${index+1} DARI ${questions.length}`;qScore.textContent=`⭐ ${score} poin`;progress.style.width=`${index/questions.length*100}%`;question.textContent=item.q;feedback.textContent='';next.disabled=true;next.textContent=index===questions.length-1?'Lihat hasil →':'Berikutnya →';options.innerHTML='';
 item.o.forEach((choice,i)=>{let b=document.createElement('button');b.type='button';b.className='option';b.textContent=String.fromCharCode(65+i)+'. '+choice;b.addEventListener('click',()=>choose(i,b));options.appendChild(b)});
}
function choose(i,button){
 if(answered)return;answered=true;let item=questions[index],all=[...options.children];all.forEach((b,j)=>{b.disabled=true;if(j===item.a)b.classList.add('correct')});if(i===item.a){score++;feedback.textContent='🎉 Benar! '+item.why}else{button.classList.add('wrong');feedback.textContent='Belum tepat. '+item.why}qScore.textContent=`⭐ ${score} poin`;next.disabled=false;progress.style.width=`${(index+1)/questions.length*100}%`;
}
next.addEventListener('click',()=>{if(!answered)return;if(index<questions.length-1){index++;render()}else showResult()});
function showResult(){quiz.hidden=true;result.hidden=false;let message=score>=5?'Hebat! Kamu sudah memahami cara menjadi teman yang peduli. 🌟':score>=3?'Bagus! Terus belajar agar makin berani peduli. 💚':'Tidak apa-apa. Yuk, baca lagi materinya dan coba sekali lagi! 🌱';result.innerHTML=`<div style="font-size:48px">🏆</div><h2>Kuis selesai!</h2><div class="score">${score} / ${questions.length}</div><p>${message}</p><button class="btn primary" id="again">↻ Coba lagi</button>`;document.getElementById('again').addEventListener('click',reset)}
function reset(){index=0;score=0;quiz.hidden=false;result.hidden=true;render()}
document.getElementById('restart').addEventListener('click',reset);
render();
