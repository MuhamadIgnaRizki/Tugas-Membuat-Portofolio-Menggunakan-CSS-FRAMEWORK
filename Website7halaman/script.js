const DEFAULT_MENU = [
    { id: '1', name: 'Nasi Liwet (Per Kg)', category: 'Makanan', price: 40000, unit: 'kg', icon: 'fa-bowl-rice' },
    { id: '2', name: 'Paket Ayam Bakar', category: 'Makanan', price: 25000, unit: 'porsi', icon: 'fa-drumstick-bite' },
    { id: '3', name: 'Mendoan (Per Porsi)', category: 'Makanan', price: 20000, unit: 'porsi', icon: 'fa-utensils' },
    { id: '4', name: 'Ikan Mujair', category: 'Lauk', price: 10000, unit: 'ekor', icon: 'fa-fish' },
    { id: '5', name: 'Ikan Mas (Per Kg)', category: 'Lauk', price: 75000, unit: 'kg', icon: 'fa-fish' },
    { id: '6', name: 'Ikan Gurame (Per Kg)', category: 'Lauk', price: 130000, unit: 'kg', icon: 'fa-fish' },
    { id: '7', name: 'Tahu / Tempe Goreng', category: 'Lauk', price: 5000, unit: 'pcs', icon: 'fa-cubes' },
    { id: '8', name: 'Sambal Dadak + Lalapan', category: 'Pelengkap', price: 0, unit: 'porsi', icon: 'fa-pepper-hot' },
    { id: '9', name: 'Tumis Kangkung', category: 'Pelengkap', price: 10000, unit: 'porsi', icon: 'fa-bowl-food' },
    { id: '10', name: 'Nasi Timbel', category: 'Pelengkap', price: 7000, unit: 'porsi', icon: 'fa-bowl-rice' },
    { id: '11', name: 'Tutut', category: 'Pelengkap', price: 10000, unit: 'porsi', icon: 'fa-mug-hot' },
    { id: '12', name: 'Pencok Kacang (Per Porsi)', category: 'Pelengkap', price: 10000, unit: 'porsi', icon: 'fa-bowl-food' },
    { id: '13', name: 'Jengkol Goreng (Per Porsi)', category: 'Pelengkap', price: 15000, unit: 'porsi', icon: 'fa-bowl-food' },
    { id: '14', name: 'Kelapa Muda', category: 'Minuman', price: 10000, unit: 'gelas', icon: 'fa-glass-water' },
    { id: '15', name: 'Jus Jeruk (Dingin)', category: 'Minuman', price: 7000, unit: 'gelas', icon: 'fa-citrus' },
    { id: '16', name: 'Jus Jeruk (Panas)', category: 'Minuman', price: 7000, unit: 'cangkir', icon: 'fa-mug-hot' },
    { id: '17', name: 'Teh Manis (Dingin)', category: 'Minuman', price: 6000, unit: 'gelas', icon: 'fa-glass-water' },
    { id: '18', name: 'Teh Manis (Panas)', category: 'Minuman', price: 6000, unit: 'cangkir', icon: 'fa-mug-hot' }
];

window.onload = function() {
const container = document.getElementById('menu-container');
if (container) {
    container.innerHTML = DEFAULT_MENU.map(item => {
    const priceText = item.price === 0 ? 'Gratis' : `Rp ${item.price.toLocaleString('id-ID')} / ${item.unit}`;
     return `
    <div class="igna_menu_card">
    <div class="igna_menu_icon">
    <i class="fa-solid ${item.icon || 'fa-utensils'}"></i>
        </div>
        <div style="flex: 1;">
        <h4 class="igna_menu_title">${item.name}</h4>
        <span class="igna_menu_badge">${item.category}</span>
        <p class="igna_menu_price">${priceText}</p>
         </div>
        </div>
    `;
 }).join('');
    }
};

function switchSection(sectionId) {
    const sections = ['home', 'about', 'services', 'portfolio', 'address', 'blog', 'contact'];
    sections.forEach(sec => {
     const el = document.getElementById(`section-${sec}`);
    if (el) {
    if (sec === sectionId) {
    el.classList.remove('igna_hidden');
    } else {
    el.classList.add('igna_hidden');
      }
  }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function validateForm() {
    var nama = document.getElementById("igna_nama").value;
    var telepon = document.getElementById("igna_telepon").value;
    
    if (nama.trim() === "") {
    alert("Nama lengkap tidak boleh kosong!");
    return false;
    }
    if (telepon.trim() === "") {
    alert("Nomor telepon tidak boleh kosong!");
    return false;
    }
    
    alert("Terima kasih " + nama + ", pesanan Anda telah berhasil dikirim ke Warung Nasi Syabani!");
    return true;
}