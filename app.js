if(window.gsap&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.documentElement.classList.add('gs')

const P={home:'<path d="M3 10.5 12 3l9 7.5V21H3z"/><path d="M9.5 21v-6h5v6"/>',shop:'<rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="m4 15 5-4 4 3 7-5"/>',heart:'<path d="M12 20.5s-8-5-8-10.7A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7z"/>',bag:'<path d="M6 8h12l1 12H5z"/><path d="M9 8a3 3 0 0 1 6 0"/>',rec:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',arr:'<path d="M5 12h14M13 6l6 6-6 6"/>',truck:'<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7z"/><circle cx="6" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',ok:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',star:'<path d="m12 3 2.7 5.6 6.1.8-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.8z"/>',srch:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',tr:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',pl:'<path d="M12 5v14M5 12h14"/>',mi:'<path d="M5 12h14"/>',pen:'<path d="m4 20 1-4L16 5l3 3L8 19z"/>',dl:'<path d="M12 4v11m-5-4 5 5 5-5M5 20h14"/>',grid:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',chev:'<path d="m9 6 6 6-6 6"/>',back:'<path d="M19 12H5m6-6-6 6 6 6"/>',chat:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',close:'<path d="M18 6 6 18M6 6l12 12"/>',cam:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;
const rp=n=>'Rp'+n.toLocaleString('id-ID');
const PR=[['Peachy Varsity Jacket','Apparel',189000,'PP','#ffe3dc','#d94f6e'],['Puff Club Tote Bag','Tas Sekolah',79000,'PUFF','#ecdff7','#9a5bb0'],['Bestie Lanyard Set','Aksesori',35000,'BFF','#dcf3ea','#3f8f74'],['Study Buddy Tumbler','Lifestyle',89000,'★','#fff0c0','#c08a1e'],['Sticker Pack Vol. 01','Stationery',25000,'YAY!','#d9e9fa','#4a7bb0'],['Dream Big Notebook','Stationery',49000,'DREAM','#f7dce8','#b05580']];
const PG=[['Beranda','Hero & rekomendasi'],['Katalog','Daftar produk'],['Detail Produk','Informasi produk'],['Kategori','Jelajahi kategori'],['Keranjang','Ringkasan belanja'],['Checkout','Alamat & pembayaran'],['Pesanan','Status pesanan'],['Wishlist','Produk tersimpan'],['Profil','Akun pelanggan'],['Bantuan','FAQ & kontak']];
const NV=[['home','Home',0],['shop','Shop',1],['heart','Favorit',7],['rec','Pesanan',6],['user','Profil',8]];
const S={cur:0,fav:new Set([0,1,2]),qty:1,col:0,step:1,tab:0,img:0,faq:0,edit:false,catFilter:''};
const $=id=>document.getElementById(id);
const art=(i,sm)=>{const p=PR[i]||PR[0];return `<div class="art" style="background:${p[4]}">${p[6]?`<img class="p-img" src="${p[6]}" alt="${p[0]}">`:`<div class="blob" style="color:${p[5]}"><svg viewBox="0 0 24 24">${P.star}</svg><b>${p[3]}</b></div>`}</div>`};
const card=(i,d)=>`<div class="pc" data-a="open" data-i="${i}" style="animation-delay:${d*70}ms"><div style="position:relative">${art(i)}<button class="fv ${S.fav.has(i)?'on':''}" data-a="fav" data-i="${i}" aria-label="Favorit">${ic('heart')}</button></div><div class="cat">${PR[i][1]}</div><div class="nm" data-e>${PR[i][0]}</div><div class="pr">${rp(PR[i][2])}</div></div>`;
const hd=()=>`<div class="promo" data-e>Gratis ongkir buat bestie — min. belanja Rp150K</div><div class="hd"><button class="hb" data-a="menu" aria-label="Menu halaman">${ic('grid')}</button><div class="logo"><i></i>peachy puff</div><button class="hb" data-a="chat-toggle" aria-label="Chatbot Peachy" title="Chat Peachy Bot">${ic('chat')}</button><button class="hb" data-a="go" data-i="7" aria-label="Wishlist">${ic('heart')}</button><button class="hb" data-a="go" data-i="4" aria-label="Keranjang">${ic('bag')}<span class="bd" id="bd" ${S.qty?'':'hidden'}>${S.qty}</span></button></div>`;
const FQ=[['Berapa lama pengiriman?','Pesanan dikirim 1–2 hari kerja dan tiba dalam 2–4 hari ke sebagian besar kota.'],['Bisa tukar ukuran?','Bisa. Ajukan penukaran maksimal 7 hari setelah barang tiba, selama label masih terpasang.'],['Metode bayar apa saja?','Transfer bank, e-wallet, dan bayar di tempat untuk wilayah tertentu.']];
const CAT_SVGS={
 'Apparel':`data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#fce4ec"/><circle cx="95" cy="25" r="24" fill="#f8bbd0" opacity=".6"/><path d="M42 28 L52 24 C56 30 64 30 68 24 L78 28 L96 46 L84 58 L76 50 L76 92 L44 92 L44 50 L36 58 L24 46 Z" fill="#d94f6e" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M52 24 C56 32 64 32 68 24" fill="none" stroke="#fff" stroke-width="3"/><text x="67" y="65" font-family="sans-serif" font-weight="bold" font-size="13" fill="#fff">PP</text></svg>')}`,
 'Tas Sekolah':`data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#f3e5f5"/><circle cx="25" cy="25" r="22" fill="#e1bee7" opacity=".6"/><path d="M48 36 C48 24 72 24 72 36" fill="none" stroke="#8e44ad" stroke-width="5" stroke-linecap="round"/><rect x="34" y="36" width="52" height="58" rx="16" fill="#9b59b6" stroke="#fff" stroke-width="3"/><rect x="42" y="58" width="36" height="26" rx="8" fill="#e1bee7"/><circle cx="60" cy="48" r="4" fill="#fff"/></svg>')}`,
 'Stationery':`data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#fff8e1"/><circle cx="92" cy="90" r="24" fill="#ffecb3" opacity=".7"/><rect x="32" y="24" width="46" height="68" rx="6" fill="#ffca28" stroke="#fff" stroke-width="3"/><rect x="40" y="36" width="30" height="14" rx="3" fill="#fff"/><line x1="36" y1="24" x2="36" y2="92" stroke="#f57f17" stroke-width="4"/><g transform="rotate(20 82 60)"><rect x="76" y="30" width="12" height="54" rx="3" fill="#d94f6e" stroke="#fff" stroke-width="2"/><polygon points="76,84 88,84 82,96" fill="#4a2745"/></g></svg>')}`,
 'Aksesori':`data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#e8f5e9"/><circle cx="25" cy="90" r="24" fill="#c8e6c9" opacity=".7"/><path d="M45 20 Q60 55 60 58 Q60 55 75 20" fill="none" stroke="#d94f6e" stroke-width="5" stroke-linecap="round"/><rect x="42" y="56" width="36" height="44" rx="8" fill="#2f8a6c" stroke="#fff" stroke-width="3"/><circle cx="60" cy="73" r="7" fill="#ffeb3b"/><rect x="50" y="85" width="20" height="5" rx="2.5" fill="#fff"/></svg>')}`,
 'Bestie Set':`data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#fce4ec"/><path d="M45 78 C45 78 20 60 20 42 C20 32 28 25 37 25 C43 25 48 29 50 34 C52 29 57 25 63 25 C72 25 80 32 80 42 C80 60 55 78 45 78 Z" fill="#ff8a8f" stroke="#fff" stroke-width="3"/><path d="M75 94 C75 94 54 78 54 63 C54 54 61 48 69 48 C74 48 78 51 80 55 C82 51 86 48 91 48 C99 48 106 54 106 63 C106 78 85 94 75 94 Z" fill="#d94f6e" stroke="#fff" stroke-width="3"/></svg>')}`,
 'New Drop':`data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#fff3e0"/><rect x="28" y="48" width="64" height="48" rx="8" fill="#ff7043" stroke="#fff" stroke-width="3"/><rect x="24" y="36" width="72" height="16" rx="6" fill="#d94f6e" stroke="#fff" stroke-width="3"/><rect x="54" y="36" width="12" height="60" fill="#fff"/><path d="M60 36 C45 20 35 32 54 36 C65 32 75 20 60 36" fill="none" stroke="#d94f6e" stroke-width="5" stroke-linecap="round"/></svg>')}`
};
const V=[
()=>`<div class="hero"><div class="ey">Back to school drop</div><h1 style="margin-top:14px" data-e>Bikin hari sekolah makin kamu banget!</h1><p data-e>Merchandise seru, gemas, dan penuh warna untuk nemenin keseharian anak SMK.</p><button class="btn" data-a="go" data-i="1">Lihat koleksi ${ic('arr')}</button><div class="chips"><span>${ic('truck')}Kirim ke sekolah</span><span>${ic('ok')}Aman buat pelajar</span></div><div class="cards"><div class="c"><div class="blob" style="width:70px;color:#9a5bb0"><b>PUFF</b></div></div><div class="c"><div class="blob" style="width:70px;color:#d94f6e"><b>PP</b></div></div></div></div><div class="sec"><div><h2 style="font-size:21px" data-e>Lagi banyak disukai</h2><div class="sub">Pilihan bestie Peachy Puff minggu ini.</div></div><button class="lnk" data-a="go" data-i="1">Lihat semua ${ic('arr')}</button></div><div class="grid">${PR.slice(0,4).map((_,i)=>card(i,i)).join('')}</div>`,
()=>{const list=PR.map((p,i)=>[p,i]).filter(([p])=>!S.catFilter||p[1].toLowerCase()===S.catFilter.toLowerCase());return `<div class="pad" style="padding-top:18px;display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap"><div><div class="ey">Katalog${S.catFilter?' · '+S.catFilter:''}</div><h2 style="margin-top:6px">${S.catFilter||'Semua produk'}</h2></div><div style="display:flex;gap:8px;align-items:center">${S.catFilter?`<button class="ghost" data-a="clear-cat">Semua</button>`:''}<button class="btn" style="margin-top:0;padding:10px 14px;font-size:12px;border-radius:12px" data-a="add-prod-open">${ic('pl')} Tambah barang</button></div></div>${list.length?`<div class="grid">${list.map(([,i],d)=>card(i,d)).join('')}</div>`:`<div class="empty">Belum ada barang di kategori ini.<br><button class="lnk" style="margin:12px auto 0" data-a="add-prod-open">${ic('pl')} Tambah barang sekarang</button></div>`}`},
()=>{const p=PR[S.img]||PR[0],cs=[['Peach','#f2907f'],['Lilac','#b48fcc'],['Cream','#ecd9b0']];return `<div class="dt">${art(S.img)}</div><div class="th">${[...new Set([S.img,0,1,Math.min(5,PR.length-1)])].slice(0,3).map(i=>`<button class="${S.img==i?'on':''}" data-a="img" data-i="${i}">${art(i)}</button>`).join('')}</div><div class="pad" style="margin-top:18px"><div class="ey">${p[1]} · Best seller</div><h2 style="margin-top:8px" data-e>${p[0]}</h2><div style="display:flex;gap:8px;align-items:center;margin-top:10px;font-size:12px;color:var(--mut)"><span style="color:#d49a1e;font-weight:700;display:flex;gap:4px;align-items:center">${ic('star')}4.9</span>128 ulasan</div><div style="color:var(--pk);font-weight:700;font-size:21px;margin-top:14px;font-family:Lexend">${rp(p[2])}</div><hr><p class="sub" style="font-size:13px" data-e>${p[7]||'Merchandise eksklusif Peachy Puff dengan kualitas premium. Cocok dipakai ke sekolah, hangout, atau bikin konten bareng bestie.'}</p><label>Warna</label>${cs.map((c,i)=>`<button class="opt ${S.col==i?'on':''}" data-a="col" data-i="${i}"><i style="background:${c[1]}"></i>${c[0]}</button>`).join('')}<button class="btn w" style="margin:22px 0" data-a="add">Tambah ke keranjang ${ic('bag')}</button></div>`},
()=>{const cs=[['#e3f1ec','Apparel','18','user'],['#ffe8e2','Tas Sekolah','12','bag'],['#fff0c8','Stationery','25','home'],['#ede0f5','Aksesori','31','bag'],['#ffe8e2','Bestie Set','10','bag'],['#ffe8e2','New Drop','8','bag']];return `<div style="text-align:center;padding:26px 16px 0"><h2 data-e>Mau cari yang mana?</h2><div class="sub">Pilih kategori yang paling sesuai dengan kebutuhanmu.</div></div><div class="cg">${cs.map((c,i)=>`<button class="cc" data-a="go" data-i="1" style="background:${c[0]};animation-delay:${i*70}ms"><i>${ic(c[3])}</i><img class="cat-thumb" src="${CAT_SVGS[c[1]]}" alt="Foto ${c[1]}"><span><b>${c[1]}</b><small>${c[2]} produk</small></span></button>`).join('')}</div>`},
()=>{const t=PR[0][2]*S.qty;return `<div class="pad" style="padding-top:22px"><h2 data-e>Tas belanjaku</h2><div class="sub">${S.qty} produk siap untuk dipesan.</div></div><div class="row" style="margin-top:14px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)">${art(0)}<div style="flex:1"><div class="ey" style="color:#f27a8f">Apparel</div><h3 style="margin-top:6px;font-size:16px">${PR[0][0]}</h3><div class="sub" style="margin:4px 0 0">${['Peach','Lilac','Cream'][S.col]} · Ukuran M</div><div class="qty"><button data-a="q" data-i="-1">${ic('mi')}</button><span>${S.qty}</span><button data-a="q" data-i="1">${ic('pl')}</button></div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px"><b style="font-size:13px">${rp(t)}</b><button data-a="toast" data-m="Produk dihapus" style="color:var(--mut);font-size:17px">${ic('tr')}</button></div></div></div><div class="pad" style="margin-top:14px"><button class="lnk" data-a="go" data-i="1">${ic('back')} Lanjut berbelanja</button></div><div class="box"><h3>Ringkasan pesanan</h3><div class="l">Subtotal<b>${rp(t)}</b></div><div class="l">Pengiriman<b>Rp10.000</b></div><div class="l">Diskon<b style="color:#2f8a6c">- Rp10.000</b></div><div class="l tot">Total<b>${rp(t)}</b></div><button class="btn w" data-a="go" data-i="5">Lanjut checkout ${ic('arr')}</button></div>`},
()=>{const F=[['Nama lengkap','Naya Putri'],['Email','naya@email.com'],['Nomor telepon','0812 3456 7890'],['Alamat','Jl. Melati No. 8, Bandung'],['Kota','Bandung'],['Kode pos','12120']];const body=S.step==1?`<h3>1. Informasi pengiriman</h3>${F.map(f=>`<label>${f[0]}</label><input class="fi" value="${f[1]}">`).join('')}`:S.step==2?`<h3>2. Metode pembayaran</h3>${['Transfer bank','E-wallet','Bayar di tempat'].map((m,i)=>`<button class="opt ${S.pay==i?'on':''}" style="width:100%;margin-top:12px;padding:16px" data-a="pay" data-i="${i}">${m}</button>`).join('')}`:`<div style="text-align:center;padding:20px 0"><div style="font-size:54px;color:#2f8a6c;display:grid;place-items:center;animation:bump .8s">${ic('ok')}</div><h3 style="margin-top:14px;font-size:18px">Pesanan dibuat!</h3><div class="sub">Terima kasih, Naya. Kami kabari lewat email.</div></div>`;return `<div class="pad" style="padding-top:22px"><h2>Dikit lagi selesai!</h2><div class="stp">${[1,2,3].map(n=>`<i class="${n<=S.step?'on':''}">${n}</i>${n<3?'<u></u>':''}`).join('')}</div><div class="box" style="margin:0">${body}<button class="btn w" data-a="step">${S.step==3?'Lihat pesanan':'Lanjut'} ${ic('arr')}</button></div><div style="height:20px"></div></div>`},
()=>`<div class="pad" style="padding-top:26px"><div class="ey">Aktivitas</div><h1 style="margin-top:8px;font-size:30px">Pesanan aku</h1><div class="sub">Pantau semua pesananmu di satu tempat.</div><div class="tabs">${['Semua','Diproses','Dikirim','Selesai'].map((t,i)=>`<button class="${S.tab==i?'on':''}" data-a="tab" data-i="${i}">${t}</button>`).join('')}</div>${[0,2].includes(S.tab)?`<div class="ord"><div class="t"><div>NO. PESANAN<b>#TB-240018</b></div><div>TANGGAL<b>24 Mei 2025</b></div><span class="st">Sedang dikirim</span></div><div style="background:#fff3f0;padding:16px;display:flex;gap:14px;align-items:center"><div style="width:76px">${art(0)}</div><div style="flex:1"><b style="font-size:13px;font-family:Lexend">${PR[0][0]}</b><div class="sub" style="margin:4px 0 0">Peach · 1 item</div></div><b style="font-size:13px">${rp(189000)}</b></div><div class="pg" style="margin-top:14px"><i></i></div><div class="tl"><div>●<b>Pesanan dibuat</b>24 Mei</div><div>●<b>Dikemas</b>25 Mei</div><div style="text-align:right">–<b>Tiba di tujuan</b>Estimasi 27 Mei</div></div><div style="display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-top:1px solid var(--line);font-size:12px">Total pesanan <b style="font-size:14px;margin-left:-60px">${rp(189000)}</b><button class="ghost" data-a="toast" data-m="Detail pesanan segera hadir">Lihat detail</button></div></div>`:`<div class="empty">Belum ada pesanan di tab ini.<br><button class="lnk" style="margin:12px auto 0" data-a="go" data-i="1">Mulai belanja ${ic('arr')}</button></div>`}</div>`,
()=>{const f=[...S.fav];return `<div class="pad" style="padding-top:26px"><div class="ey">Tersimpan</div><h1 style="margin-top:8px;font-size:30px">Favorit aku</h1><div class="sub">${f.length} produk yang kamu suka.</div><button class="ghost" style="margin-top:16px" data-a="go" data-i="1">Tambah produk</button></div>${f.length?`<div class="grid">${f.map((i,d)=>card(i,d)).join('')}</div>`:'<div class="empty">Belum ada favorit. Tap ikon hati di produk untuk menyimpannya.</div>'}`},
()=>`<div class="pad" style="padding-top:26px"><div class="ey">Akun</div><h1 style="margin-top:8px;font-size:30px">Hai, Naya!</h1><div class="avc"><div class="av">NP</div><div><b style="font-family:Lexend">Naya Putri</b><div class="sub" style="margin:4px 0 0">SMK PLUS BLM · XI DKV</div></div></div><div class="box" style="margin:0"><div style="display:flex;justify-content:space-between"><div><h3>Informasi pribadi</h3><div class="sub">Kelola informasi dasar akunmu.</div></div><button class="ghost" data-a="edit">${S.edit?'Selesai':'Ubah'}</button></div>${[['Nama lengkap','Naya Putri'],['Email','naya@email.com'],['Nomor telepon','0812 3456 7890'],['Tanggal lahir','18 September 1998']].map(r=>`<div class="dl">${r[0]}<b data-e>${r[1]}</b></div>`).join('')}</div><div style="height:20px"></div></div>`,
()=>`<div class="hh"><div class="ey">Pusat bantuan</div><h2 style="font-size:26px;margin-top:14px" data-e>Butuh bantuan, bestie?</h2><div class="sub" style="font-size:13px">Tenang, tim Peachy siap bantu kamu.</div><div class="srch">${ic('srch')}<input placeholder="Cari topik bantuan..."></div></div><div class="pad" style="padding-top:104px">${[['truck','Pengiriman','Lacak dan kelola pengiriman'],['rec','Pesanan','Perubahan dan pembatalan'],['ok','Pengembalian','Kebijakan dan proses retur']].map(h=>`<button class="hl" data-a="toast" data-m="Topik ${h[1]} segera hadir"><i>${ic(h[0])}</i><span><b>${h[1]}</b><small>${h[2]}</small></span></button>`).join('')}<div class="ey" style="margin:26px 0 8px">FAQ</div><h2 style="font-size:21px">Pertanyaan yang sering diajukan</h2><div style="margin:10px 0 24px">${FQ.map((q,i)=>`<div class="fq ${S.faq==i?'o':''}"><button data-a="faq" data-i="${i}">${q[0]}${ic('chev')}</button><div>${q[1]}</div></div>`).join('')}</div></div>`
];
function render(anim){const s=$('scr');s.innerHTML=hd()+'<div class="in'+([4,5,6,8,9].includes(S.cur)?' n':S.cur==2?' d':'')+'">'+V[S.cur]()+'</div>';s.scrollTop=0;
 [...s.querySelectorAll('.in>*:not(.hero)')].forEach((c,i)=>c.style.animationDelay=i*70+'ms');
 document.title='Peachy Puff · '+PG[S.cur][0];
 $('nav').innerHTML=NV.map(n=>`<button class="${n[2]==S.cur?'on':''}" data-a="go" data-i="${n[2]}">${ic(n[0])}${n[1]}</button>`).join('');
 $('dr').querySelectorAll('nav button').forEach((b,i)=>b.classList.toggle('on',i==S.cur));
 mark();fx();}
function mark(){}
function go(i){if(i==S.cur)return;const s=$('scr');s.classList.add('out');setTimeout(()=>{S.cur=i;if(i==5)S.step=1;s.classList.remove('out');render()},180);document.body.classList.remove('dro')}
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('s');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('s'),1800)}
function bump(){const b=$('bd');if(b){b.textContent=S.qty;window.gsap?gsap.fromTo(b,{scale:1.9},{scale:1,duration:.7,ease:'elastic.out(1,.4)'}):(b.classList.remove('bump'),void b.offsetWidth,b.classList.add('bump'))}}
$('phone').addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||S.edit&&t.dataset.a=='open')return;e.stopPropagation();const a=t.dataset.a,i=+t.dataset.i;
 if(a=='menu')document.body.classList.add('dro');else if(a=='go')go(i);
 else if(a=='open'){S.img=i;go(2)}
 else if(a=='fav'){S.fav.has(i)?S.fav.delete(i):S.fav.add(i);t.classList.toggle('on');window.gsap?gsap.fromTo(t,{scale:.3,rotate:-25},{scale:1,rotate:0,duration:.8,ease:'elastic.out(1,.4)'}):(t.classList.add('pp'),setTimeout(()=>t.classList.remove('pp'),500));toast(S.fav.has(i)?'Disimpan ke favorit':'Dihapus dari favorit');if(S.cur==7)setTimeout(render,350)}
 else if(a=='img'){S.img=i;render()}
 else if(a=='col'){S.col=i;render()}
 else if(a=='add'){S.qty=Math.max(S.qty,1);toast('Ditambahkan ke keranjang');bump()}
 else if(a=='q'){S.qty=Math.max(1,S.qty+i);render()}
 else if(a=='tab'){S.tab=i;render()}
 else if(a=='faq'){S.faq=S.faq==i?-1:i;render()}
 else if(a=='pay'){S.pay=i;render()}
 else if(a=='step'){if(S.step==3)go(6);else{S.step++;render()}}
 else if(a=='edit')toast('Edit profil segera hadir')
 else if(a=='toast')toast(t.dataset.m)});

