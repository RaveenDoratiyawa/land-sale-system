// Simulated local database for Land Sale System (Standard JS version)
(function() {
  const INITIAL_PROPERTIES = [
    {
      id: "prop_1",
      title: "Serene Lake Estate",
      location: "Kurunegala, Sri Lanka",
      district: "Kurunegala",
      price: 18500000,
      size: "15.2 Perches",
      image: "assets/land_lake.png",
      description: "Breathtaking lakeside plot perfect for a luxury holiday home or residential villa. Quiet environment with access to main roads, water, and electricity supply. Fully approved surveyor plans with clear deeds verified by state councils.",
      status: "Available", // Available, Pending Offer, Under Contract, Sold, Pending Verification
      ownerId: "seller_1",
      agentId: "agent_1",
      deedNumber: "LK-KRN-2025-089A",
      soilType: "Sandy Loam (Highly stable for construction)",
      utilities: ["Water Tap Line", "Three-Phase Electricity", "15ft Wide Carpet Road"],
      coordinates: { lat: 7.4862, lng: 80.3647 },
      offers: [],
      visits: []
    },
    {
      id: "prop_2",
      title: "Emerald Suburban Heights",
      location: "Kandy, Sri Lanka",
      district: "Kandy",
      price: 24000000,
      size: "12.0 Perches",
      image: "assets/land_suburban.png",
      description: "Highly residential plot in the prestigious hills of Kandy. A clean suburban layout with completed retaining walls. Beautiful mountain view, close proximity to leading schools and hospitals. The ideal land plot for your dream house.",
      status: "Available",
      ownerId: "seller_1",
      agentId: "agent_1",
      deedNumber: "LK-KDY-2026-114B",
      soilType: "Red-Brown Clayey Soils (Solid load-bearing)",
      utilities: ["Water Tap Line", "Electricity", "20ft Wide Access Road", "Drainage System"],
      coordinates: { lat: 7.2906, lng: 80.6337 },
      offers: [],
      visits: []
    }
  ];

  const INITIAL_USERS = {
    buyer_1: {
      id: "buyer_1",
      name: "Malith Fernando",
      role: "buyer",
      email: "malith@landsale.lk",
      phone: "+94 77 123 4567",
      balance: 35000000,
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Malith",
      saved: []
    },
    seller_1: {
      id: "seller_1",
      name: "Roshan Silva",
      role: "seller",
      email: "roshan@landsale.lk",
      phone: "+94 71 987 6543",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Roshan",
      company: "Silva Developments"
    },
    agent_1: {
      id: "agent_1",
      name: "Kavinda Bandara",
      role: "agent",
      email: "kavinda@primeagents.lk",
      phone: "+94 76 555 4321",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Kavinda",
      commissionRate: 0.03, // 3%
      totalCommissionEarned: 1450000,
      activeLeads: 8
    },
    payment_manager_1: {
      id: "payment_manager_1",
      name: "Priyanthi Fonseka",
      role: "payment_manager",
      email: "priyanthi@escrow.landsale.lk",
      phone: "+94 11 234 5678",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Priyanthi",
      department: "Escrow Operations & Verification"
    },
    admin: {
      id: "admin",
      name: "Admin Console",
      role: "admin",
      email: "admin@landsale.lk",
      phone: "+94 11 999 9999",
      avatar: "https://api.dicebear.com/7.x/identicon/svg?seed=Admin",
      systemStatus: "Healthy"
    }
  };

  const INITIAL_TRANSACTIONS = [
    {
      id: "tx_101",
      propertyId: "prop_1",
      propertyName: "Serene Lake Estate",
      buyerId: "buyer_1",
      buyerName: "Malith Fernando",
      sellerId: "seller_1",
      agentId: "agent_1",
      offerAmount: 18000000,
      status: "Completed", // Draft, Offered, Accepted, Deposit Pending, Deposit Paid, Deed Transferred, Completed
      step: 5,
      timestamp: "2026-07-01T10:30:00Z",
      paymentHistory: [
        { type: "Security Deposit", amount: 1000000, status: "Approved", date: "2026-07-01" },
        { type: "Final Settlement", amount: 17000000, status: "Approved", date: "2026-07-05" }
      ]
    }
  ];

  class Store {
    constructor() {
      this.subscribers = [];
      this.loadFromStorage();
    }

    loadFromStorage() {
      try {
        const properties = localStorage.getItem("ls_properties");
        const users = localStorage.getItem("ls_users");
        const transactions = localStorage.getItem("ls_transactions");
        const currentUser = localStorage.getItem("ls_current_user");

        this.state = {
          properties: properties ? JSON.parse(properties) : INITIAL_PROPERTIES,
          users: users ? JSON.parse(users) : INITIAL_USERS,
          transactions: transactions ? JSON.parse(transactions) : INITIAL_TRANSACTIONS,
          currentUser: currentUser || "buyer_1"
        };
      } catch (e) {
        console.error("Error loading state from localStorage, resetting", e);
        this.resetState();
      }
    }

    saveToStorage() {
      localStorage.setItem("ls_properties", JSON.stringify(this.state.properties));
      localStorage.setItem("ls_users", JSON.stringify(this.state.users));
      localStorage.setItem("ls_transactions", JSON.stringify(this.state.transactions));
      localStorage.setItem("ls_current_user", this.state.currentUser);
    }

    resetState() {
      this.state = {
        properties: INITIAL_PROPERTIES,
        users: INITIAL_USERS,
        transactions: INITIAL_TRANSACTIONS,
        currentUser: "buyer_1"
      };
      this.saveToStorage();
      this.notify();
    }

    subscribe(callback) {
      this.subscribers.push(callback);
      return () => {
        this.subscribers = this.subscribers.filter(sub => sub !== callback);
      };
    }

    notify() {
      this.subscribers.forEach(callback => callback(this.state));
    }

    getCurrentUser() {
      return this.state.users[this.state.currentUser];
    }

    getCurrentUserId() {
      return this.state.currentUser;
    }

    getProperties() {
      return this.state.properties;
    }

    getPropertyById(id) {
      return this.state.properties.find(p => p.id === id);
    }

    getTransactions() {
      return this.state.transactions;
    }

    setCurrentUser(userId) {
      if (this.state.users[userId]) {
        this.state.currentUser = userId;
        this.saveToStorage();
        this.notify();
      }
    }

    placeOffer(propertyId, buyerId, amount) {
      const property = this.getPropertyById(propertyId);
      if (!property) return false;

      const offer = {
        id: "offer_" + Date.now(),
        buyerId,
        buyerName: this.state.users[buyerId].name,
        amount: Number(amount),
        status: "Pending",
        timestamp: new Date().toISOString()
      };

      property.offers = property.offers || [];
      property.offers.push(offer);
      property.status = "Pending Offer";

      const tx = {
        id: "tx_" + Date.now().toString().slice(-6),
        propertyId,
        propertyName: property.title,
        buyerId,
        buyerName: this.state.users[buyerId].name,
        sellerId: property.ownerId,
        agentId: property.agentId,
        offerAmount: Number(amount),
        status: "Offered",
        step: 1,
        timestamp: new Date().toISOString(),
        paymentHistory: []
      };

      this.state.transactions.push(tx);
      this.saveToStorage();
      this.notify();
      return tx;
    }

    scheduleVisit(propertyId, buyerId, date, time) {
      const property = this.getPropertyById(propertyId);
      if (!property) return false;

      const visit = {
        id: "visit_" + Date.now(),
        buyerId,
        buyerName: this.state.users[buyerId].name,
        date,
        time,
        status: "Scheduled"
      };

      property.visits = property.visits || [];
      property.visits.push(visit);

      this.saveToStorage();
      this.notify();
      return visit;
    }

    createListing(title, location, district, price, size, image, description, deedNumber, soilType, utilities) {
      const newProp = {
        id: "prop_" + Date.now(),
        title,
        location,
        district,
        price: Number(price),
        size,
        image: image || "assets/land_suburban.png",
        description,
        status: "Pending Verification",
        ownerId: this.state.currentUser,
        agentId: "agent_1",
        deedNumber,
        soilType,
        utilities: utilities || [],
        coordinates: { lat: 7.2906 + (Math.random() - 0.5) * 0.2, lng: 80.6337 + (Math.random() - 0.5) * 0.2 },
        offers: [],
        visits: []
      };

      this.state.properties.push(newProp);
      this.saveToStorage();
      this.notify();
      return newProp;
    }

    respondToOffer(propertyId, offerId, accept) {
      const property = this.getPropertyById(propertyId);
      if (!property) return false;

      const offer = property.offers.find(o => o.id === offerId);
      if (!offer) return false;

      offer.status = accept ? "Accepted" : "Rejected";
      
      const tx = this.state.transactions.find(t => t.propertyId === propertyId && t.buyerId === offer.buyerId && t.status === "Offered");
      if (tx) {
        if (accept) {
          tx.status = "Deposit Pending";
          tx.step = 2;
          property.status = "Under Contract";
        } else {
          tx.status = "Rejected";
          property.status = property.offers.some(o => o.status === "Pending") ? "Pending Offer" : "Available";
        }
      }

      this.saveToStorage();
      this.notify();
      return true;
    }

    verifyDeedAndDocuments(propertyId) {
      const property = this.getPropertyById(propertyId);
      if (!property) return false;

      if (property.status === "Pending Verification") {
        property.status = "Available";
        this.saveToStorage();
        this.notify();
        return true;
      }
      return false;
    }

    completeSiteVisit(propertyId, visitId) {
      const property = this.getPropertyById(propertyId);
      if (!property) return false;

      const visit = property.visits.find(v => v.id === visitId);
      if (visit) {
        visit.status = "Completed";
        this.saveToStorage();
        this.notify();
        return true;
      }
      return false;
    }

    approveDepositPayment(transactionId) {
      const tx = this.state.transactions.find(t => t.id === transactionId);
      if (!tx) return false;

      if (tx.status === "Deposit Pending" || tx.status === "Offered") {
        tx.status = "Deposit Paid";
        tx.step = 3;
        tx.paymentHistory.push({
          type: "Security Deposit",
          amount: Math.round(tx.offerAmount * 0.1),
          status: "Approved",
          date: new Date().toISOString().split("T")[0]
        });

        this.saveToStorage();
        this.notify();
        return true;
      }
      return false;
    }

    approveFinalPayment(transactionId) {
      const tx = this.state.transactions.find(t => t.id === transactionId);
      if (!tx) return false;

      if (tx.status === "Deposit Paid") {
        tx.status = "Deed Transferred";
        tx.step = 4;
        const depositAmount = tx.paymentHistory.find(p => p.type === "Security Deposit")?.amount || 0;
        tx.paymentHistory.push({
          type: "Final Settlement",
          amount: tx.offerAmount - depositAmount,
          status: "Approved",
          date: new Date().toISOString().split("T")[0]
        });

        const property = this.getPropertyById(tx.propertyId);
        if (property) {
          property.status = "Sold";
          property.ownerId = tx.buyerId;
        }

        const agent = this.state.users[tx.agentId];
        if (agent) {
          const commission = tx.offerAmount * agent.commissionRate;
          agent.totalCommissionEarned += commission;
        }

        this.saveToStorage();
        this.notify();
        return true;
      }
      return false;
    }

    completeTransaction(transactionId) {
      const tx = this.state.transactions.find(t => t.id === transactionId);
      if (!tx) return false;

      if (tx.status === "Deed Transferred") {
        tx.status = "Completed";
        tx.step = 5;
        this.saveToStorage();
        this.notify();
        return true;
      }
      return false;
    }

    toggleUserStatus(userId) {
      const user = this.state.users[userId];
      if (user) {
        user.disabled = !user.disabled;
        this.saveToStorage();
        this.notify();
        return true;
      }
      return false;
    }
  }

  // Bind to window to share across traditional pages
  window.appStore = new Store();
})();
