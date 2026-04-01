(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();async function e(e){try{let t=document.querySelector(e);if(!t)return;t.innerHTML=``}catch(e){console.error(`Error loading header:`,e)}}var t=`<div class="flex gap-4">\r
    <aside\r
        class="fixed inset-y-0 left-0 w-[260px] bg-gradient-to-tr from-[#42424a] to-[#191919] text-white flex flex-col font-sans overflow-y-auto rounded-lg no-scrollbar shadow-2xl z-50">\r
        <!-- Logo Section -->\r
        <div class="px-6 py-6 flex items-center space-x-3">\r
            <img src="assets/Vector.png" alt="Material Design" class="w-8 h-8 object-contain">\r
            <div class="font-medium text-[12px] tracking-wide text-white">Material Dashboard 2 Pro</div>\r
        </div>\r
\r
        <hr class="border-t border-white/20 mx-4" />\r
\r
\r
        <div class="py-4">\r
            <div class="flex items-center space-x-4 px-6 py-2 hover:bg-white/5 transition-colors cursor-pointer">\r
                <img src="assets/Profile Picture.png" alt="Brooklyn Alice"\r
                    class="w-9 h-9 rounded-full object-cover shadow-sm border border-white/10">\r
                <div class="text-[14px] font-light text-white/80 flex-1">Brooklyn Alice</div>\r
            </div>\r
        </div>\r
\r
        <hr class="border-t border-white/20 mx-4 mb-4" />\r
\r
        <nav class="flex-1 px-4 space-y-1 mb-8">\r
\r
            <!-- Dashboards Menu Item -->\r
            <div>\r
                <div onclick="document.getElementById('dashboards-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                    class="flex items-center px-3 py-2.5 rounded-lg bg-white/10 shadow-sm cursor-pointer mb-2 hover:bg-white/20 transition-all">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg shadow-md">\r
                        <img src="assets/dashboard.png" alt="Dashboards" class="w-[18px] h-[18px] object-contain">\r
                    </div>\r
                    <div class="text-[14px] font-medium text-white flex-1">Dashboards</div>\r
                    <span\r
                        class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_less</span>\r
                </div>\r
\r
                <ul id="dashboards-submenu"\r
                    class="mt-1 mb-3 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden">\r
                    <li>\r
                        <a href="index.html"\r
                            class="flex items-center px-4 py-2.5 rounded-lg bg-[#E91E63] shadow-md group mb-1 gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-white text-left">A</span>\r
                            <div class="text-[14px] font-normal text-white">Analytics</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="pages/discover.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">D</span>\r
                            <div class="text-[14px] font-light">Discover</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="pages/sales.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                            <div class="text-[14px] font-light">Sales</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="pages/automotive.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                            <div class="text-[14px] font-light">Automotive</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="pages/smart-home.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                            <div class="text-[14px] font-light">Smart Home</div>\r
                        </a>\r
                    </li>\r
                </ul>\r
            </div>\r
            <div class="pt-5 pb-2 px-3">\r
                <span class="text-[12px] font-bold uppercase tracking-wider text-white/60">PAGES</span>\r
            </div>\r
            <div>\r
                <!-- Pages Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('pages-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/pages.png" alt="Pages"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Pages</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="pages-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light">Profile Overview</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                                <div class="text-[14px] font-light">All Projects</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">M</span>\r
                                <div class="text-[14px] font-light">Messages</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('users-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">U</span>\r
                                <div class="text-[14px] font-light flex-1">Users</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="users-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Users nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('account-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                                <div class="text-[14px] font-light flex-1">Account</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="account-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Account nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('projects-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light flex-1">Projects</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="projects-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Projects nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('vr-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light flex-1">Virtual Reality</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="vr-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Virtual Reality nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light">Pricing Page</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">R</span>\r
                                <div class="text-[14px] font-light">RTL</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">W</span>\r
                                <div class="text-[14px] font-light">Widgets</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">C</span>\r
                                <div class="text-[14px] font-light">Charts</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                                <div class="text-[14px] font-light">Sweet Alerts</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">N</span>\r
                                <div class="text-[14px] font-light">Notifications</div>\r
                            </a>\r
                        </li>\r
\r
                        <!-- Dashboard sub-items will go here -->\r
                    </ul>\r
                </div>\r
                <!-- Applications Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('apps-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/apps.png" alt="Applications"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Applications</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="apps-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">C</span>\r
                                <div class="text-[14px] font-light">CRM</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">K</span>\r
                                <div class="text-[14px] font-light">Kanban</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">D</span>\r
                                <div class="text-[14px] font-light">DataTables</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">C</span>\r
                                <div class="text-[14px] font-light">Calender</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                                <div class="text-[14px] font-light">Stats</div>\r
                            </a>\r
                        </li>\r
                    </ul>\r
                </div>\r
                <!-- Ecommerce Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('ecommerce-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/basket.png" alt="Ecommerce"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Ecommerce</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="ecommerce-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <li>\r
                            <div onclick="document.getElementById('products-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light flex-1">Products</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="products-submenu"\r
                                class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">N</span>\r
                                        <div class="text-[14px] font-light">New Product</div>\r
                                    </a>\r
                                </li>\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">E</span>\r
                                        <div class="text-[14px] font-light">Edit Product</div>\r
                                    </a>\r
                                </li>\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                        <div class="text-[14px] font-light">Product Page</div>\r
                                    </a>\r
                                </li>\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                        <div class="text-[14px] font-light">Product List</div>\r
                                    </a>\r
                                </li>\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('orders-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">O</span>\r
                                <div class="text-[14px] font-light flex-1">Orders</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="orders-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">R</span>\r
                                <div class="text-[14px] font-light">Referral</div>\r
                            </a>\r
                        </li>\r
                    </ul>\r
                </div>\r
                <!-- Authentication Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('auth-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/authentication.png" alt="Authentication"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Authentication</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="auth-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <!-- Authentication sub-items will go here -->\r
                    </ul>\r
                </div>\r
            </div>\r
\r
            <hr class="border-t border-white/20 my-5 mx-3" />\r
\r
            <!-- DOCS Label -->\r
            <div class="pt-2 pb-2 px-3">\r
                <span class="text-[12px] font-bold uppercase tracking-wider text-white/60">DOCS</span>\r
            </div>\r
\r
            <!-- Docs Links -->\r
            <div>\r
                <a href="#"\r
                    class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors mb-1 group">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                        <img src="assets/basic.png" alt="Basic"\r
                            class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                    </div>\r
                    <div class="text-[14px] font-light flex-1">Basic</div>\r
                </a>\r
                <a href="#"\r
                    class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors mb-1 group">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                        <img src="assets/components.png" alt="Components"\r
                            class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                    </div>\r
                    <div class="text-[14px] font-light flex-1">Components</div>\r
                </a>\r
                <a href="#"\r
                    class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors mb-8 group">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                        <img src="assets/changelog.png" alt="Changelog"\r
                            class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                    </div>\r
                    <div class="text-[14px] font-light flex-1">Changelog</div>\r
                </a>\r
            </div>\r
\r
        </nav>\r
    </aside>\r
    <main class="ml-[260px] flex-1 bg-gray-50 min-h-screen p-4 transition-all duration-300">\r
        <!-- Navbar -->\r
        <nav class="relative flex items-center justify-between px-0 py-2 mx-6 transition-all shadow-none duration-250 ease-in rounded-2xl lg:flex-nowrap lg:justify-start"\r
            id="navbarBlur" navbar-scroll="true">\r
            <!-- Left side: Breadcrumb and Title -->\r
            <div class="mb-0">\r
                <nav aria-label="breadcrumb">\r
                    <ol\r
                        class="flex flex-wrap items-center pt-1 px-0 pb-0 mb-0 bg-transparent rounded-lg sm:pt-0 sm:pb-0">\r
                        <li class="flex items-center text-sm">\r
                            <a class="opacity-50 text-slate-700 hover:text-slate-900 transition-colors" href="/">\r
                                <span\r
                                    class="material-symbols-outlined text-[16px] leading-none align-middle">home</span>\r
                            </a>\r
                        </li>\r
                        <li class="flex items-center px-2 text-[14px] text-slate-700 opacity-50">/</li>\r
                        <li class="flex items-center text-[14px] text-slate-700 opacity-50">Dashboards</li>\r
                        <li class="flex items-center px-2 text-[14px] text-slate-700 opacity-50">/</li>\r
                        <li class="flex items-center text-[14px] text-slate-900 font-semibold" aria-current="page">\r
                            Analytics\r
                        </li>\r
                    </ol>\r
                </nav>\r
                <h6 class="mb-0 font-bold capitalize text-slate-900 text-base mt-2">Analytics</h6>\r
            </div>\r
\r
            <!-- Right side: Search and Actions -->\r
            <div class="flex items-center justify-end flex-grow sm:mt-0 sm:mr-6 md:mr-0 lg:flex lg:basis-auto">\r
                <div class="flex items-center md:ml-auto md:pr-4">\r
                    <div class="relative flex flex-wrap items-stretch w-full transition-all rounded-lg ease-in-out">\r
                        <span\r
                            class="absolute inset-y-0 left-0 flex items-center pl-3 text-sm text-slate-500 pointer-events-none">\r
                            <span class="material-symbols-outlined text-[20px]">search</span>\r
                        </span>\r
                        <input type="text"\r
                            class="pl-10 text-sm focus:shadow-md focus:outline-none ease bg-white text-slate-700 border border-solid border-gray-300 rounded-lg placeholder:text-gray-400 block w-full appearance-none py-2 transition-all bg-clip-padding"\r
                            placeholder="Type here..." />\r
                    </div>\r
                </div>\r
\r
                <!-- Action Icons -->\r
                <ul class="flex flex-row justify-end pl-0 mb-0 list-none md-max:w-full space-x-4 items-center gap-1">\r
                    <li class="flex items-center hidden xl:block">\r
                        <a href="#"\r
                            class="block px-0 py-2 text-sm font-semibold text-slate-700 transition-all ease-nav-brand">\r
                            <span\r
                                class="material-symbols-outlined text-[20px] align-middle hover:text-pink-500 transition-colors">account_circle</span>\r
                            <!-- <span\r
                                class="hidden sm:inline-block align-middle ml-1 hover:text-pink-500 transition-colors">Sign\r
                                In</span> -->\r
                        </a>\r
                    </li>\r
                    <li class="flex items-center xl:hidden block">\r
                        <a href="javascript:;" class="block p-2 text-sm text-slate-700 transition-all ease-nav-brand"\r
                            id="iconNavbarSidenav">\r
                            <span\r
                                class="material-symbols-outlined text-[22px] hover:text-pink-500 transition-colors">menu</span>\r
                        </a>\r
                    </li>\r
                    <li class="flex items-center">\r
                        <a href="#" class="block p-2 text-sm text-slate-700 transition-all ease-nav-brand">\r
                            <span\r
                                class="material-symbols-outlined text-[20px] hover:text-pink-500 transition-colors">settings</span>\r
                        </a>\r
                    </li>\r
                    <!-- Notifications -->\r
                    <li class="relative flex items-center pr-2">\r
                        <a href="#"\r
                            class="block p-2 text-sm text-slate-700 transition-all ease-nav-brand relative dropdown-trigger"\r
                            aria-expanded="false">\r
                            <span\r
                                class="material-symbols-outlined text-[20px] hover:text-pink-500 transition-colors">notifications</span>\r
                            <span\r
                                class="absolute top-1 right-1 inline-block w-2.5 h-2.5 bg-red-500 border border-white rounded-full"></span>\r
                        </a>\r
                    </li>\r
                </ul>\r
            </div>\r
        </nav>\r
        <div class="px-6 py-4 mt-6">\r
            <div class="flex w-full bg-white rounded-2xl shadow-sm border border-gray-100">\r
                <div class="p-4 px-2 sm:px-6 overflow-x-auto flex-1">\r
                    <div class="p-4 border-b border-gray-100 sm:px-6">\r
                        <h6 class="text-[16px] font-bold text-slate-700 mt-1 capitalize">Sales by Country</h6>\r
                    </div>\r
                    <table class="w-full text-left border-collapse whitespace-nowrap">\r
                        <tbody>\r
                            <!-- US -->\r
                            <tr class="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">\r
                                <td class="py-3 pr-3 w-12 text-center align-middle">\r
                                    <img src="assets/USA.png" alt="United States" class="w-[20px] mx-auto">\r
                                </td>\r
                                <td class="py-3 px-4 align-middle">\r
                                    <div class="flex flex-col">\r
                                        <span\r
                                            class="text-[12px] font-semibold text-slate-400 capitalize mb-0.5">Country:</span>\r
                                        <span class="text-[14px] font-semibold text-slate-700">United States</span>\r
                                    </div>\r
                                </td>\r
                                <td class="py-3 px-4 text-center align-middle">\r
                                    <div class="flex flex-col">\r
                                        <span\r
                                            class="text-[12px] font-semibold text-slate-400 capitalize mb-0.5">Sales:</span>\r
                                        <span class="text-[14px] font-semibold text-slate-700">2500</span>\r
                                    </div>\r
                                </td>\r
                                <td class="py-3 px-4 text-center align-middle">\r
                                    <div class="flex flex-col">\r
                                        <span\r
                                            class="text-[12px] font-semibold text-slate-400 capitalize mb-0.5">Value:</span>\r
                                        <span class="text-[14px] font-semibold text-slate-700">$230,900</span>\r
                                    </div>\r
                                </td>\r
                                <td class="py-3 pl-4 text-center align-middle">\r
                                    <div class="flex flex-col">\r
                                        <span\r
                                            class="text-[12px] font-semibold text-slate-400 capitalize mb-0.5">Bounce:</span>\r
                                        <span class="text-[14px] font-semibold text-slate-700">29.9%</span>\r
                                    </div>\r
                                </td>\r
                            </tr>\r
                            <!-- Germany -->\r
                            <tr class="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">\r
                                <td class="py-3 pr-3 w-12 text-center align-middle">\r
                                    <img src="assets/germany.png" alt="Germany" class="w-[20px] mx-auto">\r
                                </td>\r
                                <td class="py-3 px-4 align-middle">\r
                                    <div class="flex flex-col">\r
                                        <span\r
                                            class="text-[12px] font-semibold text-slate-400 capitalize mb-0.5">Country:</span>\r
                                        <span class="text-[14px] font-semibold text-slate-700">Germany</span>\r
                                    </div>\r
                                </td>\r
                                <td class="py-3 px-4 text-center align-middle">\r
                                    <div class="flex flex-col">\r
                                        <span\r
                                            class="text-[12px] font-semibold text-slate-400 capitalize mb-0.5">Sales:</span>\r
                                        <span class="text-[14px] font-semibold text-slate-700">3.900</span>\r
                                    </div>\r
                                </td>\r
                                <td class="py-3 px-4 text-center align-middle">\r
                                    <div class="flex flex-col">\r
                                        <span\r
                                            class="text-[12px] font-semibold text-slate-400 capitalize mb-0.5">Value:</span>\r
                                        <span class="text-[14px] font-semibold text-slate-700">$440,000</span>\r
                                    </div>\r
                                </td>\r
                                <td class="py-3 pl-4 text-center align-middle">\r
                                    <div class="flex flex-col">\r
                                        <span\r
                                            class="text-[12px] font-semibold text-slate-400 capitalize mb-0.5">Bounce:</span>\r
                                        <span class="text-[14px] font-semibold text-slate-700">40.22%</span>\r
                                    </div>\r
                                </td>\r
                            </tr>\r
                            <!-- Great Britain -->\r
                            <tr class="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">\r
                                <td class="py-3 pr-3 w-12 text-center align-middle">\r
                                    <img src="assets/great britain.png" alt="Great Britain"\r
                                        class="w-[20px] mx-auto">\r
                                </td>\r
                                <td class="py-3 px-4 align-middle">\r
                                    <div class="flex flex-col">\r
                                        <span\r
                                            class="text-[12px] font-semibold text-slate-400 capitalize mb-0.5">Country:</span>\r
                                        <span class="text-[14px] font-semibold text-slate-700">Great Britain</span>\r
                                    </div>\r
                                </td>\r
                                <td class="py-3 px-4 text-center align-middle">\r
                                    <div class="flex flex-col">\r
                                        <span\r
                                            class="text-[12px] font-semibold text-slate-400 capitalize mb-0.5">Sales:</span>\r
                                        <span class="text-[14px] font-semibold text-slate-700">1.400</span>\r
                                    </div>\r
                                </td>\r
                                <td class="py-3 px-4 text-center align-middle">\r
                                    <div class="flex flex-col">\r
                                        <span\r
                                            class="text-[12px] font-semibold text-slate-400 capitalize mb-0.5">Value:</span>\r
                                        <span class="text-[14px] font-semibold text-slate-700">$190,700</span>\r
                                    </div>\r
                                </td>\r
                                <td class="py-3 pl-4 text-center align-middle">\r
                                    <div class="flex flex-col">\r
                                        <span\r
                                            class="text-[12px] font-semibold text-slate-400 capitalize mb-0.5">Bounce:</span>\r
                                        <span class="text-[14px] font-semibold text-slate-700">23.44%</span>\r
                                    </div>\r
                                </td>\r
                            </tr>\r
                            <!-- Brasil -->\r
                            <tr class="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">\r
                                <td class="py-3 pr-3 w-12 text-center align-middle">\r
                                    <img src="assets/brasil.png" alt="Brasil" class="w-[20px] mx-auto">\r
                                </td>\r
                                <td class="py-3 px-4 align-middle">\r
                                    <div class="flex flex-col">\r
                                        <span\r
                                            class="text-[12px] font-semibold text-slate-400 capitalize mb-0.5">Country:</span>\r
                                        <span class="text-[14px] font-semibold text-slate-700">Brasil</span>\r
                                    </div>\r
                                </td>\r
                                <td class="py-3 px-4 text-center align-middle">\r
                                    <div class="flex flex-col">\r
                                        <span\r
                                            class="text-[12px] font-semibold text-slate-400 capitalize mb-0.5">Sales:</span>\r
                                        <span class="text-[14px] font-semibold text-slate-700">562</span>\r
                                    </div>\r
                                </td>\r
                                <td class="py-3 px-4 text-center align-middle">\r
                                    <div class="flex flex-col">\r
                                        <span\r
                                            class="text-[12px] font-semibold text-slate-400 capitalize mb-0.5">Value:</span>\r
                                        <span class="text-[14px] font-semibold text-slate-700">$143,960</span>\r
                                    </div>\r
                                </td>\r
                                <td class="py-3 pl-4 text-center align-middle">\r
                                    <div class="flex flex-col">\r
                                        <span\r
                                            class="text-[12px] font-semibold text-slate-400 capitalize mb-0.5">Bounce:</span>\r
                                        <span class="text-[14px] font-semibold text-slate-700">32.14%</span>\r
                                    </div>\r
                                </td>\r
                            </tr>\r
                        </tbody>\r
                    </table>\r
                </div>\r
                <div class="p-4 pt-20 flex-1 flex items-center justify-center border-l border-gray-100">\r
                    <img src="assets/graph.png" alt="map" class="max-w-full object-contain">\r
                </div>\r
            </div>\r
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 mb-6">\r
                <!-- Card 1 -->\r
                <div\r
                    class="relative flex flex-col min-w-0 break-words bg-white shadow-sm rounded-2xl bg-clip-border border border-gray-100">\r
                    <div\r
                        class="relative mx-4 -mt-6 h-44 overflow-hidden rounded-xl shadow-lg shadow-pink-500/40 bg-gradient-to-tr from-[#E91E63] to-[#F06292] flex items-center justify-center transform transition-transform ">\r
                        <img src="assets/website views.png" alt="img1" class="w-full h-full object-contain p-4">\r
                    </div>\r
                    <div class="p-4 pt-6 flex flex-col px-4">\r
                        <span class="font-bold text-slate-700 text-lg">Website Views</span>\r
                        <span class="text-slate-400 text-sm mt-1">Last Campaign Performance</span>\r
                    </div>\r
                    <hr class="h-px mx-4 bg-transparent border-t border-gray-100 opacity-25">\r
                    <div\r
                        class="p-4 px-4 text-sm text-slate-500 flex items-center gap-1.5 pt-0 mt-3 border-t border-slate-100">\r
                        <span class="material-symbols-outlined text-[16px] text-slate-400 mt-0.5">schedule</span>\r
                        <span class="font-light">campaign sent 2 days ago</span>\r
                    </div>\r
                </div>\r
\r
\r
                <div\r
                    class="relative flex flex-col min-w-0 break-words bg-white shadow-sm rounded-2xl bg-clip-border border border-gray-100 mt-10 md:mt-0">\r
                    <div\r
                        class="relative mx-4 -mt-6 h-44 overflow-hidden rounded-xl shadow-lg shadow-green-500/40 bg-gradient-to-tr from-[#66BB6A] to-[#43A047] flex items-center justify-center transform transition-transform ">\r
                        <img src="assets/daily sales.png" alt="img2" class="w-full h-full object-contain p-4">\r
                    </div>\r
                    <div class="p-4 pt-6 flex flex-col px-4">\r
                        <span class="font-bold text-slate-700 text-lg">Daily Sales</span>\r
                        <span class="text-slate-500 text-sm mt-1"><span class="font-bold text-slate-700">(+15%)</span>\r
                            increase in today sales</span>\r
                    </div>\r
                    <hr class="h-px mx-4 bg-transparent border-t border-gray-100 opacity-25">\r
                    <div\r
                        class="p-4 px-4 text-sm text-slate-500 flex items-center gap-1.5 pt-0 mt-3 border-t border-slate-100">\r
                        <span class="material-symbols-outlined text-[16px] text-slate-400 mt-0.5">schedule</span>\r
                        <span class="font-light">updated 4 min ago</span>\r
                    </div>\r
                </div>\r
\r
\r
                <div\r
                    class="relative flex flex-col min-w-0 break-words bg-white shadow-sm rounded-2xl bg-clip-border border border-gray-100 mt-10 md:mt-0">\r
                    <div\r
                        class="relative mx-4 -mt-6 h-44 overflow-hidden rounded-xl shadow-lg shadow-slate-800/40 bg-gradient-to-tr from-[#42424a] to-[#191919] flex items-center justify-center transform transition-transform">\r
                        <img src="assets/completed sales.png" alt="img3" class="w-full h-full object-contain p-4">\r
                    </div>\r
                    <div class="p-4 pt-6 flex flex-col px-4">\r
                        <span class="font-bold text-slate-700 text-lg">Completed Tasks</span>\r
                        <span class="text-slate-400 text-sm mt-1">Last Campaign Performance</span>\r
                    </div>\r
                    <hr class="h-px mx-4 bg-transparent border-t border-gray-100 opacity-25">\r
                    <div\r
                        class="p-4 px-4 text-sm text-slate-500 flex items-center gap-1.5 pt-0 mt-3 border-t border-slate-100">\r
                        <span class="material-symbols-outlined text-[16px] text-slate-400 mt-0.5">schedule</span>\r
                        <span class="font-light">just updated</span>\r
                    </div>\r
                </div>\r
\r
            </div>\r
            <div class="grid grid-cols-4 gap-4 mt-10 mb-6">\r
                <!-- card 1 -->\r
                <div class="flex flex-col border border-gray-100 bg-white shadow-sm rounded-2xl">\r
                    <div class="relative flex items-start justify-between p-4">\r
                        <div\r
                            class="w-16 h-16 relative mx-4 -mt-10 overflow-hidden rounded-xl shadow-lg shadow-gray-200 bg-gradient-to-tr from-[#42424a] to-[#191919] flex items-center justify-center transform transition-transform">\r
                            <img src="assets/bookings.png" alt="booking" class="w-full h-full object-contain p-5">\r
                        </div>\r
                        <div class="flex flex-col">\r
                            <span class="text-slate-400 text-sm mt-1 text-right">Bookings</span>\r
                            <span class="text-slate-700 text-xl font-bold text-right">281</span>\r
                        </div>\r
                    </div>\r
                    <hr class="h-px mx-4 bg-transparent border-t border-gray-100">\r
                    <div class="flex items-center gap-1.5 p-4">\r
                        <span class="text-green-500 text-sm font-semibold">+55%</span><span\r
                            class="text-slate-400 text-sm mt-1">than last week</span>\r
                    </div>\r
                </div>\r
                <!-- card 2 -->\r
                <div class="flex flex-col border border-gray-100 bg-white shadow-sm rounded-2xl">\r
                    <div class="relative flex items-start justify-between p-4">\r
                        <div\r
                            class="w-16 h-16 relative mx-4 -mt-10 overflow-hidden rounded-xl shadow-lg shadow-gray-200 bg-gradient-to-tr from-[#E91E63] to-[#F06292] flex items-center justify-center transform transition-transform">\r
                            <img src="assets/today-users.png" alt="users" class="w-full h-full object-contain p-5">\r
                        </div>\r
                        <div class="flex flex-col">\r
                            <span class="text-slate-400 text-sm mt-1 text-right">Today's Users</span>\r
                            <span class="text-slate-700 text-xl font-bold text-right">2,300</span>\r
                        </div>\r
                    </div>\r
                    <hr class="h-px mx-4 bg-transparent border-t border-gray-100">\r
                    <div class="flex items-center gap-1.5 p-4">\r
                        <span class="text-green-500 text-sm font-semibold">+3%</span><span\r
                            class="text-slate-400 text-sm mt-1">than last week</span>\r
                    </div>\r
                </div>\r
                <!-- card 3 -->\r
                <div class="flex flex-col border border-gray-100 bg-white shadow-sm rounded-2xl">\r
                    <div class="relative flex items-start justify-between p-4">\r
                        <div\r
                            class="w-16 h-16 relative mx-4 -mt-10 overflow-hidden rounded-xl shadow-lg shadow-gray-200  bg-gradient-to-tr from-[#66BB6A] to-[#43A047] flex items-center justify-center transform transition-transform">\r
                            <img src="assets/revenue.png" alt="revenue" class="w-full h-full object-cover p-5">\r
                        </div>\r
                        <div class="flex flex-col">\r
                            <span class="text-slate-400 text-sm mt-1 text-right">Revenue</span>\r
                            <span class="text-slate-700 text-xl font-bold text-right">34K</span>\r
                        </div>\r
                    </div>\r
                    <hr class="h-px mx-4 bg-transparent border-t border-gray-100">\r
                    <div class="flex items-center gap-1.5 p-4">\r
                        <span class="text-green-500 text-sm font-semibold">+1%</span><span\r
                            class="text-slate-400 text-sm mt-1">than yesterday</span>\r
                    </div>\r
                </div>\r
                <!-- card 4 -->\r
                <div class="flex flex-col border border-gray-100 bg-white shadow-sm rounded-2xl">\r
                    <div class="relative flex items-start justify-between p-4">\r
                        <div\r
                            class="w-16 h-16 relative mx-4 -mt-10 overflow-hidden rounded-xl shadow-lg shadow-gray-200 bg-gradient-to-tr from-[#49a3f1] to-[#1A73E8] flex items-center justify-center transform transition-transform">\r
                            <img src="assets/followers.png" alt="followers" class="w-full h-full object-cover p-5">\r
                        </div>\r
                        <div class="flex flex-col">\r
                            <span class="text-slate-400 text-sm mt-1 text-right">Followers</span>\r
                            <span class="text-slate-700 text-xl font-bold text-right">+91</span>\r
                        </div>\r
                    </div>\r
                    <hr class="h-px mx-4 bg-transparent border-t border-gray-100">\r
                    <div class="flex items-center gap-1.5 p-4">\r
                        <span class="text-green-500 text-sm font-semibold"></span><span\r
                            class="text-slate-400 text-sm mt-1">Just updated</span>\r
                    </div>\r
                </div>\r
            </div>\r
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16 mb-6">\r
                <!-- Card 1 -->\r
                <div class="relative flex flex-col border border-gray-100 bg-white shadow-sm rounded-2xl">\r
                    <div\r
                        class="relative mx-4 -mt-6 h-56 overflow-hidden rounded-xl shadow-lg shadow-gray-200 bg-gray-100 flex items-center justify-center transform transition-transform">\r
                        <img src="assets/apartment.png" alt="apartment" class="w-full h-full object-cover">\r
                    </div>\r
                    <div class="px-4 text-center">\r
                        <h5 class="text-xl font-bold text-slate-700 mt-6 mb-2">Cozy 5 Stars Apartment</h5>\r
                        <p class="text-slate-500 text-[12px] font-light mb-6">\r
                            The place is close to Barceloneta Beach and bus stop just 2 min by walk and near to\r
                            "Naviglio" where you can enjoy the main night life in Barcelona.\r
                        </p>\r
                    </div>\r
                    <hr class="h-px mx-4 bg-transparent border-t border-gray-100 mt-auto">\r
                    <div class="flex items-center justify-between p-4 px-6 pt-3 pb-4">\r
                        <div class="text-slate-500 text-[12px] font-semibold">$899/night</div>\r
                        <div class="flex items-center text-slate-400 text-[12px] font-light">\r
                            <span class="material-symbols-outlined text-[12px] mr-1">place</span>\r
                            Barcelona, Spain\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Card 2 -->\r
                <div class="relative flex flex-col border border-gray-100 bg-white shadow-sm rounded-2xl mt-12 md:mt-0">\r
                    <div\r
                        class="relative mx-4 -mt-6 h-56 overflow-hidden rounded-xl shadow-lg shadow-gray-200 bg-gray-100 flex items-center justify-center transform transition-transform">\r
                        <img src="assets/office card.png" alt="studio" class="w-full h-full object-cover">\r
                    </div>\r
                    <div class="px-4 text-center">\r
                        <h5 class="text-xl font-bold text-slate-700 mt-6 mb-2">Office Studio</h5>\r
                        <p class="text-slate-500 text-[12px] font-light mb-6">\r
                            The place is close to Metro Station and bus stop just 2 min by walk and near to "Naviglio"\r
                            where you can enjoy the night life in London, UK.\r
                        </p>\r
                    </div>\r
                    <hr class="h-px mx-4 bg-transparent border-t border-gray-100 mt-auto">\r
                    <div class="flex items-center justify-between p-4 px-6 pt-3 pb-4">\r
                        <div class="text-slate-500 text-[12px] font-semibold">$899/night</div>\r
                        <div class="flex items-center text-slate-400 text-[12px] font-light">\r
                            <span class="material-symbols-outlined text-[12px] mr-1">place</span>\r
                            London, UK\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Card 3 -->\r
                <div class="relative flex flex-col border border-gray-100 bg-white shadow-sm rounded-2xl mt-12 lg:mt-0">\r
                    <div\r
                        class="relative mx-4 -mt-6 h-56 overflow-hidden rounded-xl shadow-lg shadow-gray-200 bg-gray-100 flex items-center justify-center transform transition-transform">\r
                        <img src="assets/beautiful castle.png" alt="castle" class="w-full h-full object-cover">\r
                    </div>\r
                    <div class="px-4 text-center">\r
                        <h5 class="text-xl font-bold text-slate-700 mt-6 mb-2">Beautiful Castle</h5>\r
                        <p class="text-slate-500 text-[12px] font-light mb-6">\r
                            The place is close to Metro Station and bus stop just 2 min by walk and near to "Naviglio"\r
                            where you can enjoy the main night life in Milan, Italy.\r
                        </p>\r
                    </div>\r
                    <hr class="h-px mx-4 bg-transparent border-t border-gray-100 mt-auto">\r
                    <div class="flex items-center justify-between p-4 px-6 pt-3 pb-4">\r
                        <div class="text-slate-500 text-[12px] font-semibold">$899/night</div>\r
                        <div class="flex items-center text-slate-400 text-[12px] font-light">\r
                            <span class="material-symbols-outlined text-[12px] mr-1">place</span>\r
                            Milan, Italy\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Dashboard Footer -->\r
        <footer class="py-6 pt-10 mt-auto w-full px-6">\r
            <div class="flex flex-col md:flex-row items-center justify-between px-2 text-sm text-slate-400">\r
                <div class="mb-4 md:mb-0">\r
                    © 2026, made with <span\r
                        class="material-symbols-outlined text-[12px] mx-0.5 relative top-[2px]">favorite</span> by\r
                    <a href="#" class="font-semibold text-slate-700 hover:text-[#E91E63] transition-colors">Creative\r
                        Tim</a>\r
                    for a better web.\r
                </div>\r
                <ul class="flex flex-wrap items-center gap-6 font-medium">\r
                    <li><a href="#" class="hover:text-slate-700 transition-colors">Creative Tim</a></li>\r
                    <li><a href="#" class="hover:text-slate-700 transition-colors">About Us</a></li>\r
                    <li><a href="#" class="hover:text-slate-700 transition-colors">Blog</a></li>\r
                    <li><a href="#" class="hover:text-slate-700 transition-colors">License</a></li>\r
                </ul>\r
            </div>\r
        </footer>\r
\r
    </main>\r
\r
</div>`;async function n(e){try{document.querySelector(e).innerHTML=t}catch(e){console.error(`Error loading analytics:`,e)}}var r=`<div class="flex gap-4">\r
    <aside\r
        class="fixed inset-y-0 left-0 w-[260px] bg-gradient-to-tr from-[#42424a] to-[#191919] text-white flex flex-col font-sans overflow-y-auto rounded-lg no-scrollbar shadow-2xl z-50">\r
        <!-- Logo Section -->\r
        <div class="px-6 py-6 flex items-center space-x-3">\r
            <img src="assets/Vector.png" alt="Material Design" class="w-8 h-8 object-contain">\r
            <div class="font-medium text-[12px] tracking-wide text-white">Material Dashboard 2 Pro</div>\r
        </div>\r
\r
        <hr class="border-t border-white/20 mx-4" />\r
\r
\r
        <div class="py-4">\r
            <div class="flex items-center space-x-4 px-6 py-2 hover:bg-white/5 transition-colors cursor-pointer">\r
                <img src="assets/Profile Picture.png" alt="Brooklyn Alice"\r
                    class="w-9 h-9 rounded-full object-cover shadow-sm border border-white/10">\r
                <div class="text-[14px] font-light text-white/80 flex-1">Brooklyn Alice</div>\r
            </div>\r
        </div>\r
\r
        <hr class="border-t border-white/20 mx-4 mb-4" />\r
\r
        <nav class="flex-1 px-4 space-y-1 mb-8">\r
\r
            <!-- Dashboards Menu Item -->\r
            <div>\r
                <div onclick="document.getElementById('dashboards-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                    class="flex items-center px-3 py-2.5 rounded-lg bg-white/10 shadow-sm cursor-pointer mb-2 hover:bg-white/20 transition-all">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg shadow-md">\r
                        <img src="assets/dashboard.png" alt="Dashboards" class="w-[18px] h-[18px] object-contain">\r
                    </div>\r
                    <div class="text-[14px] font-medium text-white flex-1">Dashboards</div>\r
                    <span\r
                        class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_less</span>\r
                </div>\r
\r
                <ul id="dashboards-submenu"\r
                    class="mt-1 mb-3 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden">\r
                    <li>\r
                        <a href="../index.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                            <div class="text-[14px] font-light">Analytics</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="discover.html"\r
                            class="flex items-center px-4 py-2.5 rounded-lg bg-[#E91E63] shadow-md group mb-1 gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-white text-left">D</span>\r
                            <div class="text-[14px] font-normal text-white">Discover</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="sales.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                            <div class="text-[14px] font-light">Sales</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="automotive.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                            <div class="text-[14px] font-light">Automotive</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="smart-home.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                            <div class="text-[14px] font-light">Smart Home</div>\r
                        </a>\r
                    </li>\r
                </ul>\r
            </div>\r
            <div class="pt-5 pb-2 px-3">\r
                <span class="text-[12px] font-bold uppercase tracking-wider text-white/60">PAGES</span>\r
            </div>\r
            <div>\r
                <!-- Pages Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('pages-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/pages.png" alt="Pages"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Pages</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="pages-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light">Profile Overview</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                                <div class="text-[14px] font-light">All Projects</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">M</span>\r
                                <div class="text-[14px] font-light">Messages</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('users-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">U</span>\r
                                <div class="text-[14px] font-light flex-1">Users</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="users-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Users nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('account-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                                <div class="text-[14px] font-light flex-1">Account</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="account-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Account nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('projects-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light flex-1">Projects</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="projects-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Projects nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('vr-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light flex-1">Virtual Reality</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="vr-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Virtual Reality nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light">Pricing Page</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">R</span>\r
                                <div class="text-[14px] font-light">RTL</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">W</span>\r
                                <div class="text-[14px] font-light">Widgets</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">C</span>\r
                                <div class="text-[14px] font-light">Charts</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                                <div class="text-[14px] font-light">Sweet Alerts</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">N</span>\r
                                <div class="text-[14px] font-light">Notifications</div>\r
                            </a>\r
                        </li>\r
\r
                        <!-- Dashboard sub-items will go here -->\r
                    </ul>\r
                </div>\r
                <!-- Applications Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('apps-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/apps.png" alt="Applications"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Applications</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="apps-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">C</span>\r
                                <div class="text-[14px] font-light">CRM</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">K</span>\r
                                <div class="text-[14px] font-light">Kanban</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">D</span>\r
                                <div class="text-[14px] font-light">DataTables</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">C</span>\r
                                <div class="text-[14px] font-light">Calender</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                                <div class="text-[14px] font-light">Stats</div>\r
                            </a>\r
                        </li>\r
                    </ul>\r
                </div>\r
                <!-- Ecommerce Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('ecommerce-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/basket.png" alt="Ecommerce"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Ecommerce</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="ecommerce-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <li>\r
                            <div onclick="document.getElementById('products-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light flex-1">Products</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="products-submenu"\r
                                class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">N</span>\r
                                        <div class="text-[14px] font-light">New Product</div>\r
                                    </a>\r
                                </li>\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">E</span>\r
                                        <div class="text-[14px] font-light">Edit Product</div>\r
                                    </a>\r
                                </li>\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                        <div class="text-[14px] font-light">Product Page</div>\r
                                    </a>\r
                                </li>\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                        <div class="text-[14px] font-light">Product List</div>\r
                                    </a>\r
                                </li>\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('orders-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">O</span>\r
                                <div class="text-[14px] font-light flex-1">Orders</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="orders-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">R</span>\r
                                <div class="text-[14px] font-light">Referral</div>\r
                            </a>\r
                        </li>\r
                    </ul>\r
                </div>\r
                <!-- Authentication Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('auth-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/authentication.png" alt="Authentication"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Authentication</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="auth-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <!-- Authentication sub-items will go here -->\r
                    </ul>\r
                </div>\r
            </div>\r
\r
            <hr class="border-t border-white/20 my-5 mx-3" />\r
\r
            <!-- DOCS Label -->\r
            <div class="pt-2 pb-2 px-3">\r
                <span class="text-[12px] font-bold uppercase tracking-wider text-white/60">DOCS</span>\r
            </div>\r
\r
            <!-- Docs Links -->\r
            <div>\r
                <a href="#"\r
                    class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors mb-1 group">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                        <img src="assets/basic.png" alt="Basic"\r
                            class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                    </div>\r
                    <div class="text-[14px] font-light flex-1">Basic</div>\r
                </a>\r
                <a href="#"\r
                    class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors mb-1 group">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                        <img src="assets/components.png" alt="Components"\r
                            class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                    </div>\r
                    <div class="text-[14px] font-light flex-1">Components</div>\r
                </a>\r
                <a href="#"\r
                    class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors mb-8 group">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                        <img src="assets/changelog.png" alt="Changelog"\r
                            class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                    </div>\r
                    <div class="text-[14px] font-light flex-1">Changelog</div>\r
                </a>\r
            </div>\r
\r
        </nav>\r
    </aside>\r
    <main>\r
        <header>\r
            <div>\r
                <div></div>\r
            </div>\r
        </header>\r
    </main>\r
\r
</div>`;async function i(e){try{document.querySelector(e).innerHTML=r}catch(e){console.error(`Error loading discover:`,e)}}var a=`<div class="flex gap-4">\r
    <aside\r
        class="fixed inset-y-0 left-0 w-[260px] bg-gradient-to-tr from-[#42424a] to-[#191919] text-white flex flex-col font-sans overflow-y-auto rounded-lg no-scrollbar shadow-2xl z-50">\r
        <!-- Logo Section -->\r
        <div class="px-6 py-6 flex items-center space-x-3">\r
            <img src="assets/Vector.png" alt="Material Design" class="w-8 h-8 object-contain">\r
            <div class="font-medium text-[12px] tracking-wide text-white">Material Dashboard 2 Pro</div>\r
        </div>\r
\r
        <hr class="border-t border-white/20 mx-4" />\r
\r
\r
        <div class="py-4">\r
            <div class="flex items-center space-x-4 px-6 py-2 hover:bg-white/5 transition-colors cursor-pointer">\r
                <img src="assets/Profile Picture.png" alt="Brooklyn Alice"\r
                    class="w-9 h-9 rounded-full object-cover shadow-sm border border-white/10">\r
                <div class="text-[14px] font-light text-white/80 flex-1">Brooklyn Alice</div>\r
            </div>\r
        </div>\r
\r
        <hr class="border-t border-white/20 mx-4 mb-4" />\r
\r
        <nav class="flex-1 px-4 space-y-1 mb-8">\r
\r
            <!-- Dashboards Menu Item -->\r
            <div>\r
                <div onclick="document.getElementById('dashboards-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                    class="flex items-center px-3 py-2.5 rounded-lg bg-white/10 shadow-sm cursor-pointer mb-2 hover:bg-white/20 transition-all">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg shadow-md">\r
                        <img src="assets/dashboard.png" alt="Dashboards" class="w-[18px] h-[18px] object-contain">\r
                    </div>\r
                    <div class="text-[14px] font-medium text-white flex-1">Dashboards</div>\r
                    <span\r
                        class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_less</span>\r
                </div>\r
\r
                <ul id="dashboards-submenu"\r
                    class="mt-1 mb-3 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden">\r
                    <li>\r
                        <a href="../index.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                            <div class="text-[14px] font-light">Analytics</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="discover.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">D</span>\r
                            <div class="text-[14px] font-light">Discover</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="sales.html"\r
                            class="flex items-center px-4 py-2.5 rounded-lg bg-[#E91E63] shadow-md group mb-1 gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-white text-left">S</span>\r
                            <div class="text-[14px] font-normal text-white">Sales</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="automotive.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                            <div class="text-[14px] font-light">Automotive</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="smart-home.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                            <div class="text-[14px] font-light">Smart Home</div>\r
                        </a>\r
                    </li>\r
                </ul>\r
            </div>\r
            <div class="pt-5 pb-2 px-3">\r
                <span class="text-[12px] font-bold uppercase tracking-wider text-white/60">PAGES</span>\r
            </div>\r
            <div>\r
                <!-- Pages Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('pages-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/pages.png" alt="Pages"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Pages</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="pages-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light">Profile Overview</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                                <div class="text-[14px] font-light">All Projects</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">M</span>\r
                                <div class="text-[14px] font-light">Messages</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('users-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">U</span>\r
                                <div class="text-[14px] font-light flex-1">Users</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="users-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Users nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('account-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                                <div class="text-[14px] font-light flex-1">Account</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="account-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Account nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('projects-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light flex-1">Projects</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="projects-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Projects nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('vr-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light flex-1">Virtual Reality</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="vr-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Virtual Reality nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light">Pricing Page</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">R</span>\r
                                <div class="text-[14px] font-light">RTL</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">W</span>\r
                                <div class="text-[14px] font-light">Widgets</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">C</span>\r
                                <div class="text-[14px] font-light">Charts</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                                <div class="text-[14px] font-light">Sweet Alerts</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">N</span>\r
                                <div class="text-[14px] font-light">Notifications</div>\r
                            </a>\r
                        </li>\r
\r
                        <!-- Dashboard sub-items will go here -->\r
                    </ul>\r
                </div>\r
                <!-- Applications Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('apps-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/apps.png" alt="Applications"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Applications</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="apps-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">C</span>\r
                                <div class="text-[14px] font-light">CRM</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">K</span>\r
                                <div class="text-[14px] font-light">Kanban</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">D</span>\r
                                <div class="text-[14px] font-light">DataTables</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">C</span>\r
                                <div class="text-[14px] font-light">Calender</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                                <div class="text-[14px] font-light">Stats</div>\r
                            </a>\r
                        </li>\r
                    </ul>\r
                </div>\r
                <!-- Ecommerce Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('ecommerce-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/basket.png" alt="Ecommerce"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Ecommerce</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="ecommerce-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <li>\r
                            <div onclick="document.getElementById('products-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light flex-1">Products</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="products-submenu"\r
                                class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">N</span>\r
                                        <div class="text-[14px] font-light">New Product</div>\r
                                    </a>\r
                                </li>\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">E</span>\r
                                        <div class="text-[14px] font-light">Edit Product</div>\r
                                    </a>\r
                                </li>\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                        <div class="text-[14px] font-light">Product Page</div>\r
                                    </a>\r
                                </li>\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                        <div class="text-[14px] font-light">Product List</div>\r
                                    </a>\r
                                </li>\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('orders-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">O</span>\r
                                <div class="text-[14px] font-light flex-1">Orders</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="orders-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">R</span>\r
                                <div class="text-[14px] font-light">Referral</div>\r
                            </a>\r
                        </li>\r
                    </ul>\r
                </div>\r
                <!-- Authentication Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('auth-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/authentication.png" alt="Authentication"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Authentication</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="auth-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <!-- Authentication sub-items will go here -->\r
                    </ul>\r
                </div>\r
            </div>\r
\r
            <hr class="border-t border-white/20 my-5 mx-3" />\r
\r
            <!-- DOCS Label -->\r
            <div class="pt-2 pb-2 px-3">\r
                <span class="text-[12px] font-bold uppercase tracking-wider text-white/60">DOCS</span>\r
            </div>\r
\r
            <!-- Docs Links -->\r
            <div>\r
                <a href="#"\r
                    class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors mb-1 group">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                        <img src="assets/basic.png" alt="Basic"\r
                            class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                    </div>\r
                    <div class="text-[14px] font-light flex-1">Basic</div>\r
                </a>\r
                <a href="#"\r
                    class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors mb-1 group">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                        <img src="assets/components.png" alt="Components"\r
                            class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                    </div>\r
                    <div class="text-[14px] font-light flex-1">Components</div>\r
                </a>\r
                <a href="#"\r
                    class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors mb-8 group">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                        <img src="assets/changelog.png" alt="Changelog"\r
                            class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                    </div>\r
                    <div class="text-[14px] font-light flex-1">Changelog</div>\r
                </a>\r
            </div>\r
\r
        </nav>\r
    </aside>\r
    <main>\r
        <header>\r
            <div>\r
                <div></div>\r
            </div>\r
        </header>\r
    </main>\r
\r
</div>`;async function o(e){try{document.querySelector(e).innerHTML=a}catch(e){console.error(`Error loading sales:`,e)}}var s=`<div class="flex gap-4">\r
    <aside\r
        class="fixed inset-y-0 left-0 w-[260px] bg-gradient-to-tr from-[#42424a] to-[#191919] text-white flex flex-col font-sans overflow-y-auto rounded-lg no-scrollbar shadow-2xl z-50">\r
        <!-- Logo Section -->\r
        <div class="px-6 py-6 flex items-center space-x-3">\r
            <img src="assets/Vector.png" alt="Material Design" class="w-8 h-8 object-contain">\r
            <div class="font-medium text-[12px] tracking-wide text-white">Material Dashboard 2 Pro</div>\r
        </div>\r
\r
        <hr class="border-t border-white/20 mx-4" />\r
\r
\r
        <div class="py-4">\r
            <div class="flex items-center space-x-4 px-6 py-2 hover:bg-white/5 transition-colors cursor-pointer">\r
                <img src="assets/Profile Picture.png" alt="Brooklyn Alice"\r
                    class="w-9 h-9 rounded-full object-cover shadow-sm border border-white/10">\r
                <div class="text-[14px] font-light text-white/80 flex-1">Brooklyn Alice</div>\r
            </div>\r
        </div>\r
\r
        <hr class="border-t border-white/20 mx-4 mb-4" />\r
\r
        <nav class="flex-1 px-4 space-y-1 mb-8">\r
\r
            <!-- Dashboards Menu Item -->\r
            <div>\r
                <div onclick="document.getElementById('dashboards-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                    class="flex items-center px-3 py-2.5 rounded-lg bg-white/10 shadow-sm cursor-pointer mb-2 hover:bg-white/20 transition-all">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg shadow-md">\r
                        <img src="assets/dashboard.png" alt="Dashboards" class="w-[18px] h-[18px] object-contain">\r
                    </div>\r
                    <div class="text-[14px] font-medium text-white flex-1">Dashboards</div>\r
                    <span\r
                        class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_less</span>\r
                </div>\r
\r
                <ul id="dashboards-submenu"\r
                    class="mt-1 mb-3 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden">\r
                    <li>\r
                        <a href="../index.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                            <div class="text-[14px] font-light">Analytics</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="discover.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">D</span>\r
                            <div class="text-[14px] font-light">Discover</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="sales.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                            <div class="text-[14px] font-light">Sales</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="automotive.html"\r
                            class="flex items-center px-4 py-2.5 rounded-lg bg-[#E91E63] shadow-md group mb-1 gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-white text-left">A</span>\r
                            <div class="text-[14px] font-normal text-white">Automotive</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="smart-home.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                            <div class="text-[14px] font-light">Smart Home</div>\r
                        </a>\r
                    </li>\r
                </ul>\r
            </div>\r
            <div class="pt-5 pb-2 px-3">\r
                <span class="text-[12px] font-bold uppercase tracking-wider text-white/60">PAGES</span>\r
            </div>\r
            <div>\r
                <!-- Pages Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('pages-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/pages.png" alt="Pages"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Pages</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="pages-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light">Profile Overview</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                                <div class="text-[14px] font-light">All Projects</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">M</span>\r
                                <div class="text-[14px] font-light">Messages</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('users-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">U</span>\r
                                <div class="text-[14px] font-light flex-1">Users</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="users-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Users nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('account-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                                <div class="text-[14px] font-light flex-1">Account</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="account-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Account nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('projects-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light flex-1">Projects</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="projects-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Projects nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('vr-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light flex-1">Virtual Reality</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="vr-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Virtual Reality nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light">Pricing Page</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">R</span>\r
                                <div class="text-[14px] font-light">RTL</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">W</span>\r
                                <div class="text-[14px] font-light">Widgets</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">C</span>\r
                                <div class="text-[14px] font-light">Charts</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                                <div class="text-[14px] font-light">Sweet Alerts</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">N</span>\r
                                <div class="text-[14px] font-light">Notifications</div>\r
                            </a>\r
                        </li>\r
\r
                        <!-- Dashboard sub-items will go here -->\r
                    </ul>\r
                </div>\r
                <!-- Applications Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('apps-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/apps.png" alt="Applications"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Applications</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="apps-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">C</span>\r
                                <div class="text-[14px] font-light">CRM</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">K</span>\r
                                <div class="text-[14px] font-light">Kanban</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">D</span>\r
                                <div class="text-[14px] font-light">DataTables</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">C</span>\r
                                <div class="text-[14px] font-light">Calender</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                                <div class="text-[14px] font-light">Stats</div>\r
                            </a>\r
                        </li>\r
                    </ul>\r
                </div>\r
                <!-- Ecommerce Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('ecommerce-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/basket.png" alt="Ecommerce"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Ecommerce</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="ecommerce-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <li>\r
                            <div onclick="document.getElementById('products-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light flex-1">Products</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="products-submenu"\r
                                class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">N</span>\r
                                        <div class="text-[14px] font-light">New Product</div>\r
                                    </a>\r
                                </li>\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">E</span>\r
                                        <div class="text-[14px] font-light">Edit Product</div>\r
                                    </a>\r
                                </li>\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                        <div class="text-[14px] font-light">Product Page</div>\r
                                    </a>\r
                                </li>\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                        <div class="text-[14px] font-light">Product List</div>\r
                                    </a>\r
                                </li>\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('orders-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">O</span>\r
                                <div class="text-[14px] font-light flex-1">Orders</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="orders-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">R</span>\r
                                <div class="text-[14px] font-light">Referral</div>\r
                            </a>\r
                        </li>\r
                    </ul>\r
                </div>\r
                <!-- Authentication Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('auth-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/authentication.png" alt="Authentication"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Authentication</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="auth-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <!-- Authentication sub-items will go here -->\r
                    </ul>\r
                </div>\r
            </div>\r
\r
            <hr class="border-t border-white/20 my-5 mx-3" />\r
\r
            <!-- DOCS Label -->\r
            <div class="pt-2 pb-2 px-3">\r
                <span class="text-[12px] font-bold uppercase tracking-wider text-white/60">DOCS</span>\r
            </div>\r
\r
            <!-- Docs Links -->\r
            <div>\r
                <a href="#"\r
                    class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors mb-1 group">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                        <img src="assets/basic.png" alt="Basic"\r
                            class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                    </div>\r
                    <div class="text-[14px] font-light flex-1">Basic</div>\r
                </a>\r
                <a href="#"\r
                    class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors mb-1 group">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                        <img src="assets/components.png" alt="Components"\r
                            class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                    </div>\r
                    <div class="text-[14px] font-light flex-1">Components</div>\r
                </a>\r
                <a href="#"\r
                    class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors mb-8 group">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                        <img src="assets/changelog.png" alt="Changelog"\r
                            class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                    </div>\r
                    <div class="text-[14px] font-light flex-1">Changelog</div>\r
                </a>\r
            </div>\r
\r
        </nav>\r
    </aside>\r
    <main>\r
        <header>\r
            <div>\r
                <div></div>\r
            </div>\r
        </header>\r
    </main>\r
\r
</div>`;async function c(e){try{document.querySelector(e).innerHTML=s}catch(e){console.error(`Error loading automotive:`,e)}}var l=`<div class="flex gap-4">\r
    <aside\r
        class="fixed inset-y-0 left-0 w-[260px] bg-gradient-to-tr from-[#42424a] to-[#191919] text-white flex flex-col font-sans overflow-y-auto rounded-lg no-scrollbar shadow-2xl z-50">\r
        <!-- Logo Section -->\r
        <div class="px-6 py-6 flex items-center space-x-3">\r
            <img src="assets/Vector.png" alt="Material Design" class="w-8 h-8 object-contain">\r
            <div class="font-medium text-[12px] tracking-wide text-white">Material Dashboard 2 Pro</div>\r
        </div>\r
\r
        <hr class="border-t border-white/20 mx-4" />\r
\r
\r
        <div class="py-4">\r
            <div class="flex items-center space-x-4 px-6 py-2 hover:bg-white/5 transition-colors cursor-pointer">\r
                <img src="assets/Profile Picture.png" alt="Brooklyn Alice"\r
                    class="w-9 h-9 rounded-full object-cover shadow-sm border border-white/10">\r
                <div class="text-[14px] font-light text-white/80 flex-1">Brooklyn Alice</div>\r
            </div>\r
        </div>\r
\r
        <hr class="border-t border-white/20 mx-4 mb-4" />\r
\r
        <nav class="flex-1 px-4 space-y-1 mb-8">\r
\r
            <!-- Dashboards Menu Item -->\r
            <div>\r
                <div onclick="document.getElementById('dashboards-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                    class="flex items-center px-3 py-2.5 rounded-lg bg-white/10 shadow-sm cursor-pointer mb-2 hover:bg-white/20 transition-all">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg shadow-md">\r
                        <img src="assets/dashboard.png" alt="Dashboards" class="w-[18px] h-[18px] object-contain">\r
                    </div>\r
                    <div class="text-[14px] font-medium text-white flex-1">Dashboards</div>\r
                    <span\r
                        class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_less</span>\r
                </div>\r
\r
                <ul id="dashboards-submenu"\r
                    class="mt-1 mb-3 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden">\r
                    <li>\r
                        <a href="../index.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                            <div class="text-[14px] font-light">Analytics</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="discover.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">D</span>\r
                            <div class="text-[14px] font-light">Discover</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="sales.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                            <div class="text-[14px] font-light">Sales</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="automotive.html"\r
                            class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                            <div class="text-[14px] font-light">Automotive</div>\r
                        </a>\r
                    </li>\r
                    <li>\r
                        <a href="smart-home.html"\r
                            class="flex items-center px-4 py-2.5 rounded-lg bg-[#E91E63] shadow-md group mb-1 gap-2">\r
                            <span class="w-6 flex-shrink-0 text-[13px] font-medium text-white text-left">S</span>\r
                            <div class="text-[14px] font-normal text-white">Smart Home</div>\r
                        </a>\r
                    </li>\r
                </ul>\r
            </div>\r
            <div class="pt-5 pb-2 px-3">\r
                <span class="text-[12px] font-bold uppercase tracking-wider text-white/60">PAGES</span>\r
            </div>\r
            <div>\r
                <!-- Pages Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('pages-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/pages.png" alt="Pages"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Pages</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="pages-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light">Profile Overview</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                                <div class="text-[14px] font-light">All Projects</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">M</span>\r
                                <div class="text-[14px] font-light">Messages</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('users-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">U</span>\r
                                <div class="text-[14px] font-light flex-1">Users</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="users-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Users nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('account-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">A</span>\r
                                <div class="text-[14px] font-light flex-1">Account</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="account-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Account nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('projects-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light flex-1">Projects</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="projects-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Projects nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('vr-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light flex-1">Virtual Reality</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="vr-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <!-- Virtual Reality nested sub-items will go here -->\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light">Pricing Page</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">R</span>\r
                                <div class="text-[14px] font-light">RTL</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">W</span>\r
                                <div class="text-[14px] font-light">Widgets</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">C</span>\r
                                <div class="text-[14px] font-light">Charts</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                                <div class="text-[14px] font-light">Sweet Alerts</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">N</span>\r
                                <div class="text-[14px] font-light">Notifications</div>\r
                            </a>\r
                        </li>\r
\r
                        <!-- Dashboard sub-items will go here -->\r
                    </ul>\r
                </div>\r
                <!-- Applications Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('apps-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/apps.png" alt="Applications"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Applications</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="apps-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">C</span>\r
                                <div class="text-[14px] font-light">CRM</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">K</span>\r
                                <div class="text-[14px] font-light">Kanban</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">D</span>\r
                                <div class="text-[14px] font-light">DataTables</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">C</span>\r
                                <div class="text-[14px] font-light">Calender</div>\r
                            </a>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">S</span>\r
                                <div class="text-[14px] font-light">Stats</div>\r
                            </a>\r
                        </li>\r
                    </ul>\r
                </div>\r
                <!-- Ecommerce Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('ecommerce-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/basket.png" alt="Ecommerce"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Ecommerce</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="ecommerce-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <li>\r
                            <div onclick="document.getElementById('products-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                <div class="text-[14px] font-light flex-1">Products</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="products-submenu"\r
                                class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">N</span>\r
                                        <div class="text-[14px] font-light">New Product</div>\r
                                    </a>\r
                                </li>\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">E</span>\r
                                        <div class="text-[14px] font-light">Edit Product</div>\r
                                    </a>\r
                                </li>\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                        <div class="text-[14px] font-light">Product Page</div>\r
                                    </a>\r
                                </li>\r
                                <li>\r
                                    <a href="#"\r
                                        class="flex items-center px-3 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                        <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">P</span>\r
                                        <div class="text-[14px] font-light">Product List</div>\r
                                    </a>\r
                                </li>\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <div onclick="document.getElementById('orders-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">O</span>\r
                                <div class="text-[14px] font-light flex-1">Orders</div>\r
                                <span\r
                                    class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                            </div>\r
                            <ul id="orders-submenu"\r
                                class="mt-1 space-y-1 pl-[24px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                            </ul>\r
                        </li>\r
                        <li>\r
                            <a href="#"\r
                                class="flex items-center px-4 py-2 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors gap-2">\r
                                <span class="w-6 flex-shrink-0 text-[13px] font-medium text-left">R</span>\r
                                <div class="text-[14px] font-light">Referral</div>\r
                            </a>\r
                        </li>\r
                    </ul>\r
                </div>\r
                <!-- Authentication Dropdown Menu Item -->\r
                <div class="mb-1">\r
                    <div onclick="document.getElementById('auth-submenu').classList.toggle('submenu-collapsed'); this.querySelector('.arrow').classList.toggle('rotate-180')"\r
                        class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors group">\r
                        <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                            <img src="assets/authentication.png" alt="Authentication"\r
                                class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                        </div>\r
                        <div class="text-[14px] font-light flex-1">Authentication</div>\r
                        <span\r
                            class="material-symbols-outlined text-[18px] arrow transition-transform duration-300">expand_more</span>\r
                    </div>\r
\r
                    <ul id="auth-submenu"\r
                        class="mt-1 space-y-1 pl-[6px] transition-all duration-300 ease-in-out max-h-[500px] opacity-100 overflow-hidden submenu-collapsed">\r
                        <!-- Authentication sub-items will go here -->\r
                    </ul>\r
                </div>\r
            </div>\r
\r
            <hr class="border-t border-white/20 my-5 mx-3" />\r
\r
            <!-- DOCS Label -->\r
            <div class="pt-2 pb-2 px-3">\r
                <span class="text-[12px] font-bold uppercase tracking-wider text-white/60">DOCS</span>\r
            </div>\r
\r
            <!-- Docs Links -->\r
            <div>\r
                <a href="#"\r
                    class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors mb-1 group">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                        <img src="assets/basic.png" alt="Basic"\r
                            class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                    </div>\r
                    <div class="text-[14px] font-light flex-1">Basic</div>\r
                </a>\r
                <a href="#"\r
                    class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors mb-1 group">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                        <img src="assets/components.png" alt="Components"\r
                            class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                    </div>\r
                    <div class="text-[14px] font-light flex-1">Components</div>\r
                </a>\r
                <a href="#"\r
                    class="flex items-center px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-white/70 hover:text-white transition-colors mb-8 group">\r
                    <div class="w-8 h-8 flex items-center justify-center mr-3 rounded-lg">\r
                        <img src="assets/changelog.png" alt="Changelog"\r
                            class="w-[18px] h-[18px] object-contain opacity-70 group-hover:opacity-100 transition-opacity">\r
                    </div>\r
                    <div class="text-[14px] font-light flex-1">Changelog</div>\r
                </a>\r
            </div>\r
\r
        </nav>\r
    </aside>\r
    <main>\r
        <header>\r
            <div>\r
                <div></div>\r
            </div>\r
        </header>\r
    </main>\r
\r
</div>`;async function u(e){try{document.querySelector(e).innerHTML=l}catch(e){console.error(`Error loading smart home:`,e)}}document.addEventListener(`DOMContentLoaded`,()=>{e(`header`),document.querySelector(`app-analytics`)&&n(`app-analytics`),document.querySelector(`app-discover`)&&i(`app-discover`),document.querySelector(`app-sales`)&&o(`app-sales`),document.querySelector(`app-automotive`)&&c(`app-automotive`),document.querySelector(`app-smart-home`)&&u(`app-smart-home`)});