$('dr').innerHTML=`<div class="hh2"><div class="logo"><i></i></div><div><b>Peachy Puff</b><small>Mobile app prototype</small></div></div><div class="lb"><span>Halaman</span><span>10 layar</span></div><nav>${PG.map((p,i)=>`<button style="--i:${i}" data-i="${i}"><i>${String(i+1).padStart(2,'0')}</i><span><b>${p[0]}</b><small>${p[1]}</small></span>${ic('chev')}</button>`).join('')}</nav>`;
$('dr').querySelector('nav').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i)||document.body.classList.remove('dro')});
$('ov').onclick=()=>document.body.classList.remove('dro');


const G=document.documentElement.classList.contains('gs');
function fx(){if(!G)return;const s=$('scr'),q=x=>s.querySelectorAll(x),o={clearProps:'opacity,transform'};
 gsap.from(q('.in>*:not(.grid):not(.cg):not(.hd):not(.promo)'),{y:28,opacity:0,duration:.65,stagger:.08,ease:'power3.out',...o});
 gsap.from(q('.pc,.cc'),{y:36,scale:.86,opacity:0,duration:.7,stagger:.07,delay:.15,ease:'back.out(1.6)',...o});
 gsap.from(q('.hero h1,.hero p,.hero .btn,.hero .chips'),{y:22,opacity:0,duration:.7,stagger:.1,delay:.15,ease:'power3.out',...o});
 gsap.from(q('.th button,.opt,.fq,.hl,.row'),{x:-18,opacity:0,duration:.5,stagger:.06,delay:.2,ease:'power2.out',...o});
 q('.tot b').forEach(el=>{const v=parseInt(el.textContent.replace(/\D/g,'')),n={v:0};gsap.to(n,{v,duration:1.1,delay:.3,ease:'power2.out',onUpdate:()=>el.textContent=rp(Math.round(n.v))})});
 const hc=s.querySelector('.cards');s.onscroll=hc?()=>gsap.set(hc,{y:s.scrollTop*.22}):null}
