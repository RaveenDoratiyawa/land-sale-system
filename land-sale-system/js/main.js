// Global UI Controller for Multi-Page Land Sale System
(function() {
  // Global Price Formatter
  window.formatPrice = function(price) {
    return 'LKR ' + (price / 1000000).toFixed(1) + 'M';
  };

  // Global Property Card HTML Renderer
  window.renderPropertyCardHtml = function(property) {
    const priceInMillions = (property.price / 1000000).toFixed(1);
    const formattedPrice = 'LKR ' + priceInMillions + 'M';
    
    let statusClass = "";
    switch(property.status) {
      case "Available":
        statusClass = "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
        break;
      case "Pending Offer":
        statusClass = "bg-blue-500/10 text-blue-400 border border-blue-500/20";
        break;
      case "Under Contract":
      case "Deposit Pending":
      case "Deposit Paid":
      case "Deed Transferred":
        statusClass = "bg-amber-500/10 text-amber-400 border border-amber-500/20";
        break;
      case "Sold":
        statusClass = "bg-rose-500/10 text-rose-400 border border-rose-500/20";
        break;
      case "Pending Verification":
        statusClass = "bg-slate-500/10 text-slate-400 border border-slate-500/20";
        break;
      default:
        statusClass = "bg-white/10 text-white/60 border border-white/15";
    }

    return `
      <div class="glass-card rounded-2xl overflow-hidden hover:-translate-y-2 hover:border-emerald-500/30 transition-all duration-300 group flex flex-col h-full shadow-lg">
        <!-- Image & Status -->
        <div class="relative aspect-video overflow-hidden bg-slate-950">
          <img src="${property.image}" alt="${property.title}" class="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500">
          <div class="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-transparent opacity-85"></div>
          <span class="absolute top-4 right-4 text-xs font-semibold px-2.5 py-1 rounded-full ${statusClass}">
            ${property.status}
          </span>
        </div>

        <!-- Content -->
        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <!-- District & Size -->
            <div class="flex items-center gap-3 text-xs text-slate-400 mb-2">
              <span class="flex items-center gap-1">
                <i data-lucide="map-pin" class="h-3 w-3 text-emerald-500"></i> ${property.district}
              </span>
              <span>•</span>
              <span class="flex items-center gap-1">
                <i data-lucide="maximize" class="h-3 w-3 text-emerald-500"></i> ${property.size}
              </span>
            </div>

            <!-- Title -->
            <h3 class="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors font-display line-clamp-1">
              ${property.title}
            </h3>

            <!-- Location Detail -->
            <p class="text-xs text-slate-400 mb-4 line-clamp-2 leading-relaxed">
              ${property.description}
            </p>
          </div>

          <div>
            <!-- Price and Action -->
            <div class="flex items-center justify-between mt-2 pt-4 border-t border-white/5">
              <div>
                <span class="block text-[10px] uppercase tracking-wider text-slate-500">Total Price</span>
                <span class="text-xl font-extrabold text-emerald-400 font-display">${formattedPrice}</span>
              </div>
              <a href="details.html?id=${property.id}" class="flex items-center justify-center h-10 w-10 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/25 active:scale-95 transition-all">
                <i data-lucide="chevron-right" class="h-5 w-5"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  // Render and Inject Global Navigation Bar
  function renderNavbar() {
    const navbarContainer = document.getElementById('navbar-container');
    if (!navbarContainer) return;

    const store = window.appStore;
    const currentUser = store.getCurrentUser();
    const userId = store.getCurrentUserId();

    // Determine active nav tab based on HTML filename
    const path = window.location.pathname;
    const isHome = path.endsWith('index.html') || path.endsWith('/') || !path.includes('.html');
    const isListings = path.includes('listings.html') || path.includes('details.html');
    const isDashboard = path.includes('dashboard.html');

    const navbarHtml = `
      <nav class="glass-nav px-6 py-4 flex items-center justify-between max-w-7xl mx-auto rounded-b-2xl border-x border-b border-white/5 shadow-2xl">
        <!-- Logo -->
        <a href="index.html" class="flex items-center gap-2 group">
          <div class="h-10 w-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-300">
            <i data-lucide="map-pin" class="text-white h-5 w-5"></i>
          </div>
          <span class="text-xl font-bold tracking-tight text-white font-display">Aura<span class="text-emerald-400">Lands</span></span>
        </a>

        <!-- Desktop Nav Links -->
        <div class="hidden md:flex items-center gap-6">
          <a href="index.html" class="font-medium text-sm transition ${isHome ? 'text-emerald-400' : 'text-slate-300 hover:text-white'}">Home</a>
          <a href="listings.html" class="font-medium text-sm transition ${isListings ? 'text-emerald-400' : 'text-slate-300 hover:text-white'}">Browse Lands</a>
          <a href="dashboard.html" class="font-medium text-sm transition ${isDashboard ? 'text-emerald-400' : 'text-slate-300 hover:text-white'}">Dashboard</a>
        </div>

        <!-- Demo Role Switcher & Profile -->
        <div class="flex items-center gap-3">
          <!-- Persona Selector Container -->
          <div class="relative flex items-center gap-2 bg-slate-900/80 border border-white/10 rounded-xl px-3 py-1.5 shadow-inner">
            <label for="demo-role-select" class="hidden lg:inline text-xs text-slate-400 font-medium">Demo Persona:</label>
            <select id="demo-role-select" class="bg-transparent text-xs text-white font-semibold outline-none cursor-pointer pr-4 border-none focus:ring-0">
              <option value="buyer_1" ${userId === 'buyer_1' ? 'selected' : ''}>Malith (Buyer)</option>
              <option value="seller_1" ${userId === 'seller_1' ? 'selected' : ''}>Roshan (Seller)</option>
              <option value="agent_1" ${userId === 'agent_1' ? 'selected' : ''}>Kavinda (Agent)</option>
              <option value="payment_manager_1" ${userId === 'payment_manager_1' ? 'selected' : ''}>Priyanthi (Escrow Mgr)</option>
              <option value="admin" ${userId === 'admin' ? 'selected' : ''}>System (Admin)</option>
            </select>
          </div>

          <!-- User Profile Avatar -->
          <div class="flex items-center gap-2">
            <img src="${currentUser.avatar}" alt="${currentUser.name}" class="h-8 w-8 rounded-full border border-emerald-500/30 bg-slate-800 p-0.5">
            <div class="hidden lg:block text-left">
              <div class="text-xs font-semibold text-white leading-tight">${currentUser.name}</div>
              <div class="text-[10px] text-emerald-400 font-medium capitalize">${currentUser.role.replace('_', ' ')}</div>
            </div>
          </div>

          <!-- Mobile Menu Toggle Button -->
          <button id="mobile-menu-btn" class="md:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition">
            <i data-lucide="menu" class="h-5 w-5"></i>
          </button>
        </div>
      </nav>

      <!-- Mobile Nav Menu (Hidden by default) -->
      <div id="mobile-menu" class="hidden md:hidden absolute top-20 left-6 right-6 p-6 glass-card rounded-2xl border border-white/10 flex flex-col gap-4 shadow-2xl z-50">
        <a href="index.html" class="mobile-nav-link py-2 font-medium border-b border-white/5 ${isHome ? 'text-emerald-400' : 'text-slate-300'}">Home</a>
        <a href="listings.html" class="mobile-nav-link py-2 font-medium border-b border-white/5 ${isListings ? 'text-emerald-400' : 'text-slate-300'}">Browse Lands</a>
        <a href="dashboard.html" class="mobile-nav-link py-2 font-medium ${isDashboard ? 'text-emerald-400' : 'text-slate-300'}">Dashboard</a>
      </div>
    `;

    navbarContainer.innerHTML = navbarHtml;

    // Hook up dropdown changes
    const select = document.getElementById('demo-role-select');
    if (select) {
      select.addEventListener('change', function(e) {
        store.setCurrentUser(e.target.value);
        window.location.reload(); // Refresh the current page to apply new role states
      });
    }

    // Hook up mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
      });
    }
  }

  // Render and Inject Global Footer
  function renderFooter() {
    const footerContainer = document.getElementById('footer-container');
    if (!footerContainer) return;

    const footerHtml = `
      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Info and Branding -->
        <div class="space-y-4">
          <a href="index.html" class="flex items-center gap-2">
            <div class="h-8 w-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <i data-lucide="map-pin" class="text-white h-4 w-4"></i>
            </div>
            <span class="text-lg font-bold tracking-tight text-white font-display">Aura<span class="text-emerald-400">Lands</span></span>
          </a>
          <p class="text-xs text-slate-400 leading-relaxed">
            Premium property developers and trusted real estate transactions. Connecting buyers, sellers, and verified escrow payment channels in Sri Lanka.
          </p>
          <div class="flex items-center gap-3">
            <a href="#" class="h-8 w-8 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition duration-300"><i data-lucide="facebook" class="h-4 w-4"></i></a>
            <a href="#" class="h-8 w-8 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition duration-300"><i data-lucide="twitter" class="h-4 w-4"></i></a>
            <a href="#" class="h-8 w-8 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition duration-300"><i data-lucide="instagram" class="h-4 w-4"></i></a>
          </div>
        </div>

        <!-- Quick Navigation -->
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-slate-300 mb-4 font-display">Resources</h4>
          <ul class="space-y-2 text-xs text-slate-400">
            <li><a href="listings.html" class="hover:text-emerald-400 transition">Browse Properties</a></li>
            <li><a href="dashboard.html" class="hover:text-emerald-400 transition">Stakeholder Dashboards</a></li>
            <li><a href="index.html" class="hover:text-emerald-400 transition">Interactive Mock Simulator</a></li>
            <li><a href="listings.html" class="hover:text-emerald-400 transition">Mortgage & Rates Calc</a></li>
          </ul>
        </div>

        <!-- Verified Escrow & Trust -->
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-slate-300 mb-4 font-display">Security & Trust</h4>
          <ul class="space-y-2 text-xs text-slate-400">
            <li class="flex items-center gap-1.5"><i data-lucide="shield-check" class="h-3.5 w-3.5 text-emerald-400"></i> Land Deed Verification</li>
            <li class="flex items-center gap-1.5"><i data-lucide="wallet" class="h-3.5 w-3.5 text-emerald-400"></i> Escrow Funds Management</li>
            <li class="flex items-center gap-1.5"><i data-lucide="user-check" class="h-3.5 w-3.5 text-emerald-400"></i> Registered Real Estate Agents</li>
            <li class="flex items-center gap-1.5"><i data-lucide="file-text" class="h-3.5 w-3.5 text-emerald-400"></i> Legal Contract Drafting</li>
          </ul>
        </div>

        <!-- Contact details -->
        <div class="space-y-4">
          <h4 class="text-xs font-bold uppercase tracking-wider text-slate-300 font-display">Get in Touch</h4>
          <p class="text-xs text-slate-400 leading-relaxed">
            Have questions about a listing or deed verification? Contact our agent helpline.
          </p>
          <div class="text-xs text-slate-300 space-y-1">
            <div class="flex items-center gap-2"><i data-lucide="phone" class="h-3.5 w-3.5 text-emerald-400"></i> +94 11 234 5678</div>
            <div class="flex items-center gap-2"><i data-lucide="mail" class="h-3.5 w-3.5 text-emerald-400"></i> support@auralands.lk</div>
          </div>
        </div>
      </div>
      
      <div class="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-slate-500">
        <p>&copy; 2026 auraLands Real Estate. All rights reserved. Simulating premium escrow transaction workflow.</p>
        <div class="flex items-center gap-4">
          <a href="#" class="hover:underline">Privacy Policy</a>
          <a href="#" class="hover:underline">Terms of Service</a>
          <a href="#" class="hover:underline">Legal Documents</a>
        </div>
      </div>
    `;

    footerContainer.innerHTML = footerHtml;
  }

  // Initialize main layouts on load
  document.addEventListener('DOMContentLoaded', function() {
    renderNavbar();
    renderFooter();

    // Call Lucide to parse icons
    if (window.lucide) {
      window.lucide.createIcons();
    }
  });

})();
