document.addEventListener("DOMContentLoaded", function() {
    
    const mobileBtn = document.getElementById('mobile-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            mobileMenu.classList.toggle('flex');
        });
    }

    const postsContainer = document.getElementById('posts-container');
    
    if (postsContainer) {
        fetch('https://jsonplaceholder.typicode.com/posts/69')
            .then(response => {
                if (!response.ok) throw new Error('Gagal mengambil data');
                return response.json();
            })
            .then(data => {
                postsContainer.innerHTML = '';
                
                const postHTML = `
                    <div class="bg-white border border-gray-100 shadow-xl p-10 relative overflow-hidden group">
                        <div class="absolute top-0 left-0 w-1 h-full bg-[#653818]"></div>
                        <span class="text-[10px] font-bold tracking-[0.25em] text-gray-400 uppercase mb-4 block">
                            Post #${data.id}
                        </span>
                        <h3 class="font-serif text-2xl text-gray-900 mb-6 capitalize leading-tight">
                            ${data.title}
                        </h3>
                        <p class="text-gray-600 leading-loose font-light text-sm mb-8">
                            ${data.body}
                        </p>
                        <div class="flex items-center gap-4 border-t border-gray-100 pt-6">
                            <span class="text-[10px] font-bold tracking-widest text-[#653818] uppercase">Tothan Delon Siburian (2381069)</span>
                        </div>
                    </div>
                `;
                postsContainer.innerHTML = postHTML;
            })
            .catch(error => {
                postsContainer.innerHTML = `<p class="text-center text-red-500 tracking-widest text-xs uppercase">Gagal memuat data API.</p>`;
            });
    }

    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const alertBox = document.getElementById('alertBox');
            const fullname = document.getElementById('fullname').value.trim();
            const nim = document.getElementById('nim').value.trim();
            const email = document.getElementById('email').value.trim();
            const faculty = document.getElementById('faculty').value;
            const dob = document.getElementById('dob').value;
            const phone = document.getElementById('phone').value.trim();
            const address = document.getElementById('address').value.trim();
            const gender = document.querySelector('input[name="gender"]:checked');

            alertBox.classList.remove('hidden', 'bg-green-100', 'text-green-800', 'bg-red-100', 'text-red-800');

            if (!fullname || !nim || !email || !faculty || !dob || !phone || !address || !gender) {
                alertBox.classList.remove('hidden');
                alertBox.classList.add('bg-red-100', 'text-red-800');
                alertBox.innerText = 'Semua kolom wajib diisi!';
                window.scrollTo(0, 0);
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alertBox.classList.remove('hidden');
                alertBox.classList.add('bg-red-100', 'text-red-800');
                alertBox.innerText = 'Format email tidak valid!';
                window.scrollTo(0, 0);
                return;
            }

            if (isNaN(phone) || phone.length < 10) {
                alertBox.classList.remove('hidden');
                alertBox.classList.add('bg-red-100', 'text-red-800');
                alertBox.innerText = 'Nomor telepon harus angka dan minimal 10 digit!';
                window.scrollTo(0, 0);
                return;
            }

            alertBox.classList.remove('hidden');
            alertBox.classList.add('bg-green-100', 'text-green-800');
            alertBox.innerText = 'Pendaftaran Berhasil! Data Anda telah dikirim.';
            contactForm.reset();
            window.scrollTo(0, 0);
        });
    }
});