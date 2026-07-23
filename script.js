function mesaj(e){e.preventDefault();alert('Mesajınız alındı. En kısa sürede dönüş yapılacaktır.');}
function randevu(e){
 e.preventDefault(); const f=e.target;
 const hizmetler=[...f.querySelectorAll('input[name="hizmet"]:checked')].map(x=>x.value);
 const ad=f.querySelector('[name="ad"]').value.trim(); const telefon=f.querySelector('[name="telefon"]').value.trim();
 const tarih=f.querySelector('[name="tarih"]').value; const saat=f.querySelector('[name="saat"]').value; const not=f.querySelector('[name="not"]').value.trim();
 if(!hizmetler.length){alert('Lütfen en az bir hizmet seçin.');return;}
 const slot=tarih+'_'+saat; const dolu=JSON.parse(localStorage.getItem('hanRandevuSaatleri')||'[]');
 if(dolu.includes(slot)){alert('Bu tarih ve saat için daha önce randevu alınmış. Lütfen başka bir saat seçin.');return;}
 dolu.push(slot); localStorage.setItem('hanRandevuSaatleri',JSON.stringify(dolu));
 const metin=`Merhaba, randevu almak istiyorum.\n\nHizmetler: ${hizmetler.join(', ')}\nAd Soyad: ${ad}\nTelefon: ${telefon}\nTarih: ${tarih}\nSaat: ${saat}\nNot: ${not||'-'}`;
 window.open('https://wa.me/905520227373?text='+encodeURIComponent(metin),'_blank');
}
document.querySelectorAll('section,.service,.contact-card,.feature,.reservation,.panel').forEach(el=>el.classList.add('reveal'));
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')})},{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
