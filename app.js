const $=s=>document.querySelector(s)
const photos=['1514888286974-6c03e2ca1dba','1548199973-03cce0bbc87b','1552053831-71594a27632d','1574158622682-e40e69881006','1583337130417-3346a1be7dee','1601758124510-52d02ddb7cbd']
const photo=i=>'<img src="'+photos[i]+'.jpg" alt="'+['Mèo bên bàn','Hai chú chó chạy trên đường','Chó Golden','Mèo mướp','Chó mặc áo vàng','Gia đình cùng thú cưng'][i]+'">'
const services=[
 ['Tắm và sấy',120,1,'45 phút · Tắm dịu nhẹ, sấy khô và chải lông.'],
 ['Cắt tỉa lông',180,0,'60 phút · Gỡ rối và tỉa gọn theo dáng lông.'],
 ['Chăm sóc trọn gói',260,2,'90 phút · Tắm, sấy, tỉa lông và cắt móng.']]
const products=[
 ['Áo nỉ nắng mai',149,4,'Chó','Vải nỉ mềm, vòng ngực 40–46 cm. Giặt tay bằng nước mát.'],
 ['Vòng cổ chuông nhỏ',69,3,'Mèo','Khóa tự bung, chiều dài 18–26 cm. Chừa khoảng trống hai ngón tay khi đeo.'],
 ['Dây dắt đi dạo',129,1,'Chó','Dây dệt dài 1,5 m có tay cầm bọc đệm.'],
 ['Bàn chải lông mềm',89,0,'Mèo','Đầu chải bo tròn phù hợp với mèo lông ngắn.'],
 ['Bóng cao su',59,2,'Chó','Đường kính 7 cm. Giám sát thú cưng khi chơi.'],
 ['Đệm ngủ tròn',219,5,'Mèo','Đệm đường kính 45 cm, vỏ tháo rời để giặt.']]