if(G){gsap.from('#phone',{opacity:0,duration:.8,ease:'power2.out',clearProps:'opacity'})}
const PROFILE_DEFAULT={name:'Naya Putri',email:'naya@email.com',phone:'0812 3456 7890',birthday:'1998-09-18',school:'SMK PLUS BLM',schoolClass:'XI DKV'};
function readSaved(key,fallback){try{const value=localStorage.getItem(key);return value?JSON.parse(value):fallback}catch(error){console.error(`Gagal membaca ${key} dari penyimpanan lokal.`,error);return fallback}}
function saveSaved(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch(error){console.error(`Gagal menyimpan ${key} ke penyimpanan lokal.`,error);return false}}
const savedCustomProds=readSaved('peachy-custom-products',[]);
if(Array.isArray(savedCustomProds))savedCustomProds.forEach(p=>{if(Array.isArray(p)&&p.length>=6)PR.push(p)});
const savedProfile=readSaved('peachy-profile',PROFILE_DEFAULT);
S.profile={...PROFILE_DEFAULT,...(savedProfile&&typeof savedProfile==='object'?savedProfile:{})};
S.profile.school='SMK PLUS BLM';
S.photo=readSaved('peachy-profile-photo','');
S.orders=readSaved('peachy-orders',[]);
if(!Array.isArray(S.orders))S.orders=[];
S.checkout={name:S.profile.name,email:S.profile.email,phone:S.profile.phone,address:'Jl. Melati No. 8',city:'Bandung',postcode:'12120'};
S.orderDetail=null;
S.pay=0;
const CART_COLORS=['Peach','Lilac','Cream'];
S.cart=readSaved('peachy-cart',[]);
if(!Array.isArray(S.cart))S.cart=[];
S.cart=S.cart.filter(item=>Number.isInteger(item.product)&&PR[item.product]&&Number.isInteger(item.qty)&&item.qty>0&&Number.isInteger(item.color)&&CART_COLORS[item.color]);
S.qty=S.cart.reduce((count,item)=>count+item.qty,0);
const cartSubtotal=()=>S.cart.reduce((total,item)=>total+PR[item.product][2]*item.qty,0);
function saveCart(){S.qty=S.cart.reduce((count,item)=>count+item.qty,0);if(!saveSaved('peachy-cart',S.cart))toast('Keranjang diperbarui, tetapi gagal disimpan di perangkat')}
function orderItems(order){return Array.isArray(order.items)?order.items:[{product:order.product,qty:order.qty,color:order.color}]}
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paymentNames=['Transfer bank','E-wallet','Bayar di tempat'];
const profileFields=[['Nama lengkap','name'],['Email','email'],['Nomor telepon','phone'],['Tanggal lahir','birthday']];
const initials=name=>name.split(/\s+/).filter(Boolean).slice(0,2).map(part=>part[0]).join('').toUpperCase();
const avatar=()=>S.photo?`<img src="${esc(S.photo)}" alt="Foto profil ${esc(S.profile.name)}">`:esc(initials(S.profile.name));
const formattedBirthday=value=>{if(!value)return '—';const date=new Date(`${value}T00:00:00`);return Number.isNaN(date.getTime())?value:date.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})};
function checkoutMarkup(){
 const fields=[['Nama lengkap','name','text'],['Email','email','email'],['Nomor telepon','phone','tel'],['Alamat','address','text'],['Kota','city','text'],['Kode pos','postcode','text']];
 const body=S.step==1?`<h3>1. Informasi pengiriman</h3>${fields.map(([label,key,type])=>`<label>${label}</label><input class="fi" type="${type}" data-checkout="${key}" value="${esc(S.checkout[key])}" required>`).join('')}`:S.step==2?`<h3>2. Metode pembayaran</h3>${paymentNames.map((method,index)=>`<button class="opt ${S.pay==index?'on':''}" style="width:100%;margin-top:12px;padding:16px" data-a="pay" data-i="${index}">${method}</button>`).join('')}`:`<div style="text-align:center;padding:20px 0"><div style="font-size:54px;color:#2f8a6c;display:grid;place-items:center;animation:bump .8s">${ic('ok')}</div><h3 style="margin-top:14px;font-size:18px">Pesanan dibuat!</h3><div class="sub">Terima kasih, ${esc(S.profile.name)}. Kami kabari lewat email.</div></div>`;
 return `<div class="pad" style="padding-top:22px"><h2>Dikit lagi selesai!</h2><div class="stp">${[1,2,3].map(n=>`<i class="${n<=S.step?'on':''}">${n}</i>${n<3?'<u></u>':''}`).join('')}</div><div class="box" style="margin:0">${body}<button class="btn w" data-a="step">${S.step==3?'Lihat pesanan':'Lanjut'} ${ic('arr')}</button></div><div style="height:20px"></div></div>`;
}
V[5]=checkoutMarkup;
V[4]=()=>{
 if(!S.cart.length)return `<div class="pad" style="padding-top:26px"><h2>Tas belanjaku</h2><div class="empty">Keranjangmu masih kosong.<br><button class="lnk" style="margin:12px auto 0" data-a="go" data-i="1">Mulai belanja ${ic('arr')}</button></div></div>`;
 const subtotal=cartSubtotal(),items=S.cart.map((item,index)=>`<div class="row" style="margin-top:14px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)">${art(item.product)}<div style="flex:1"><div class="ey" style="color:#f27a8f">${PR[item.product][1]}</div><h3 style="margin-top:6px;font-size:16px">${PR[item.product][0]}</h3><div class="sub" style="margin:4px 0 0">${CART_COLORS[item.color]} · Ukuran M</div><div class="qty"><button data-a="q" data-i="${index}" data-delta="-1" aria-label="Kurangi jumlah">${ic('mi')}</button><span>${item.qty}</span><button data-a="q" data-i="${index}" data-delta="1" aria-label="Tambah jumlah">${ic('pl')}</button></div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px"><b style="font-size:13px">${rp(PR[item.product][2]*item.qty)}</b><button data-a="cart-remove" data-i="${index}" aria-label="Hapus ${PR[item.product][0]}" style="color:var(--mut);font-size:17px">${ic('tr')}</button></div></div></div>`).join('');
 return `<div class="pad" style="padding-top:22px"><h2>Tas belanjaku</h2><div class="sub">${S.qty} produk siap untuk dipesan.</div></div>${items}<div class="pad" style="margin-top:14px"><button class="lnk" data-a="go" data-i="1">${ic('back')} Lanjut berbelanja</button></div><div class="box"><h3>Ringkasan pesanan</h3><div class="l">Subtotal<b>${rp(subtotal)}</b></div><div class="l">Pengiriman<b>Rp10.000</b></div><div class="l">Diskon<b style="color:#2f8a6c">- Rp10.000</b></div><div class="l tot">Total<b>${rp(subtotal)}</b></div><button class="btn w" data-a="cart-checkout">Lanjut checkout ${ic('arr')}</button></div>`;
};
V[6]=()=>{
 if(S.orderDetail){
  const order=S.orders.find(item=>item.id===S.orderDetail);
  if(order){
   const lines=orderItems(order).map(item=>`<div style="background:#fff3f0;padding:16px;display:flex;gap:14px;align-items:center;border-bottom:1px solid var(--line)"><div style="width:76px">${art(item.product)}</div><div style="flex:1"><b style="font-size:13px;font-family:Lexend">${esc(PR[item.product][0])}</b><div class="sub" style="margin:4px 0 0">${esc(item.color)} · Ukuran M · ${item.qty} item</div></div><b style="font-size:13px">${rp(PR[item.product][2]*item.qty)}</b></div>`).join('');
   const deleteAction=order.status==='Selesai'?`<button class="ghost" style="margin-top:14px" data-a="delete-order" data-id="${esc(order.id)}">${ic('tr')} Hapus pesanan</button>`:order.status==='Dikirim'?`<button class="ghost" style="margin-top:14px" data-a="confirm-delivery" data-id="${esc(order.id)}">${ic('ok')} Pesanan sudah diterima</button>`:'';
   return `<div class="pad" style="padding-top:26px"><button class="lnk" data-a="orders-back">${ic('back')} Kembali ke pesanan</button><div class="ey" style="margin-top:20px">Detail pesanan</div><h1 style="margin-top:8px;font-size:26px">${esc(order.id)}</h1><div class="sub">${esc(order.date)} · <span class="st">${esc(order.status)}</span></div><div class="ord" style="margin-top:18px">${lines}<div class="box" style="margin:0;border-radius:0"><h3>Informasi pengiriman</h3><div class="dl">${esc(order.customer.name)}<b>${esc(order.customer.phone)}</b><b>${esc(order.customer.address)}, ${esc(order.customer.city)}, ${esc(order.customer.postcode)}</b><b>${esc(order.customer.email)}</b></div><h3 style="margin-top:20px">Pembayaran</h3><div class="dl">Metode pembayaran<b>${esc(order.payment)}</b></div><div class="l">Subtotal<b>${rp(order.subtotal)}</b></div><div class="l">Pengiriman<b>${rp(order.shipping)}</b></div><div class="l">Diskon<b>- ${rp(order.discount)}</b></div><div class="l tot">Total<b>${rp(order.total)}</b></div>${deleteAction}</div></div></div>`;
  }
 }
 const visible=S.orders.filter(order=>S.tab==0||(S.tab==1&&order.status==='Diproses')||(S.tab==2&&order.status==='Dikirim')||(S.tab==3&&order.status==='Selesai'));
 const cards=visible.map(order=>{
  const items=orderItems(order),first=items[0],count=items.reduce((total,item)=>total+item.qty,0);
  const remove=order.status==='Selesai'?`<button class="ghost" data-a="delete-order" data-id="${esc(order.id)}">${ic('tr')} Hapus</button>`:order.status==='Dikirim'?`<button class="ghost" data-a="confirm-delivery" data-id="${esc(order.id)}">${ic('ok')} Diterima</button>`:'';
  return `<div class="ord" style="margin-bottom:14px"><div class="t"><div>NO. PESANAN<b>${esc(order.id)}</b></div><div>TANGGAL<b>${esc(order.date)}</b></div><span class="st">${esc(order.status)}</span></div><div style="background:#fff3f0;padding:16px;display:flex;gap:14px;align-items:center"><div style="width:76px">${art(first.product)}</div><div style="flex:1"><b style="font-size:13px;font-family:Lexend">${esc(PR[first.product][0])}</b><div class="sub" style="margin:4px 0 0">${items.length>1?`+ ${items.length-1} produk lainnya`:`${esc(first.color)} · ${count} item`}</div></div><b style="font-size:13px">${rp(order.total)}</b></div><div style="display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-top:1px solid var(--line);font-size:12px">Total pesanan <b style="font-size:14px">${rp(order.total)}</b><div style="display:flex;gap:6px"><button class="ghost" data-a="order-detail" data-id="${esc(order.id)}">Lihat detail</button>${remove}</div></div></div>`;
 }).join('');
 return `<div class="pad" style="padding-top:26px"><div class="ey">Aktivitas</div><h1 style="margin-top:8px;font-size:30px">Pesanan aku</h1><div class="sub">Pantau semua pesananmu di satu tempat.</div><div class="tabs">${['Semua','Diproses','Dikirim','Selesai'].map((tab,index)=>`<button class="${S.tab==index?'on':''}" data-a="tab" data-i="${index}">${tab}</button>`).join('')}</div>${cards||`<div class="empty">Belum ada pesanan di tab ini.<br><button class="lnk" style="margin:12px auto 0" data-a="go" data-i="1">Mulai belanja ${ic('arr')}</button></div>`}</div>`;
};
V[8]=()=>{
 const details=profileFields.map(([label,key])=>S.edit?`<label>${label}</label><input class="fi" data-profile="${key}" type="${key==='email'?'email':key==='birthday'?'date':key==='phone'?'tel':'text'}" value="${esc(S.profile[key])}" required>`:`<div class="dl">${label}<b>${esc(key==='birthday'?formattedBirthday(S.profile[key]):S.profile[key])}</b></div>`).join('');
 return `<div class="pad" style="padding-top:26px"><div class="ey">Akun</div><h1 style="margin-top:8px;font-size:30px">Hai, ${esc(S.profile.name)}!</h1><div class="avc"><div class="av">${avatar()}</div><div style="flex:1"><b style="font-family:Lexend">${esc(S.profile.name)}</b><div class="sub" style="margin:4px 0 0">${esc(S.profile.school)} · ${esc(S.profile.schoolClass)}</div>${S.edit?`<label>Kelas</label><input class="fi" data-profile="schoolClass" value="${esc(S.profile.schoolClass)}" required><input id="profile-photo" type="file" accept="image/*" hidden><button class="ghost" style="margin-top:8px" data-a="choose-photo">Ganti foto</button>`:''}</div></div><div class="box" style="margin:0"><div style="display:flex;justify-content:space-between;align-items:center"><div><h3>Informasi pribadi</h3><div class="sub">Kelola informasi dasar akunmu.</div></div><button class="ghost" data-a="${S.edit?'save-profile':'edit'}">${S.edit?'Simpan':'Ubah'}</button></div>${details}</div><div style="height:20px"></div></div>`;
};
const productDetailView=V[2];
V[2]=()=>`<div class="detail-back pad"><button class="lnk" data-a="go" data-i="1">${ic('back')} Kembali ke katalog</button></div>${productDetailView()}`;
phone.addEventListener('click',event=>{
 const target=event.target.closest('[data-a]');
 if(!target)return;
 const action=target.dataset.a;
 if(!['edit','save-profile','choose-photo','order-detail','orders-back','delete-order','confirm-delivery','add','q','cart-remove','cart-checkout','step','tab'].includes(action))return;
 event.preventDefault();event.stopImmediatePropagation();
 if(action==='edit'){S.edit=true;render();return}
 if(action==='choose-photo'){$('profile-photo').click();return}
 if(action==='save-profile'){
  const fields=[...$('scr').querySelectorAll('[data-profile]')];
  const invalid=fields.find(field=>!field.checkValidity());
  if(invalid){invalid.reportValidity();return}
  fields.forEach(field=>S.profile[field.dataset.profile]=field.value.trim());
  S.checkout={...S.checkout,name:S.profile.name,email:S.profile.email,phone:S.profile.phone};
  const saved=saveSaved('peachy-profile',S.profile);S.edit=false;render();toast(saved?'Profil berhasil diperbarui':'Profil diperbarui untuk sesi ini, tetapi gagal disimpan di perangkat');return;
 }
 if(action==='order-detail'){S.orderDetail=target.dataset.id;render();return}
 if(action==='orders-back'){S.orderDetail=null;render();return}
 if(action==='delete-order'){
  const order=S.orders.find(item=>item.id===target.dataset.id);
  if(!order||order.status!=='Selesai'){toast('Hanya pesanan yang sudah selesai yang dapat dihapus');return}
  if(!confirm('Hapus pesanan ini dari riwayat?'))return;
  S.orders=S.orders.filter(item=>item.id!==order.id);
  const saved=saveSaved('peachy-orders',S.orders);S.orderDetail=null;render();toast(saved?'Pesanan berhasil dihapus':'Pesanan dihapus dari sesi ini, tetapi gagal disimpan di perangkat');return;
 }
 if(action==='confirm-delivery'){
  const order=S.orders.find(item=>item.id===target.dataset.id);
  if(!order||order.status!=='Dikirim'){toast('Konfirmasi hanya tersedia untuk pesanan yang sedang dikirim');return}
  order.status='Selesai';
  const saved=saveSaved('peachy-orders',S.orders);render();toast(saved?'Pesanan ditandai selesai':'Status diperbarui, tetapi gagal disimpan di perangkat');return;
 }
 if(action==='add'){
  const product=S.img,color=S.col;
  const existing=S.cart.find(item=>item.product===product&&item.color===color);
  if(existing)existing.qty++;else S.cart.push({product,qty:1,color});
  saveCart();bump();go(4);toast('Produk ditambahkan ke keranjang');return;
 }
 if(action==='q'){
  const item=S.cart[Number(target.dataset.i)];
  if(!item)return;
  item.qty=Math.max(1,item.qty+Number(target.dataset.delta));
  saveCart();render();return;
 }
 if(action==='cart-remove'){
  S.cart.splice(Number(target.dataset.i),1);saveCart();render();return;
 }
 if(action==='cart-checkout'){
  if(!S.cart.length){toast('Keranjang masih kosong');return}
  go(5);return;
 }
 if(action==='tab'){S.tab=Number(target.dataset.i);S.orderDetail=null;render();return}
 if(action==='step'){
  if(S.step===1){
   if(!S.cart.length){toast('Keranjang masih kosong');go(4);return}
   const fields=[...$('scr').querySelectorAll('[data-checkout]')];
   const invalid=fields.find(field=>!field.checkValidity());
   if(invalid){invalid.reportValidity();return}
   fields.forEach(field=>S.checkout[field.dataset.checkout]=field.value.trim());
  }else if(S.step===2){
   const subtotal=cartSubtotal(),shipping=10000,discount=10000;
   const order={id:`PP-${Date.now()}`,date:new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),status:'Diproses',items:S.cart.map(item=>({...item})),customer:{...S.checkout},payment:paymentNames[S.pay],subtotal,shipping,discount,total:subtotal+shipping-discount};
   S.orders.unshift(order);
   if(!saveSaved('peachy-orders',S.orders))toast('Pesanan dibuat, tetapi gagal disimpan di perangkat');
   S.cart=[];saveCart();
  }
  if(S.step<3)S.step++;else{S.orderDetail=null;S.tab=0;go(6);return}
  render();return;
 }
},true);
phone.addEventListener('change',event=>{
 const input=event.target;
 if(input.id!=='profile-photo'||!input.files||!input.files[0])return;
 const file=input.files[0];
 if(!file.type.startsWith('image/')){toast('Pilih file gambar untuk foto profil');input.value='';return}
 if(file.size>3*1024*1024){toast('Ukuran foto maksimal 3 MB');input.value='';return}
 const reader=new FileReader();
 reader.onload=()=>{S.photo=reader.result;const saved=saveSaved('peachy-profile-photo',S.photo);render();toast(saved?'Foto profil berhasil diperbarui':'Foto diperbarui untuk sesi ini, tetapi gagal disimpan di perangkat')};
 reader.onerror=()=>toast('Foto gagal dibaca. Coba pilih file lain.');
 reader.readAsDataURL(file);
});

const chatEl=document.createElement('div');
chatEl.innerHTML=`
<div class="chat-ov" id="chat-ov"></div>
<aside class="chat-pnl" id="chat-pnl" aria-label="Peachy Bot">
 <div class="chat-hd">
  <div class="av">PB</div>
  <div style="flex:1"><b>Peachy Bot ✨</b><small>Online · Siap bantu bestie</small></div>
  <button class="chat-cl" id="chat-clr" aria-label="Hapus riwayat chat" title="Hapus riwayat chat">${ic('tr')}</button>
  <button class="chat-cl" id="chat-cl" aria-label="Tutup chat" title="Tutup">${ic('close')}</button>
 </div>
 <div class="chat-bd" id="chat-bd"></div>
 <div class="chat-qq" id="chat-qq">
  <button data-q="Rekomendasi produk best seller dong!">🔥 Best Seller</button>
  <button data-q="Ada promo gratis ongkir?">🚚 Promo Ongkir</button>
  <button data-q="Gimana cara tambah barang baru?">➕ Tambah Barang</button>
  <button data-q="Metode pembayaran apa aja?">💳 Pembayaran</button>
 </div>
 <form class="chat-ft" id="chat-fm">
  <input id="chat-in" placeholder="Tanya Peachy Bot..." autocomplete="off">
  <button type="submit" aria-label="Kirim">${ic('send')}</button>
 </form>
</aside>
<div class="mdl-ov" id="prod-mdl">
 <form class="mdl" id="prod-fm">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
   <h3>Tambah Barang Baru</h3>
   <button type="button" class="chat-cl" id="prod-cl" aria-label="Tutup">${ic('close')}</button>
  </div>
  <div class="sub" style="margin-top:0">Masukkan detail barang, foto, dan harganya untuk ditampilkan di katalog.</div>
  <label>Nama Barang</label>
  <input class="fi" id="p-name" placeholder="Contoh: Peachy Hoodie Oversize" required>
  <label>Kategori</label>
  <select class="fi" id="p-cat">
   <option value="Apparel">Apparel</option>
   <option value="Tas Sekolah">Tas Sekolah</option>
   <option value="Stationery">Stationery</option>
   <option value="Aksesori">Aksesori</option>
   <option value="Bestie Set">Bestie Set</option>
   <option value="New Drop">New Drop</option>
   <option value="Lifestyle">Lifestyle</option>
  </select>
  <label>Harga (Rp)</label>
  <input class="fi" id="p-price" type="number" min="1000" step="500" placeholder="Contoh: 125000" required>
  <label>Foto Barang</label>
  <input type="file" id="p-file" accept="image/*" hidden>
  <div class="img-prev" id="p-prev" tabindex="0">
   <div id="p-prev-txt"><div style="font-size:24px;color:var(--pk);display:grid;place-items:center;margin-bottom:4px">${ic('cam')}</div>Klik untuk pilih foto barang</div>
  </div>
  <div style="display:flex;gap:10px;margin-top:18px">
   <button type="button" class="ghost" style="flex:1;padding:13px" id="prod-cancel">Batal</button>
   <button type="submit" class="btn" style="flex:1;margin-top:0;justify-content:center;padding:13px">Simpan Barang</button>
  </div>
 </form>
</div>`;
document.body.appendChild(chatEl);