const money=n=>(n*1000).toLocaleString('vi-VN')+' đ'
const link=(url,name)=>'<a class="action" href="#'+url+'">'+name+'</a>'
const grid=arr=>'<div class="row g-4">'+arr.map(x=>'<div class="col-md-6 col-lg-4"><article>'+x+'</article></div>').join('')+'</div>'
const cards=()=>grid(services.map(([name,p,img,desc],i)=>photo(img)+'<h3>'+name+'</h3><p>'+desc+'</p>'+link('book/'+i,money(p)+' ↗')))
const hero=(title,desc,img,actions)=>'<section class="hero"><div class="copy"><small>PAWCARE　 /　 NGHỆ AN</small><h1>'+title+'</h1><p>'+desc+'</p>'+actions+'</div>'+photo(img)+'</section>'
let cart={}
try{cart=JSON.parse(localStorage.paw||'{}')}catch{}
function countCart(){$('#count').textContent=Object.values(cart).reduce((a,b)=>a+b,0)}
let timer
function change(i,n){
 cart[i]=(cart[i]||0)+n
 if(cart[i]<=0)delete cart[i]
 try{localStorage.paw=JSON.stringify(cart)}catch{}
 countCart()
 if(location.hash==='#cart')render(false)
 else{$('#notice').textContent='Đã thêm vào giỏ';clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',1600)}
}
function filterShop(){
 const term=$('#query').value.trim().toLowerCase(),kind=$('#kind').value
 $('#results').innerHTML=grid(products.map(([name,p,img,k],i)=>name.toLowerCase().includes(term)&&(!kind||kind===k)?
 '<a href="#item/'+i+'">'+photo(img)+'<h2 class="card-name">'+name+'</h2></a><p>'+money(p)+' · '+k+'</p><button onclick="change('+i+',1)">Thêm vào giỏ</button>　<a href="#item/'+i+'">Chi tiết ↗</a>':'').filter(Boolean))
 if(!$('#results article'))$('#results').textContent='Không tìm thấy sản phẩm. Hãy thử từ khóa khác.'
}
function form(book,i){
 const now=new Date(),today=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
 return `<form><h2 class="mt-0">${book?'Đặt lịch chăm sóc':'Liên hệ PawCare'}</h2>
 <label>Họ tên<input required pattern=".*\\S.*" maxlength="60"></label>
 <label>Số điện thoại<input type="tel" required pattern="0[0-9]{9}" placeholder="10 chữ số, bắt đầu bằng 0"></label>
 ${book?`<label>Thú cưng<select><option>Chó</option><option>Mèo</option></select></label>
 <label>Dịch vụ<select>${services.map(([s,p],j)=>'<option '+(i===j?'selected':'')+'>'+s+' · '+money(p)+'</option>').join('')}</select></label>
 <label>Ngày hẹn<input type="date" min="${today}" required></label><label>Giờ hẹn<select><option>09:00</option><option>11:00</option><option>14:00</option><option>16:00</option></select></label>`:'<label>Lời nhắn<textarea required maxlength="500"></textarea></label>'}
 <p>Bản mô phỏng. Hãy dùng dữ liệu mẫu.</p><button>${book?'Xác nhận lịch':'Gửi lời nhắn'}</button><p role="alert"></p></form>`
}
function render(top=true){
 const [page,num]=location.hash.slice(1).split('/'),i=Number(num)||0
 const app=$('#app')
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash===(location.hash||'#home')))
 switch(page){
 case 'about':app.innerHTML=hero('Về <em>PawCare</em>','PawCare là cửa hàng thú cưng mô phỏng tại Nghệ An. Chúng mình gom bảng giá chăm sóc và phụ kiện vào cùng một nơi để bạn dễ sắp xếp buổi hẹn cho chó, mèo.',5,link('contact','Liên hệ'));break
 case 'spa':app.innerHTML='<h2>Chọn dịch vụ cho bé</h2><p>Chọn mức giá bên dưới để đặt lịch theo gói.</p>'+cards();break
 case 'shop':app.innerHTML='<h2>Phụ kiện cho chó mèo</h2><div class="row mb-3"><label class="col-sm-8">Tìm sản phẩm<input id="query" placeholder="Ví dụ, áo nỉ" oninput="filterShop()"></label><label class="col-sm-4">Dành cho<select id="kind" onchange="filterShop()"><option value="">Tất cả</option><option>Chó</option><option>Mèo</option></select></label></div><p>Ảnh thú cưng minh họa cho từng nhóm phụ kiện.</p><div id="results"></div>';filterShop();break
 case 'item':{const [name,p,img,k,d]=products[i]||products[0];app.innerHTML=hero(name,d+' Phụ kiện cho '+k.toLowerCase()+'. Ảnh minh họa.',img,'<p class="price">'+money(p)+'</p><button onclick="change('+(products[i]?i:0)+',1)">Thêm vào giỏ</button>　<a href="#shop">Quay lại</a>');break}
 case 'cart':{let total=0;app.innerHTML='<h2>Giỏ hàng</h2>'+Object.keys(cart).map(j=>{
 const [name,p]=products[j];total+=p*cart[j]
 return `<div class="box d-flex flex-wrap gap-3 align-items-center mb-2"><strong class="me-auto">${name}</strong><button aria-label="Giảm" onclick="change(${j},-1)">−</button>${cart[j]}<button aria-label="Tăng" onclick="change(${j},1)">+</button>${money(p*cart[j])}<button onclick="change(${j},-${cart[j]})">Xóa</button></div>`
 }).join('')+(total?'<h2>Tổng cộng '+money(total)+'</h2>':'<p>Giỏ hàng đang trống.</p>')+link('shop','Tiếp tục mua');break}
 case 'book':case 'contact':
 app.innerHTML=form(page==='book',i)
 $('form').onsubmit=e=>{
 e.preventDefault();const f=e.target.elements
 if(page==='book'&&new Date(f[4].value+'T'+f[5].value)<=new Date())return $('[role=alert]').textContent='Chọn giờ hẹn trong tương lai.'
 if(page==='contact'&&!f[2].value.trim())return $('[role=alert]').textContent='Hãy nhập lời nhắn.'
 app.innerHTML='<section class="box"><h2>'+(page==='book'?'Lịch hẹn mẫu đã tạo':'Đã kiểm tra lời nhắn')+'</h2><p>'+(page==='book'?f[3].value+' · '+f[4].value+' · '+f[5].value:'')+'</p><p>Dữ liệu chưa được gửi tới cửa hàng.</p>'+link('home','Về trang chủ')+'</section>'
 };break
 default:app.innerHTML=hero('Chăm từng chút,<br><em>yêu thật nhiều.</em>','Tắm sấy, cắt tỉa và chọn phụ kiện cho chó mèo. Xem giá trước khi đặt lịch cho bé.',4,'<a class="action hot" href="#book">Đặt lịch ngay ↗</a>　<a href="#shop">Cửa hàng →</a>')+'<h2>Dịch vụ chăm sóc</h2>'+cards()
 }
 // Mỗi màn hình có một tiêu đề chính để trình đọc màn hình nhận diện.
 if(!app.querySelector('h1')){
  const old=app.querySelector('h2')
  const heading=document.createElement('h1')
  heading.className='page-title '+old.className
  heading.textContent=old.textContent
  old.replaceWith(heading)
 }
 if(page==='shop'||page==='spa'){
  app.querySelectorAll('article h3').forEach(old=>{
   const title=document.createElement('h2')
   title.className='card-name'
   title.textContent=old.textContent
   old.replaceWith(title)
  })
 }
 document.title=$('h1,h2').innerText+' | PawCare'
 if(top)scrollTo(0,0)
}
window.onhashchange=()=>render()
countCart();render()