const DEFAULT_CHAT=[{role:'bot',text:'Hai bestie! 🌸 Aku Peachy Bot. Ada yang bisa aku bantu? Kamu bisa tanya soal produk, harga, pengiriman, atau cara tambah barang!'}];
S.chat=readSaved('peachy-chat',DEFAULT_CHAT);
if(!Array.isArray(S.chat)||!S.chat.length)S.chat=[...DEFAULT_CHAT];

function renderChat(animateAll=false){
 const bd=$('chat-bd');
 if(!bd)return;
 bd.innerHTML=S.chat.map((m,idx)=>`<div class="c-msg ${m.role==='usr'?'usr':'bot'}${animateAll?' anim':''}" style="${animateAll?`animation-delay:${idx*45}ms`:''}">${esc(m.text)}</div>`).join('');
 bd.scrollTop=bd.scrollHeight;
}
function appendChatBubble(m){
 const bd=$('chat-bd');
 if(!bd)return;
 const el=document.createElement('div');
 el.className=`c-msg ${m.role==='usr'?'usr':'bot'} anim`;
 el.textContent=m.text;
 bd.appendChild(el);
 bd.scrollTop=bd.scrollHeight;
}
function showTypingIndicator(){
 const bd=$('chat-bd');
 if(!bd)return null;
 const el=document.createElement('div');
 el.className='c-msg bot typing anim';
 el.id='chat-typing';
 el.innerHTML='<i></i><i></i><i></i>';
 bd.appendChild(el);
 bd.scrollTop=bd.scrollHeight;
 return el;
}
function toggleChat(open){
 const pnl=$('chat-pnl'),ov=$('chat-ov');
 const isOpen=typeof open==='boolean'?open:!pnl.classList.contains('s');
 pnl.classList.toggle('s',isOpen);
 ov.classList.toggle('s',isOpen);
 if(isOpen){renderChat(true);setTimeout(()=>$('chat-in').focus(),150)}
}
function botReply(q){
 const s=q.toLowerCase();
 if(s.includes('tambah')||s.includes('masukin')||s.includes('upload')||s.includes('jual'))
  return 'Buat nambahin barang baru, kamu tinggal buka menu Katalog (Shop) lalu klik tombol "+ Tambah barang". Kamu bisa masukin nama barang, kategori, foto, dan harganya lho!';
 if(s.includes('ongkir')||s.includes('promo')||s.includes('diskon'))
  return 'Lagi ada promo Gratis Ongkir buat bestie dengan minimal belanja Rp150.000! Plus potongan langsung Rp10.000 di halaman keranjang 🎉';
 if(s.includes('bayar')||s.includes('payment')||s.includes('transfer')||s.includes('cod'))
  return 'Kami menerima pembayaran lewat Transfer Bank, E-Wallet (GoPay/OVO/Dana/ShopeePay), dan Bayar di Tempat (COD) buat area tertentu!';
 if(s.includes('kirim')||s.includes('lama')||s.includes('pengiriman'))
  return 'Pesanan kamu dikirim dalam 1–2 hari kerja dan biasanya tiba dalam 2–4 hari. Bisa kirim langsung ke sekolah juga lho!';
 if(s.includes('rekomendasi')||s.includes('best')||s.includes('produk')||s.includes('barang')||s.includes('harga')){
  const list=PR.slice(0,4).map(p=>`${p[0]} (${rp(p[2])})`).join(', ');
  return `Saat ini ada ${PR.length} produk kece di katalog! Beberapa favorit bestie: ${list}. Kamu juga bisa nambahin produkmu sendiri di Katalog!`;
 }
 if(s.includes('kategori'))
  return 'Kita punya kategori Apparel, Tas Sekolah, Stationery, Aksesori, Bestie Set, dan New Drop lengkap dengan foto ilustrasinya!';
 if(s.includes('halo')||s.includes('hai')||s.includes('hi')||s.includes('pagi')||s.includes('malam'))
  return `Halo juga bestie ${S.profile?.name||''}! ✨ Mau cari merchandise sekolah atau mau tambah barang baru hari ini?`;
 return 'Makasih udah chat Peachy Bot! 🌸 Kamu bisa tanya seputar daftar produk & harga, promo ongkir, metode pembayaran, atau klik "+ Tambah barang" di halaman Katalog buat masukin produkmu sendiri.';
}
let botTimer=null;
function sendChat(text){
 const msg=text.trim();
 if(!msg)return;
 const usrMsg={role:'usr',text:msg};
 S.chat.push(usrMsg);
 saveSaved('peachy-chat',S.chat);
 const oldTyping=$('chat-typing');
 if(oldTyping)oldTyping.remove();
 clearTimeout(botTimer);
 appendChatBubble(usrMsg);
 const typingEl=showTypingIndicator();
 botTimer=setTimeout(()=>{
  if(typingEl)typingEl.remove();
  const botMsg={role:'bot',text:botReply(msg)};
  S.chat.push(botMsg);
  saveSaved('peachy-chat',S.chat);
  appendChatBubble(botMsg);
 },550);
}
$('chat-clr').onclick=()=>{
 const bd=$('chat-bd');
 clearTimeout(botTimer);
 if(bd)bd.classList.add('clearing');
 setTimeout(()=>{
  S.chat=[...DEFAULT_CHAT];
  saveSaved('peachy-chat',S.chat);
  if(bd)bd.classList.remove('clearing');
  renderChat(true);
  toast('Riwayat chat berhasil dihapus');
 },240);
};
$('chat-cl').onclick=()=>toggleChat(false);
$('chat-ov').onclick=()=>toggleChat(false);
$('chat-fm').onsubmit=e=>{e.preventDefault();const inp=$('chat-in');sendChat(inp.value);inp.value=''};
$('chat-qq').onclick=e=>{const b=e.target.closest('button[data-q]');if(b)sendChat(b.dataset.q)};

let tempProdImg='';
function toggleProdModal(open){
 const m=$('prod-mdl');
 const isOpen=typeof open==='boolean'?open:!m.classList.contains('s');
 m.classList.toggle('s',isOpen);
 if(isOpen){
  $('prod-fm').reset();
  if(S.catFilter)$('p-cat').value=S.catFilter;
  tempProdImg='';
  $('p-prev').innerHTML=`<div id="p-prev-txt"><div style="font-size:24px;color:var(--pk);display:grid;place-items:center;margin-bottom:4px">${ic('cam')}</div>Klik untuk pilih foto barang</div>`;
  setTimeout(()=>$('p-name').focus(),120);
 }
}
$('prod-cl').onclick=()=>toggleProdModal(false);
$('prod-cancel').onclick=()=>toggleProdModal(false);
$('prod-mdl').onclick=e=>{if(e.target.id==='prod-mdl')toggleProdModal(false)};
$('p-prev').onclick=()=>$('p-file').click();
$('p-file').onchange=e=>{
 const file=e.target.files&&e.target.files[0];
 if(!file)return;
 if(!file.type.startsWith('image/')){toast('Pilih file gambar yang valid');return}
 const reader=new FileReader();
 reader.onload=()=>{
  const img=new Image();
  img.onload=()=>{
   const canvas=document.createElement('canvas');
   const max=500;
   let w=img.width,h=img.height;
   if(w>h&&w>max){h=Math.round(h*max/w);w=max}
   else if(h>max){w=Math.round(w*max/h);h=max}
   canvas.width=w;canvas.height=h;
   canvas.getContext('2d').drawImage(img,0,0,w,h);
   tempProdImg=canvas.toDataURL('image/jpeg',0.82);
   $('p-prev').innerHTML=`<img src="${tempProdImg}" alt="Preview foto barang">`;
  };
  img.src=reader.result;
 };
 reader.readAsDataURL(file);
};
$('prod-fm').onsubmit=e=>{
 e.preventDefault();
 const name=$('p-name').value.trim();
 const cat=$('p-cat').value;
 const price=parseInt($('p-price').value,10);
 if(!name||!price||price<=0){toast('Lengkapi nama dan harga barang');return}
 if(!tempProdImg){toast('Silakan pilih foto barang terlebih dahulu');return}
 const badge=name.split(/\s+/).map(w=>w[0]).join('').slice(0,4).toUpperCase()||'NEW';
 const palettes=[['#ffe3dc','#d94f6e'],['#ecdff7','#9a5bb0'],['#dcf3ea','#3f8f74'],['#fff0c0','#c08a1e'],['#d9e9fa','#4a7bb0'],['#f7dce8','#b05580']];
 const pal=palettes[PR.length%palettes.length];
 const newProd=[name,cat,price,badge,pal[0],pal[1],tempProdImg];
 PR.push(newProd);
 const customList=readSaved('peachy-custom-products',[]);
 customList.push(newProd);
 saveSaved('peachy-custom-products',customList);
 toggleProdModal(false);
 S.cur=1;
 render();
 toast('Barang baru berhasil ditambahkan!');
};

phone.addEventListener('click',event=>{
 const target=event.target.closest('[data-a]');
 if(!target)return;
 const action=target.dataset.a;
 if(action==='chat-toggle'){
  event.preventDefault();event.stopImmediatePropagation();
  toggleChat();
 }else if(action==='add-prod-open'){
  event.preventDefault();event.stopImmediatePropagation();
  toggleProdModal(true);
 }else if(action==='clear-cat'){
  event.preventDefault();event.stopImmediatePropagation();
  S.catFilter='';render();
 }
},true);

S.edit=false;render();
