import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search, ShoppingCart, Heart, User, Shield, Sparkles, Flame, Tag,
  Gamepad2, Monitor, Tv, Cpu, Gift, Percent, ChevronRight, ChevronLeft,
  Star, Check, X, Plus, Minus, Trash2, ArrowRight, Filter, SlidersHorizontal,
  Scale, Key, Package, Truck, CreditCard, Smartphone, Building2, Wallet,
  Lock, Copy, ExternalLink, Clock, AlertCircle, CheckCircle2, Eye,
  Menu, LogOut, Edit3, BarChart3, Layers, HelpCircle, Mail, FileText,
  Info, RefreshCw, Terminal, Award, Zap, ChevronDown, Share2
} from 'lucide-react';

// ============================================================================
// 1. INITIAL CATALOGUE DATA (Authentic Indian Market Pricing in ₹)
// ============================================================================
const INITIAL_PRODUCTS = [
  {
    id: 'gta-vi',
    title: 'Grand Theft Auto VI',
    subtitle: 'Leonida Vice City Edition',
    developer: 'Rockstar North',
    publisher: 'Rockstar Games',
    releaseDate: 'Nov 19, 2026',
    status: 'PRE_ORDER',
    format: 'Digital Key',
    platforms: ['PS5', 'Xbox Series X/S'],
    genre: 'Open World',
    tags: ['Trending', 'Most Anticipated', 'Hero'],
    price: 5999,
    originalPrice: 5999,
    rating: 4.9,
    metacritic: 98,
    stock: 999,
    featuredHero: true,
    heroTagline: 'WELCOME TO LEONIDA — PRE-ORDER DAY-ONE DIGITAL ACCESS',
    image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1400&q=85'
    ],
    accent: 'from-pink-600 via-purple-600 to-cyan-500',
    description: 'Head to the neon-soaked state of Leonida, home to the streets of Vice City and beyond in the biggest, most immersive evolution of the Grand Theft Auto series yet.',
    editions: [
      { name: 'Standard Digital Edition', priceDelta: 0, format: 'Digital Key', perks: 'Base Game + Pre-Order Bull Shark Cash Card' },
      { name: 'Vice City Deluxe Edition', priceDelta: 1500, format: 'Digital Key', perks: 'Base Game + 3-Day Early Access + Exotic Vehicle Pack' },
      { name: 'Collector’s Steelbook Disc', priceDelta: 3500, format: 'Physical Disc', perks: 'Physical Disc + Leonida Map + Steelbook Case' }
    ],
    sysReq: {
      min: { os: 'Console Exclusive at Launch (PS5 / Xbox Series X|S)', cpu: 'Custom Zen 2 8-Core', ram: '16 GB GDDR6', gpu: 'RDNA 2 Architecture', storage: '165 GB SSD' },
      rec: { os: 'PS5 Pro / Xbox Series X Enhanced', cpu: 'Custom Zen 2 Boost', ram: '16 GB GDDR6', gpu: 'Ray Tracing 60FPS Mode', storage: '165 GB NVMe SSD' }
    }
  },
  {
    id: 'black-myth-wukong',
    title: 'Black Myth: Wukong',
    subtitle: 'Digital Deluxe Edition',
    developer: 'Game Science',
    publisher: 'Game Science',
    releaseDate: 'Aug 20, 2024',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'PS5', 'Xbox Series X/S'],
    genre: 'Action',
    tags: ['Trending', 'Best Seller', 'Hero'],
    price: 3599,
    originalPrice: 4499,
    rating: 4.9,
    metacritic: 91,
    stock: 150,
    featuredHero: true,
    heroTagline: 'CONFRONT YOUR DESTINY IN ANCIENT MYTHOLOGY',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1400&q=85'
    ],
    accent: 'from-amber-500 via-orange-600 to-red-700',
    description: 'Rooted in Chinese mythology and Journey to the West, set out as the Destined One to venture into the challenges and marvels ahead, uncovering the obscured truth beneath a glorious legend.',
    editions: [
      { name: 'Standard Steam / PSN Key', priceDelta: 0, format: 'Digital Key', perks: 'Full Base Game' },
      { name: 'Digital Deluxe Edition', priceDelta: 700, format: 'Digital Key', perks: 'Bronzecloud Staff + Folk Opera Armor + Soundtrack' }
    ],
    sysReq: {
      min: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-8400 / AMD Ryzen 5 1600', ram: '16 GB RAM', gpu: 'NVIDIA GTX 1060 6GB / RX 580', storage: '130 GB SSD' },
      rec: { os: 'Windows 11 64-bit', cpu: 'Intel Core i7-9700 / AMD Ryzen 5 5500', ram: '16 GB RAM', gpu: 'NVIDIA RTX 2060 / RX 5700 XT', storage: '130 GB NVMe SSD' }
    }
  },
  {
    id: 'cyberpunk-2077',
    title: 'Cyberpunk 2077: Ultimate Edition',
    subtitle: 'Includes Phantom Liberty',
    developer: 'CD PROJEKT RED',
    publisher: 'CD PROJEKT RED',
    releaseDate: 'Dec 05, 2023',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'PS5', 'Xbox Series X/S'],
    genre: 'RPG',
    tags: ['Trending', 'Best Seller', 'Hero'],
    price: 2299,
    originalPrice: 4499,
    rating: 4.8,
    metacritic: 90,
    stock: 220,
    featuredHero: true,
    heroTagline: 'NIGHT CITY AWAITS — 49% OFF ULTIMATE BUNDLE',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1515630278258-407f66498911?auto=format&fit=crop&w=1400&q=85'
    ],
    accent: 'from-yellow-400 via-pink-600 to-purple-700',
    description: 'Experience the complete Cyberpunk 2077 story along with the critically acclaimed spy-thriller expansion Phantom Liberty set in the dangerous district of Dogtown.',
    editions: [
      { name: 'Ultimate Digital Edition (GOG/Steam)', priceDelta: 0, format: 'Digital Key', perks: 'Base Game + Phantom Liberty Expansion' },
      { name: 'PS5 Physical Ultimate Disc', priceDelta: 500, format: 'Physical Disc', perks: 'Physical Blu-ray Disc + Night City Postcards' }
    ],
    sysReq: {
      min: { os: 'Windows 10 64-bit', cpu: 'Core i7-6700 / Ryzen 5 1600', ram: '12 GB RAM', gpu: 'GeForce GTX 1060 6GB', storage: '70 GB SSD' },
      rec: { os: 'Windows 11 64-bit', cpu: 'Core i7-12700 / Ryzen 7 7800X3D', ram: '16 GB RAM', gpu: 'GeForce RTX 3070 / RX 6800 XT', storage: '70 GB NVMe SSD' }
    }
  },
  {
    id: 'elden-ring-sote',
    title: 'Elden Ring: Shadow of the Erdtree',
    subtitle: 'Complete Tarnished Edition',
    developer: 'FromSoftware',
    publisher: 'Bandai Namco',
    releaseDate: 'Jun 21, 2024',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'PS5', 'PS4', 'Xbox Series X/S'],
    genre: 'RPG',
    tags: ['Trending', 'Top Rated', 'Hero'],
    price: 3499,
    originalPrice: 4999,
    rating: 4.9,
    metacritic: 95,
    stock: 95,
    featuredHero: true,
    heroTagline: 'RISE, TARNISHED — ENTER THE REALM OF SHADOW',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?auto=format&fit=crop&w=1400&q=85'
    ],
    accent: 'from-amber-500 via-yellow-600 to-stone-800',
    description: 'Winner of hundreds of Game of the Year awards. Traverse the Lands Between and venture into the Land of Shadow in FromSoftware’s largest expansion ever.',
    editions: [
      { name: 'Shadow of the Erdtree Edition (Digital)', priceDelta: 0, format: 'Digital Key', perks: 'Base Game + Shadow of the Erdtree DLC' },
      { name: 'PS5 Physical Launch Edition', priceDelta: 600, format: 'Physical Disc', perks: 'Physical Disc + Art Cards + Poster' }
    ],
    sysReq: {
      min: { os: 'Windows 10', cpu: 'Intel Core i5-8400 / AMD Ryzen 3 3300X', ram: '12 GB RAM', gpu: 'NVIDIA GTX 1060 3GB / RX 580 4GB', storage: '80 GB' },
      rec: { os: 'Windows 11', cpu: 'Intel Core i7-8700K / AMD Ryzen 5 3600X', ram: '16 GB RAM', gpu: 'NVIDIA GTX 1070 8GB / RX Vega 56', storage: '80 GB SSD' }
    }
  },
  {
    id: 'ghost-of-tsushima',
    title: 'Ghost of Tsushima Director’s Cut',
    subtitle: 'PC & PS5 Remastered',
    developer: 'Sucker Punch / Nixxes',
    publisher: 'PlayStation PC LLC',
    releaseDate: 'May 16, 2024',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'PS5', 'PS4'],
    genre: 'Action',
    tags: ['Trending', 'Top Rated', 'Hero'],
    price: 2799,
    originalPrice: 3999,
    rating: 4.9,
    metacritic: 92,
    stock: 130,
    featuredHero: true,
    heroTagline: 'FORGE A NEW PATH FOR THE FREEDOM OF TSUSHIMA',
    image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1400&q=85'
    ],
    accent: 'from-rose-600 via-red-700 to-slate-900',
    description: 'In the late 13th century, the Mongol empire has laid waste to entire nations. Jin Sakai must set aside samurai traditions and forge a new path as the Ghost.',
    editions: [
      { name: 'Director’s Cut Steam Key', priceDelta: 0, format: 'Digital Key', perks: 'Full Game + Iki Island Expansion + Legends Co-op' },
      { name: 'PS5 Physical Disc', priceDelta: 400, format: 'Physical Disc', perks: 'PS5 Blu-ray Disc with Haptic Feedback Support' }
    ],
    sysReq: {
      min: { os: 'Windows 10 64-bit', cpu: 'Intel Core i3-7100 / AMD Ryzen 3 1200', ram: '8 GB RAM', gpu: 'NVIDIA GTX 960 / AMD Radeon RX 5500 XT', storage: '75 GB SSD' },
      rec: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-8600 / AMD Ryzen 5 3600', ram: '16 GB RAM', gpu: 'NVIDIA RTX 2060 / AMD Radeon RX 5600 XT', storage: '75 GB SSD' }
    }
  },
  {
    id: 'gta-v',
    title: 'Grand Theft Auto V: Premium Edition',
    subtitle: 'Includes Criminal Enterprise Pack',
    developer: 'Rockstar North',
    publisher: 'Rockstar Games',
    releaseDate: 'Apr 14, 2015',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'PS5', 'PS4', 'Xbox Series X/S', 'Xbox One'],
    genre: 'Open World',
    tags: ['Trending', 'Best Seller'],
    price: 999,
    originalPrice: 2499,
    rating: 4.8,
    metacritic: 96,
    stock: 500,
    image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=900&q=80',
    accent: 'from-emerald-500 to-teal-700',
    description: 'Experience Rockstar Games’ critically acclaimed open world game, Grand Theft Auto V, plus instant access to GTA Online and the Criminal Enterprise Starter Pack.',
    editions: [
      { name: 'PC Rockstar / Steam Key', priceDelta: 0, format: 'Digital Key', perks: 'Story Mode + GTA Online + GTA$1,000,000' }
    ],
    sysReq: {
      min: { os: 'Windows 10 64-bit', cpu: 'Intel Core 2 Quad Q6600', ram: '4 GB RAM', gpu: 'NVIDIA 9800 GT 1GB', storage: '110 GB' },
      rec: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5 3470 / AMD X8 FX-8350', ram: '8 GB RAM', gpu: 'NVIDIA GTX 660 2GB / AMD HD 7870 2GB', storage: '110 GB SSD' }
    }
  },
  {
    id: 'rdr2',
    title: 'Red Dead Redemption 2',
    subtitle: 'Ultimate Frontier Edition',
    developer: 'Rockstar Studios',
    publisher: 'Rockstar Games',
    releaseDate: 'Nov 05, 2019',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'PS4', 'Xbox One'],
    genre: 'Open World',
    tags: ['Trending', 'Top Rated', 'Best Seller'],
    price: 1099,
    originalPrice: 3199,
    rating: 4.9,
    metacritic: 97,
    stock: 340,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
    accent: 'from-red-600 to-amber-700',
    description: 'Winner of over 175 Game of the Year Awards. Arthur Morgan and the Van der Linde gang are outlaws on the run across the rugged heartland of America in 1899.',
    editions: [
      { name: 'Standard Digital Key', priceDelta: 0, format: 'Digital Key', perks: 'Story Mode + Red Dead Online' },
      { name: 'Ultimate Digital Edition', priceDelta: 500, format: 'Digital Key', perks: 'Exclusive Story Missions + Outfits + War Horse' }
    ],
    sysReq: {
      min: { os: 'Windows 10', cpu: 'Intel Core i5-2500K / AMD FX-6300', ram: '8 GB RAM', gpu: 'Nvidia GeForce GTX 770 2GB', storage: '150 GB' },
      rec: { os: 'Windows 11', cpu: 'Intel Core i7-4770K / AMD Ryzen 5 1500X', ram: '12 GB RAM', gpu: 'Nvidia GeForce GTX 1060 6GB', storage: '150 GB SSD' }
    }
  },
  {
    id: 'minecraft',
    title: 'Minecraft: Java & Bedrock Edition',
    subtitle: 'PC Deluxe Collection',
    developer: 'Mojang Studios',
    publisher: 'Xbox Game Studios',
    releaseDate: 'Jun 07, 2022',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'Nintendo Switch', 'PS5', 'Xbox Series X/S'],
    genre: 'Sandbox',
    tags: ['Trending', 'Best Seller'],
    price: 1999,
    originalPrice: 2499,
    rating: 4.9,
    metacritic: 93,
    stock: 800,
    image: 'https://images.unsplash.com/photo-1587573089734-09cb69c0f2b4?auto=format&fit=crop&w=900&q=80',
    accent: 'from-green-500 to-emerald-700',
    description: 'Explore infinite worlds and build everything from the simplest of homes to the grandest of castles. Includes both Java and Bedrock editions for Windows.',
    editions: [
      { name: 'Java & Bedrock Standard', priceDelta: 0, format: 'Digital Key', perks: 'Both Editions + Cross-Platform Play' },
      { name: 'Deluxe Collection', priceDelta: 600, format: 'Digital Key', perks: '1600 Minecoins + 5 Maps + Character Creator Items' }
    ],
    sysReq: {
      min: { os: 'Windows 10', cpu: 'Intel Core i3-3210 / AMD A8-7600', ram: '4 GB RAM', gpu: 'Intel HD Graphics 4000', storage: '4 GB' },
      rec: { os: 'Windows 11', cpu: 'Intel Core i5-4690 / AMD A10-7800', ram: '8 GB RAM', gpu: 'GeForce 700 Series / Radeon Rx 200', storage: '8 GB SSD' }
    }
  },
  {
    id: 'ea-fc-26',
    title: 'EA SPORTS FC™ 26',
    subtitle: 'Ultimate HyperMotionV Edition',
    developer: 'EA Vancouver',
    publisher: 'Electronic Arts',
    releaseDate: 'Sep 26, 2025',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'PS5', 'PS4', 'Xbox Series X/S', 'Nintendo Switch'],
    genre: 'Sports',
    tags: ['Trending', 'New Release'],
    price: 2999,
    originalPrice: 4999,
    rating: 4.5,
    metacritic: 84,
    stock: 290,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80',
    accent: 'from-lime-400 to-green-600',
    description: 'Play The World’s Game with 19,000+ fully licensed players across 700+ teams and 30+ leagues with next-gen HyperMotionV volumetric data.',
    editions: [
      { name: 'Standard Digital Key', priceDelta: 0, format: 'Digital Key', perks: 'Full Game + Career & Ultimate Team' },
      { name: 'PS5 Physical Disc', priceDelta: 400, format: 'Physical Disc', perks: 'Official PS5 Retail Disc' }
    ],
    sysReq: {
      min: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-6600K / AMD Ryzen 5 1600', ram: '8 GB RAM', gpu: 'NVIDIA GTX 1050 Ti / RX 570', storage: '100 GB' },
      rec: { os: 'Windows 11 64-bit', cpu: 'Intel Core i7-6700 / AMD Ryzen 7 2700X', ram: '12 GB RAM', gpu: 'NVIDIA GTX 1660 / RX 5600 XT', storage: '100 GB SSD' }
    }
  },
  {
    id: 'cod-bo7',
    title: 'Call of Duty: Black Ops 7',
    subtitle: 'Vault Edition',
    developer: 'Treyarch / Raven',
    publisher: 'Activision',
    releaseDate: 'Nov 14, 2025',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'PS5', 'Xbox Series X/S'],
    genre: 'FPS',
    tags: ['Trending', 'New Release'],
    price: 4499,
    originalPrice: 5599,
    rating: 4.6,
    metacritic: 86,
    stock: 185,
    image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=900&q=80',
    accent: 'from-orange-500 to-amber-700',
    description: 'Delivering a mind-bending Campaign, best-in-class Omnimovement Multiplayer, and the return of Round-Based Zombies.',
    editions: [
      { name: 'Cross-Gen Digital Key', priceDelta: 0, format: 'Digital Key', perks: 'Campaign + Multiplayer + Zombies' },
      { name: 'Vault Edition', priceDelta: 1800, format: 'Digital Key', perks: 'Hunters vs Hunted Operator Pack + BlackCell Season 1' }
    ],
    sysReq: {
      min: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-6600 / AMD Ryzen 5 1400', ram: '8 GB RAM', gpu: 'NVIDIA GTX 960 / RX 470', storage: '102 GB SSD' },
      rec: { os: 'Windows 11 64-bit', cpu: 'Intel Core i7-6700K / AMD Ryzen 5 1600X', ram: '16 GB RAM', gpu: 'NVIDIA RTX 3060 / RX 6600XT', storage: '102 GB SSD' }
    }
  },
  {
    id: 'forza-horizon-5',
    title: 'Forza Horizon 5',
    subtitle: 'Premium Horizon Edition',
    developer: 'Playground Games',
    publisher: 'Xbox Game Studios',
    releaseDate: 'Nov 09, 2021',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'Xbox Series X/S', 'Xbox One', 'PS5'],
    genre: 'Racing',
    tags: ['Trending', 'Top Rated'],
    price: 1749,
    originalPrice: 3499,
    rating: 4.8,
    metacritic: 92,
    stock: 410,
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80',
    accent: 'from-fuchsia-500 to-purple-700',
    description: 'Your Ultimate Horizon Adventure awaits! Explore the vibrant and ever-evolving open world landscapes of Mexico with limitless, fun driving action in hundreds of the world’s greatest cars.',
    editions: [
      { name: 'Standard Steam / Xbox Key', priceDelta: 0, format: 'Digital Key', perks: 'Base Game + 500+ Cars' },
      { name: 'Premium Edition', priceDelta: 1250, format: 'Digital Key', perks: 'Hot Wheels + Rally Adventure Expansions + Car Pass' }
    ],
    sysReq: {
      min: { os: 'Windows 10', cpu: 'Intel i5-4460 / AMD Ryzen 3 1200', ram: '8 GB RAM', gpu: 'NVidia GTX 970 / AMD RX 470', storage: '110 GB' },
      rec: { os: 'Windows 11', cpu: 'Intel i5-8400 / AMD Ryzen 5 1500X', ram: '16 GB RAM', gpu: 'NVidia GTX 1070 / AMD RX 590', storage: '110 GB SSD' }
    }
  },
  {
    id: 'gow-ragnarok',
    title: 'God of War Ragnarök',
    subtitle: 'Valhalla Included',
    developer: 'Santa Monica Studio',
    publisher: 'PlayStation Publishing',
    releaseDate: 'Sep 19, 2024',
    status: 'IN_STOCK',
    format: 'Physical Disc',
    platforms: ['PS5', 'PS4', 'PC'],
    genre: 'Action',
    tags: ['Trending', 'Top Rated'],
    price: 3299,
    originalPrice: 4999,
    rating: 4.9,
    metacritic: 94,
    stock: 72,
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80',
    accent: 'from-cyan-500 to-blue-800',
    description: 'Embark on an epic and heartfelt journey as Kratos and Atreus struggle with holding on and letting go across all Nine Realms before Ragnarök arrives.',
    editions: [
      { name: 'PS5 Physical Launch Disc', priceDelta: 0, format: 'Physical Disc', perks: 'PS5 Blu-ray Disc + Free Valhalla Roguelite DLC' },
      { name: 'PC Digital Steam Key', priceDelta: -100, format: 'Digital Key', perks: 'Unlocked Framerate + DLSS 3.7 / FSR 3.1' }
    ],
    sysReq: {
      min: { os: 'Windows 10 64-bit', cpu: 'Intel i5-4670k / AMD Ryzen 3 1200', ram: '8 GB RAM', gpu: 'NVIDIA GTX 1060 / AMD RX 5500 XT', storage: '190 GB SSD' },
      rec: { os: 'Windows 11 64-bit', cpu: 'Intel i5-8600 / AMD Ryzen 5 3600', ram: '16 GB RAM', gpu: 'NVIDIA RTX 2060 Super / RX 5700', storage: '190 GB SSD' }
    }
  },
  {
    id: 'spider-man-2',
    title: 'Marvel’s Spider-Man 2',
    subtitle: 'Be Greater. Together.',
    developer: 'Insomniac Games',
    publisher: 'PlayStation Publishing',
    releaseDate: 'Jan 30, 2025',
    status: 'IN_STOCK',
    format: 'Physical Disc',
    platforms: ['PS5', 'PC'],
    genre: 'Action',
    tags: ['Trending', 'Best Seller'],
    price: 3799,
    originalPrice: 4999,
    rating: 4.8,
    metacritic: 90,
    stock: 64,
    image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=900&q=80',
    accent: 'from-red-600 to-blue-700',
    description: 'Spider-Men Peter Parker and Miles Morales face the ultimate test of strength inside and outside the mask as they fight to save New York City from Venom.',
    editions: [
      { name: 'PS5 Physical Disc', priceDelta: 0, format: 'Physical Disc', perks: 'PS5 Blu-ray Disc + Instant Fast Travel' },
      { name: 'PC Digital Deluxe Key', priceDelta: 400, format: 'Digital Key', perks: '10 Unique Suits + Extra Photo Mode Frames' }
    ],
    sysReq: {
      min: { os: 'Windows 10 64-bit', cpu: 'Intel Core i3-8100 / AMD Ryzen 3 3100', ram: '16 GB RAM', gpu: 'NVIDIA GTX 1650 / RX 5500 XT', storage: '140 GB SSD' },
      rec: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-8400 / AMD Ryzen 5 3600', ram: '16 GB RAM', gpu: 'NVIDIA RTX 3060 / RX 5700', storage: '140 GB SSD' }
    }
  },
  {
    id: 'hogwarts-legacy',
    title: 'Hogwarts Legacy',
    subtitle: 'Digital Dark Arts Edition',
    developer: 'Avalanche Software',
    publisher: 'Warner Bros. Games',
    releaseDate: 'Feb 10, 2023',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'PS5', 'PS4', 'Xbox Series X/S', 'Nintendo Switch'],
    genre: 'RPG',
    tags: ['Trending', 'Best Seller'],
    price: 1199,
    originalPrice: 3999,
    rating: 4.7,
    metacritic: 85,
    stock: 320,
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80',
    accent: 'from-indigo-500 to-purple-800',
    description: 'Experience Hogwarts in the 1800s. Make allies, battle Dark wizards, and ultimately decide the fate of the wizarding world in this open-world action RPG.',
    editions: [
      { name: 'Standard Steam Key', priceDelta: 0, format: 'Digital Key', perks: 'Full Open-World RPG' },
      { name: 'Digital Deluxe Edition', priceDelta: 400, format: 'Digital Key', perks: 'Thestral Mount + Dark Arts Battle Arena' }
    ],
    sysReq: {
      min: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-6600 / AMD Ryzen 5 1400', ram: '16 GB RAM', gpu: 'NVIDIA GTX 960 4GB / RX 470 4GB', storage: '85 GB' },
      rec: { os: 'Windows 11 64-bit', cpu: 'Intel Core i7-8700 / AMD Ryzen 5 3600', ram: '16 GB RAM', gpu: 'NVIDIA 1080 Ti / RX 5700 XT', storage: '85 GB SSD' }
    }
  },
  {
    id: 'ac-shadows',
    title: 'Assassin’s Creed Shadows',
    subtitle: 'Feudal Japan Edition',
    developer: 'Ubisoft Quebec',
    publisher: 'Ubisoft',
    releaseDate: 'Mar 20, 2025',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'PS5', 'Xbox Series X/S'],
    genre: 'Adventure',
    tags: ['Trending', 'New Release'],
    price: 3899,
    originalPrice: 4899,
    rating: 4.6,
    metacritic: 84,
    stock: 190,
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80',
    accent: 'from-red-600 to-zinc-900',
    description: 'Live the intertwined stories of Naoe, an adept shinobi Assassin from Iga Province, and Yasuke, the powerful African samurai of historical legend.',
    editions: [
      { name: 'Standard Digital Key', priceDelta: 0, format: 'Digital Key', perks: 'Base Game + Thrown to the Dogs Bonus Quest' },
      { name: 'PS5 Limited Physical Edition', priceDelta: 500, format: 'Physical Disc', perks: 'Physical Disc + Sekiryu Character Pack' }
    ],
    sysReq: {
      min: { os: 'Windows 10/11', cpu: 'Intel Core i7-8700K / AMD Ryzen 5 3600', ram: '16 GB RAM', gpu: 'NVIDIA GTX 1070 / RX 5700', storage: '115 GB SSD' },
      rec: { os: 'Windows 11', cpu: 'Intel Core i5-11600K / AMD Ryzen 5 5600X', ram: '16 GB RAM', gpu: 'NVIDIA RTX 3060Ti / RX 6700 XT', storage: '115 GB SSD' }
    }
  },
  {
    id: 'resident-evil-4',
    title: 'Resident Evil 4 Remake',
    subtitle: 'Gold Edition',
    developer: 'CAPCOM',
    publisher: 'CAPCOM',
    releaseDate: 'Mar 24, 2023',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'PS5', 'PS4', 'Xbox Series X/S'],
    genre: 'Horror',
    tags: ['Trending', 'Top Rated'],
    price: 1499,
    originalPrice: 2999,
    rating: 4.9,
    metacritic: 93,
    stock: 260,
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=900&q=80',
    accent: 'from-rose-700 to-neutral-900',
    description: 'Survival is just the beginning. Six years have passed since the biological disaster in Raccoon City. Leon S. Kennedy tracks the president’s kidnapped daughter.',
    editions: [
      { name: 'Standard Steam Key', priceDelta: 0, format: 'Digital Key', perks: 'Full Reimagined Survival Horror Campaign' },
      { name: 'Gold Edition', priceDelta: 500, format: 'Digital Key', perks: 'Base Game + Separate Ways DLC + Extra DLC Pack' }
    ],
    sysReq: {
      min: { os: 'Windows 10 (64 bit)', cpu: 'AMD Ryzen 3 1200 / Intel Core i5-7500', ram: '8 GB RAM', gpu: 'AMD Radeon RX 560 / NVIDIA GTX 1050 Ti', storage: '67 GB' },
      rec: { os: 'Windows 11 (64 bit)', cpu: 'AMD Ryzen 5 3600 / Intel Core i7 8700', ram: '16 GB RAM', gpu: 'AMD Radeon RX 5700 / NVIDIA GTX 1070', storage: '67 GB SSD' }
    }
  },
  // --- GAMES UNDER ₹499 ---
  {
    id: 'witcher-3',
    title: 'The Witcher 3: Wild Hunt',
    subtitle: 'Complete Next-Gen Edition',
    developer: 'CD PROJEKT RED',
    publisher: 'CD PROJEKT RED',
    releaseDate: 'Dec 14, 2022',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'PS5', 'Xbox Series X/S', 'Nintendo Switch'],
    genre: 'RPG',
    tags: ['Under 499', 'Top Rated', 'Best Seller'],
    price: 399,
    originalPrice: 1999,
    rating: 4.9,
    metacritic: 94,
    stock: 999,
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=80',
    accent: 'from-slate-600 to-red-900',
    description: 'Become a professional monster slayer and embark on an adventure of epic proportions! Includes Hearts of Stone and Blood and Wine expansions.',
    editions: [
      { name: 'Complete Edition GOG/Steam Key', priceDelta: 0, format: 'Digital Key', perks: 'Base Game + Both Expansions + 16 Free DLCs' }
    ],
    sysReq: {
      min: { os: 'Windows 10 64-bit', cpu: 'Intel CPU Core i5-2500K', ram: '6 GB RAM', gpu: 'Nvidia GPU GeForce GTX 660', storage: '50 GB' },
      rec: { os: 'Windows 11 64-bit', cpu: 'Intel Core i7-7400 / Ryzen 5 1600', ram: '8 GB RAM', gpu: 'Nvidia RTX 2060 / Radeon RX 5700', storage: '50 GB SSD' }
    }
  },
  {
    id: 'hollow-knight',
    title: 'Hollow Knight: Voidheart Edition',
    subtitle: 'Critically Acclaimed Metroidvania',
    developer: 'Team Cherry',
    publisher: 'Team Cherry',
    releaseDate: 'Feb 24, 2017',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'Nintendo Switch', 'PS4', 'Xbox One'],
    genre: 'Adventure',
    tags: ['Under 499', 'Top Rated'],
    price: 349,
    originalPrice: 699,
    rating: 4.9,
    metacritic: 90,
    stock: 999,
    image: 'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?auto=format&fit=crop&w=900&q=80',
    accent: 'from-indigo-600 to-slate-900',
    description: 'Forge your own path in Hollow Knight! An epic action adventure through a vast ruined kingdom of insects and heroes.',
    editions: [
      { name: 'Steam Global Key', priceDelta: 0, format: 'Digital Key', perks: 'Includes all 4 Free Content Packs' }
    ],
    sysReq: {
      min: { os: 'Windows 10', cpu: 'Intel Core 2 Duo E5200', ram: '4 GB RAM', gpu: 'GeForce 9800GTX+ (1GB)', storage: '9 GB' },
      rec: { os: 'Windows 11', cpu: 'Intel Core i5', ram: '8 GB RAM', gpu: 'GeForce GTX 560', storage: '9 GB' }
    }
  },
  {
    id: 'batman-arkham',
    title: 'Batman: Arkham Collection',
    subtitle: 'Asylum + City + Knight',
    developer: 'Rocksteady Studios',
    publisher: 'Warner Bros. Games',
    releaseDate: 'Nov 27, 2018',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'PS4', 'Xbox One'],
    genre: 'Action',
    tags: ['Under 499', 'Best Seller'],
    price: 299,
    originalPrice: 2029,
    rating: 4.8,
    metacritic: 91,
    stock: 999,
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=900&q=80',
    accent: 'from-blue-700 to-slate-950',
    description: 'All three definitive Rocksteady Arkham titles in one complete bundle with all post-launch season pass content.',
    editions: [
      { name: 'Trilogy Steam Key', priceDelta: 0, format: 'Digital Key', perks: '3 Full Games + Knight Season Pass' }
    ],
    sysReq: {
      min: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-750', ram: '6 GB RAM', gpu: 'NVIDIA GeForce GTX 660', storage: '65 GB' },
      rec: { os: 'Windows 11 64-bit', cpu: 'Intel Core i7-3770', ram: '8 GB RAM', gpu: 'NVIDIA GeForce GTX 760', storage: '65 GB' }
    }
  },
  {
    id: 'doom-eternal',
    title: 'DOOM Eternal',
    subtitle: 'Rip & Tear Slayer Edition',
    developer: 'id Software',
    publisher: 'Bethesda Softworks',
    releaseDate: 'Mar 20, 2020',
    status: 'IN_STOCK',
    format: 'Digital Key',
    platforms: ['PC', 'PS5', 'Xbox Series X/S', 'Nintendo Switch'],
    genre: 'FPS',
    tags: ['Under 499'],
    price: 449,
    originalPrice: 1799,
    rating: 4.8,
    metacritic: 88,
    stock: 450,
    image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=900&q=80',
    accent: 'from-red-600 to-orange-700',
    description: 'Hell’s armies have invaded Earth. Become the Slayer in an epic single-player campaign to conquer demons across dimensions.',
    editions: [
      { name: 'Standard Steam Key', priceDelta: 0, format: 'Digital Key', perks: 'Base Campaign + Battlemode' }
    ],
    sysReq: {
      min: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5 @ 3.3 GHz', ram: '8 GB RAM', gpu: 'GTX 1050Ti (4GB)', storage: '80 GB' },
      rec: { os: 'Windows 11 64-bit', cpu: 'Intel Core i7-6700K', ram: '8 GB RAM', gpu: 'GTX 1080 / RTX 2060', storage: '80 GB SSD' }
    }
  },
  // --- GAMING ACCESSORIES ---
  {
    id: 'dualsense-edge',
    title: 'Sony DualSense Edge™ Wireless Controller',
    subtitle: 'Pro PS5 & PC Customizable Controller',
    developer: 'PlayStation Hardware',
    publisher: 'Sony Interactive',
    releaseDate: 'Available Now',
    status: 'IN_STOCK',
    format: 'Accessory',
    platforms: ['PS5', 'PC'],
    genre: 'Accessory',
    tags: ['Accessory'],
    price: 18990,
    originalPrice: 19990,
    rating: 4.8,
    metacritic: 90,
    stock: 24,
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=900&q=80',
    accent: 'from-blue-500 to-indigo-700',
    description: 'Built for high performance and personalization, the DualSense Edge wireless controller invites you to craft your own unique gaming experience with replaceable stick modules and back buttons.',
    editions: [
      { name: 'Midnight White + Carrying Case', priceDelta: 0, format: 'Accessory', perks: 'Braided USB-C Cable + 2 Standard/High/Low Dome Caps + Back Paddles' }
    ],
    sysReq: {
      min: { os: 'PS5 System Software / Windows 10+', cpu: 'USB-C or Bluetooth 5.1', ram: 'N/A', gpu: 'PlayStation Accessories App Supported', storage: 'N/A' },
      rec: { os: 'PS5 Pro / Windows 11', cpu: 'Wired Low-Latency 1000Hz Polling', ram: 'N/A', gpu: 'Full Haptic & Adaptive Trigger Support', storage: 'N/A' }
    }
  },
  {
    id: 'logitech-gpro-x2',
    title: 'Logitech G PRO X SUPERLIGHT 2',
    subtitle: '60g LIGHTSPEED Wireless Esports Mouse',
    developer: 'Logitech G',
    publisher: 'Logitech',
    releaseDate: 'Available Now',
    status: 'IN_STOCK',
    format: 'Accessory',
    platforms: ['PC'],
    genre: 'Accessory',
    tags: ['Accessory'],
    price: 14495,
    originalPrice: 16995,
    rating: 4.9,
    metacritic: 94,
    stock: 31,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80',
    accent: 'from-cyan-400 to-blue-600',
    description: 'The next evolution of our championship-winning pro gaming mouse. Featuring HERO 2 sensor with 32,000 DPI, 4KHz polling rate, and LIGHTFORCE hybrid optical-mechanical switches.',
    editions: [
      { name: 'Obsidian Black (60g)', priceDelta: 0, format: 'Accessory', perks: 'USB LIGHTSPEED Adapter + PTFE Zero-Additive Feet' }
    ],
    sysReq: {
      min: { os: 'Windows 10 / macOS 11+', cpu: 'USB 2.0 Port', ram: 'N/A', gpu: 'Logitech G HUB Optional', storage: '50 MB' },
      rec: { os: 'Windows 11', cpu: 'USB 3.0 Direct Port for 4000Hz Polling', ram: 'N/A', gpu: 'Logitech G HUB', storage: '50 MB' }
    }
  },
  {
    id: 'razer-blackshark-v2',
    title: 'Razer BlackShark V2 Pro (2024)',
    subtitle: 'Wireless Esports Headset — TriForce Titanium 50mm',
    developer: 'Razer',
    publisher: 'Razer Inc.',
    releaseDate: 'Available Now',
    status: 'IN_STOCK',
    format: 'Accessory',
    platforms: ['PC', 'PS5', 'Xbox Series X/S'],
    genre: 'Accessory',
    tags: ['Accessory'],
    price: 16999,
    originalPrice: 19999,
    rating: 4.7,
    metacritic: 89,
    stock: 18,
    image: 'https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=900&q=80',
    accent: 'from-emerald-400 to-green-600',
    description: 'Pro-tuned FPS audio profiles, HyperClear Super Wideband Mic, and 70-hour battery life engineered with top esports athletes.',
    editions: [
      { name: 'Black Edition', priceDelta: 0, format: 'Accessory', perks: '2.4GHz HyperSpeed Dongle + Bluetooth 5.2' }
    ],
    sysReq: {
      min: { os: 'Windows 10 / PS5 / Switch', cpu: 'USB Type-A / Bluetooth', ram: 'N/A', gpu: 'THX Spatial Audio (Windows)', storage: 'N/A' },
      rec: { os: 'Windows 11', cpu: 'Razer Synapse 4', ram: 'N/A', gpu: 'THX Spatial Audio Enabled', storage: '100 MB' }
    }
  },
  {
    id: 'meta-quest-3',
    title: 'Meta Quest 3 (512GB) Mixed Reality VR',
    subtitle: 'Includes Batman: Arkham Shadow',
    developer: 'Reality Labs',
    publisher: 'Meta',
    releaseDate: 'Available Now',
    status: 'IN_STOCK',
    format: 'Accessory',
    platforms: ['PC'],
    genre: 'Accessory',
    tags: ['Accessory'],
    price: 52999,
    originalPrice: 56999,
    rating: 4.8,
    metacritic: 91,
    stock: 9,
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=900&q=80',
    accent: 'from-purple-500 to-indigo-700',
    description: 'Transform your home into an exciting new playground with 4K+ Infinite Display, Snapdragon XR2 Gen 2, and Touch Plus controllers.',
    editions: [
      { name: '512GB Standalone + PC Link Ready', priceDelta: 0, format: 'Accessory', perks: '2 Touch Plus Controllers + Power Adapter' }
    ],
    sysReq: {
      min: { os: 'Standalone Horizon OS (No PC Required)', cpu: 'Snapdragon XR2 Gen 2', ram: '8 GB', gpu: 'Adreno 740', storage: '512 GB' },
      rec: { os: 'Optional PCVR via AirLink / Link Cable', cpu: 'Intel i5-12400 / Ryzen 5 5600', ram: '16 GB RAM', gpu: 'NVIDIA RTX 3070+', storage: 'Wi-Fi 6E Router' }
    }
  },
  // --- DIGITAL GIFT CARDS ---
  {
    id: 'psn-gift-2500',
    title: 'PlayStation™Store Wallet Top-Up ₹2,500',
    subtitle: 'Instant 12-Digit India PSN Voucher',
    developer: 'Sony Interactive',
    publisher: 'PlayStation India',
    releaseDate: 'Instant Delivery',
    status: 'IN_STOCK',
    format: 'Gift Card',
    platforms: ['PS5', 'PS4'],
    genre: 'Gift Card',
    tags: ['Gift Card'],
    price: 2500,
    originalPrice: 2500,
    rating: 5.0,
    metacritic: 99,
    stock: 999,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=900&q=80',
    accent: 'from-blue-600 to-indigo-900',
    description: 'Top up your Indian PlayStation Network wallet instantly without a credit card. Redeemable on PS5 and PS4 for games, add-ons, and PS Plus memberships.',
    editions: [
      { name: '₹2,500 INR Wallet Code', priceDelta: 0, format: 'Gift Card', perks: 'Instant Email & Digital Library Delivery' }
    ],
    sysReq: {
      min: { os: 'Indian PSN Account Required', cpu: 'PS5 / PS4 / Web Browser', ram: 'N/A', gpu: 'N/A', storage: 'N/A' },
      rec: { os: 'Instant Activation', cpu: 'Redeem via PS Store -> Redeem Codes', ram: 'N/A', gpu: 'N/A', storage: 'N/A' }
    }
  },
  {
    id: 'steam-wallet-1000',
    title: 'Steam Wallet Digital Gift Card ₹1,000',
    subtitle: 'Instant Steam INR Code',
    developer: 'Valve Corporation',
    publisher: 'Steam',
    releaseDate: 'Instant Delivery',
    status: 'IN_STOCK',
    format: 'Gift Card',
    platforms: ['PC'],
    genre: 'Gift Card',
    tags: ['Gift Card'],
    price: 1000,
    originalPrice: 1000,
    rating: 5.0,
    metacritic: 99,
    stock: 999,
    image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=900&q=80',
    accent: 'from-sky-500 to-slate-800',
    description: 'Add ₹1,000 directly to your Steam Wallet to purchase thousands of PC games, in-game items, and software on Steam.',
    editions: [
      { name: '₹1,000 INR Steam Code', priceDelta: 0, format: 'Gift Card', perks: 'Zero Fees • Instant Key Reveal' }
    ],
    sysReq: {
      min: { os: 'Steam Account (India Region)', cpu: 'Windows / macOS / Steam Deck', ram: 'N/A', gpu: 'N/A', storage: 'N/A' },
      rec: { os: 'Instant Activation', cpu: 'Steam -> Games -> Redeem a Steam Wallet Code', ram: 'N/A', gpu: 'N/A', storage: 'N/A' }
    }
  },
  {
    id: 'xbox-gamepass-3m',
    title: 'Xbox Game Pass Ultimate — 3 Months',
    subtitle: 'PC + Console + EA Play + Cloud',
    developer: 'Microsoft Gaming',
    publisher: 'Xbox',
    releaseDate: 'Instant Delivery',
    status: 'IN_STOCK',
    format: 'Gift Card',
    platforms: ['PC', 'Xbox Series X/S', 'Xbox One'],
    genre: 'Gift Card',
    tags: ['Gift Card'],
    price: 1649,
    originalPrice: 2097,
    rating: 4.9,
    metacritic: 96,
    stock: 500,
    image: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=900&q=80',
    accent: 'from-green-500 to-emerald-800',
    description: 'Play hundreds of high-quality games on console, PC, and cloud. Includes Day-One Xbox Game Studios releases and EA Play membership.',
    editions: [
      { name: '3 Months Digital 25-Char Code', priceDelta: 0, format: 'Gift Card', perks: 'Stackable up to 36 months • India Region' }
    ],
    sysReq: {
      min: { os: 'Windows 10/11 or Xbox Console', cpu: 'Microsoft India Account', ram: 'N/A', gpu: 'N/A', storage: 'N/A' },
      rec: { os: 'Instant Activation', cpu: 'Redeem at redeem.microsoft.com', ram: 'N/A', gpu: 'N/A', storage: 'N/A' }
    }
  }
];

const INITIAL_COUPONS = [
  { code: 'NEXUS10', type: 'PERCENT', value: 10, minOrder: 500, platformFilter: null, desc: '10% OFF sitewide on orders above ₹500', active: true },
  { code: 'WELCOME500', type: 'FLAT', value: 500, minOrder: 2000, platformFilter: null, desc: 'Flat ₹500 OFF on orders above ₹2,000', active: true },
  { code: 'PCGAMER15', type: 'PERCENT', value: 15, minOrder: 999, platformFilter: 'PC', desc: '15% OFF on PC games & PC accessories', active: true }
];

const TRENDING_SEARCHES = ['GTA VI', 'Black Myth: Wukong', 'Cyberpunk 2077', 'Elden Ring', 'Under ₹499', 'PS5', 'DualSense'];

// Helper: Format Indian Rupees cleanly
const formatINR = (amount) => {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
};

// Helper: Generate realistic digital activation key
const generateActivationKey = (prefix = 'NXV') => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const seg = () => Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `${prefix}-${seg()}-${seg()}-${seg()}`;
};

// ============================================================================
// 2. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // --- Persistent State ---
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('nxv_products_v1');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch { return INITIAL_PRODUCTS; }
  });

  const [coupons, setCoupons] = useState(() => {
    try {
      const saved = localStorage.getItem('nxv_coupons_v1');
      return saved ? JSON.parse(saved) : INITIAL_COUPONS;
    } catch { return INITIAL_COUPONS; }
  });

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('nxv_cart_v1');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('nxv_wishlist_v1');
      return saved ? JSON.parse(saved) : ['black-myth-wukong', 'gta-vi'];
    } catch { return []; }
  });

  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try {
      const saved = localStorage.getItem('nxv_recent_v1');
      return saved ? JSON.parse(saved) : ['cyberpunk-2077', 'elden-ring-sote', 'ghost-of-tsushima'];
    } catch { return []; }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('nxv_user_v1');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('nxv_orders_v1');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('nxv_reviews_v1');
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });

  // --- Navigation & UI State ---
  const [activePage, setActivePage] = useState('HOME'); // HOME, CATALOGUE, PRODUCT, CHECKOUT, ACCOUNT, WISHLIST, DEALS, ADMIN, INFO
  const [infoSubpage, setInfoSubpage] = useState('SUPPORT'); // SUPPORT, CONTACT, ABOUT, TERMS, PRIVACY, REFUND, STACK
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [selectedEditionIdx, setSelectedEditionIdx] = useState(0);
  const [selectedPlatformChoice, setSelectedPlatformChoice] = useState('');

  // Catalogue Filters & Sort
  const [filterPlatform, setFilterPlatform] = useState('ALL');
  const [filterGenre, setFilterGenre] = useState('ALL');
  const [filterPriceTier, setFilterPriceTier] = useState('ALL');
  const [filterFormat, setFilterFormat] = useState('ALL');
  const [filterMinRating, setFilterMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('POPULARITY');

  // Search & Modals
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [compareIds, setCompareIds] = useState(['black-myth-wukong', 'elden-ring-sote']);
  const [compareOpen, setCompareOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Cart Coupon
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  // Admin Security
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState('');

  // Hero Carousel
  const [heroIndex, setHeroIndex] = useState(0);

  // Sync localStorage
  useEffect(() => { localStorage.setItem('nxv_products_v1', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('nxv_coupons_v1', JSON.stringify(coupons)); }, [coupons]);
  useEffect(() => { localStorage.setItem('nxv_cart_v1', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('nxv_wishlist_v1', JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem('nxv_recent_v1', JSON.stringify(recentlyViewed)); }, [recentlyViewed]);
  useEffect(() => { localStorage.setItem('nxv_user_v1', JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem('nxv_orders_v1', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('nxv_reviews_v1', JSON.stringify(reviews)); }, [reviews]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2900 ? null : prev));
    }, 3000);
  };

  // Hero auto-rotation
  const heroGames = useMemo(() => products.filter((p) => p.featuredHero), [products]);
  useEffect(() => {
    if (activePage !== 'HOME' || heroGames.length <= 1) return;
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroGames.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [activePage, heroGames.length]);

  // ============================================================================
  // 3. CART CALCULATIONS & ACTIONS
  // ============================================================================
  const addToCart = (product, editionIdx = 0, platformChoice = null) => {
    if (product.stock <= 0) {
      showToast('This item is currently out of stock.', 'error');
      return;
    }
    const edition = product.editions?.[editionIdx] || { name: 'Standard Edition', priceDelta: 0, format: product.format };
    const platform = platformChoice || product.platforms[0];
    const unitPrice = product.price + (edition.priceDelta || 0);
    const cartKey = `${product.id}__${editionIdx}__${platform}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        if (existing.qty >= product.stock) {
          showToast(`Maximum available stock (${product.stock}) reached.`, 'error');
          return prev;
        }
        return prev.map((item) => item.cartKey === cartKey ? { ...item, qty: item.qty + 1 } : item);
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          title: product.title,
          editionName: edition.name,
          platform,
          format: edition.format || product.format,
          unitPrice,
          image: product.image,
          qty: 1,
          maxStock: product.stock
        }
      ];
    });
    showToast(`Added "${product.title}" to cart`);
  };

  const updateCartQty = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.cartKey !== cartKey) return item;
          const nextQty = item.qty + delta;
          if (nextQty <= 0) return null;
          if (nextQty > item.maxStock) {
            showToast(`Only ${item.maxStock} units available`, 'error');
            return item;
          }
          return { ...item, qty: nextQty };
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
    showToast('Item removed from cart');
  };

  const cartTotals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const hasPhysical = cart.some((item) => item.format === 'Physical Disc' || item.format === 'Accessory');
    const physicalSubtotal = cart
      .filter((item) => item.format === 'Physical Disc' || item.format === 'Accessory')
      .reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

    let discount = 0;
    if (appliedCoupon && subtotal >= appliedCoupon.minOrder) {
      if (appliedCoupon.platformFilter) {
        const eligibleSum = cart
          .filter((item) => item.platform === appliedCoupon.platformFilter)
          .reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
        discount = appliedCoupon.type === 'PERCENT'
          ? Math.round((eligibleSum * appliedCoupon.value) / 100)
          : Math.min(appliedCoupon.value, eligibleSum);
      } else {
        discount = appliedCoupon.type === 'PERCENT'
          ? Math.round((subtotal * appliedCoupon.value) / 100)
          : Math.min(appliedCoupon.value, subtotal);
      }
    }

    const discountedSubtotal = Math.max(0, subtotal - discount);
    const gst = Math.round(discountedSubtotal * 0.18);
    const shipping = !hasPhysical ? 0 : physicalSubtotal >= 1999 ? 0 : 99;
    const grandTotal = discountedSubtotal + gst + shipping;
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

    return { subtotal, discount, gst, shipping, grandTotal, totalItems, hasPhysical };
  }, [cart, appliedCoupon]);

  const handleApplyCoupon = (codeOverride = null) => {
    const code = (codeOverride || couponInput).trim().toUpperCase();
    setCouponError('');
    if (!code) return;
    const found = coupons.find((c) => c.code === code && c.active);
    if (!found) {
      setCouponError('Invalid or expired promo code.');
      return;
    }
    if (cartTotals.subtotal < found.minOrder) {
      setCouponError(`Minimum order of ${formatINR(found.minOrder)} required for ${found.code}.`);
      return;
    }
    if (found.platformFilter && !cart.some((i) => i.platform === found.platformFilter)) {
      setCouponError(`Code ${found.code} requires at least one ${found.platformFilter} product in cart.`);
      return;
    }
    setAppliedCoupon(found);
    setCouponInput(found.code);
    showToast(`Promo code ${found.code} applied!`);
  };

  // ============================================================================
  // 4. WISHLIST, COMPARE & NAVIGATION HELPERS
  // ============================================================================
  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'Removed from Wishlist' : 'Saved to Wishlist');
      return exists ? prev.filter((id) => id !== productId) : [productId, ...prev];
    });
  };

  const toggleCompare = (productId) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        showToast('You can compare up to 3 products at once.', 'error');
        return prev;
      }
      showToast('Added to Comparison Tray');
      return [...prev, productId];
    });
  };

  const openProductDetail = (productId) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;
    setSelectedProductId(productId);
    setSelectedEditionIdx(0);
    setSelectedPlatformChoice(prod.platforms[0]);
    setActivePage('PRODUCT');
    setSearchFocused(false);
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 8));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCatalogue = ({ platform = 'ALL', genre = 'ALL', priceTier = 'ALL', format = 'ALL' } = {}) => {
    setFilterPlatform(platform);
    setFilterGenre(genre);
    setFilterPriceTier(priceTier);
    setFilterFormat(format);
    setFilterMinRating(0);
    setActivePage('CATALOGUE');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ============================================================================
  // 5. SEARCH & FILTERING ENGINE
  // ============================================================================
  const searchSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.genre.toLowerCase().includes(q) ||
          p.developer.toLowerCase().includes(q) ||
          p.publisher.toLowerCase().includes(q) ||
          p.platforms.some((pl) => pl.toLowerCase().includes(q))
      )
      .slice(0, 6);
  }, [searchQuery, products]);

  const filteredCatalogue = useMemo(() => {
    let list = [...products];
    if (searchQuery.trim() && activePage === 'CATALOGUE') {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.genre.toLowerCase().includes(q) ||
          p.developer.toLowerCase().includes(q) ||
          p.platforms.some((pl) => pl.toLowerCase().includes(q))
      );
    }
    if (filterPlatform !== 'ALL') {
      list = list.filter((p) => p.platforms.includes(filterPlatform));
    }
    if (filterGenre !== 'ALL') {
      list = list.filter((p) => p.genre === filterGenre);
    }
    if (filterFormat !== 'ALL') {
      list = list.filter((p) => p.format === filterFormat);
    }
    if (filterMinRating > 0) {
      list = list.filter((p) => p.rating >= filterMinRating);
    }
    if (filterPriceTier !== 'ALL') {
      list = list.filter((p) => {
        if (filterPriceTier === 'UNDER_499') return p.price <= 499;
        if (filterPriceTier === '500_999') return p.price >= 500 && p.price <= 999;
        if (filterPriceTier === '1000_1999') return p.price >= 1000 && p.price <= 1999;
        if (filterPriceTier === '2000_4999') return p.price >= 2000 && p.price <= 4999;
        if (filterPriceTier === 'ABOVE_5000') return p.price >= 5000;
        return true;
      });
    }

    switch (sortBy) {
      case 'PRICE_ASC':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'PRICE_DESC':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'RATING':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'DISCOUNT':
        list.sort((a, b) => {
          const discA = a.originalPrice > a.price ? (a.originalPrice - a.price) / a.originalPrice : 0;
          const discB = b.originalPrice > b.price ? (b.originalPrice - b.price) / b.originalPrice : 0;
          return discB - discA;
        });
        break;
      case 'NEWEST':
        list.sort((a, b) => (b.tags?.includes('New Release') || b.status === 'PRE_ORDER' ? 1 : -1));
        break;
      default:
        break;
    }
    return list;
  }, [products, searchQuery, activePage, filterPlatform, filterGenre, filterPriceTier, filterFormat, filterMinRating, sortBy]);

  // ============================================================================
  // 6. REUSABLE PRODUCT CARD COMPONENT
  // ============================================================================
  const ProductCard = ({ product, compact = false }) => {
    const discountPct =
      product.originalPrice > product.price
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;
    const isWishlisted = wishlist.includes(product.id);
    const isCompared = compareIds.includes(product.id);

    return (
      <div className="group relative flex flex-col bg-[#0f111a]/90 backdrop-blur-md border border-white/10 hover:border-purple-500/60 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_35px_-10px_rgba(168,85,247,0.35)]">
        {/* Artwork Header */}
        <div
          onClick={() => openProductDetail(product.id)}
          className={`relative ${compact ? 'h-40' : 'h-48'} w-full overflow-hidden cursor-pointer bg-[#141829]`}
        >
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
          <div className={`absolute inset-0 bg-gradient-to-t from-[#0f111a] via-[#0f111a]/30 to-transparent`} />
          <div className={`absolute inset-0 bg-gradient-to-br ${product.accent} opacity-20 mix-blend-overlay`} />

          {/* Top Left Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {product.status === 'PRE_ORDER' && (
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-amber-500 text-black shadow-lg">
                Pre-Order
              </span>
            )}
            {product.stock === 0 && (
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-red-600 text-white">
                Out of Stock
              </span>
            )}
            <span
              className={`px-2 py-0.5 text-[10px] font-semibold rounded-md backdrop-blur-md border ${
                product.format === 'Physical Disc' || product.format === 'Accessory'
                  ? 'bg-blue-950/80 text-blue-300 border-blue-500/30'
                  : 'bg-emerald-950/80 text-emerald-300 border-emerald-500/30'
              }`}
            >
              {product.format}
            </span>
          </div>

          {/* Top Right Action Icons */}
          <div className="absolute top-3 right-3 flex flex-col gap-1.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(product.id);
              }}
              title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
              className={`p-2 rounded-lg backdrop-blur-md border transition ${
                isWishlisted
                  ? 'bg-pink-600/90 border-pink-400 text-white'
                  : 'bg-black/60 border-white/15 text-gray-300 hover:text-white hover:border-purple-400'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleCompare(product.id);
              }}
              title="Compare Specs"
              className={`p-2 rounded-lg backdrop-blur-md border transition ${
                isCompared
                  ? 'bg-cyan-600/90 border-cyan-400 text-white'
                  : 'bg-black/60 border-white/15 text-gray-300 hover:text-white hover:border-cyan-400'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Bottom Platform Pills */}
          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
            <div className="flex flex-wrap gap-1">
              {product.platforms.slice(0, 3).map((pl) => (
                <span
                  key={pl}
                  className="px-1.5 py-0.5 text-[10px] font-medium bg-black/75 text-gray-200 rounded border border-white/10"
                >
                  {pl}
                </span>
              ))}
              {product.platforms.length > 3 && (
                <span className="px-1.5 py-0.5 text-[10px] bg-black/75 text-gray-400 rounded">
                  +{product.platforms.length - 3}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 bg-black/80 px-2 py-0.5 rounded text-xs font-semibold text-amber-400 border border-amber-500/20">
              <Star className="w-3 h-3 fill-amber-400" />
              <span>{product.rating}</span>
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="flex flex-col flex-1 p-4">
          <div className="flex items-center justify-between text-[11px] text-gray-400 mb-1">
            <span className="uppercase tracking-wider font-semibold text-purple-400">{product.genre}</span>
            <span>{product.publisher}</span>
          </div>

          <h3
            onClick={() => openProductDetail(product.id)}
            className="text-base font-bold text-white group-hover:text-purple-300 transition cursor-pointer line-clamp-1"
          >
            {product.title}
          </h3>
          <p className="text-xs text-gray-400 line-clamp-1 mt-0.5 mb-3">{product.subtitle}</p>

          {/* Pricing Row */}
          <div className="mt-auto pt-3 border-t border-white/10 flex items-center justify-between gap-2">
            <div>
              {discountPct > 0 ? (
                <div className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 text-[11px] font-extrabold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded">
                    -{discountPct}%
                  </span>
                  <span className="text-xs text-gray-500 line-through">{formatINR(product.originalPrice)}</span>
                </div>
              ) : (
                <span className="text-[11px] text-gray-400 block">
                  {product.status === 'PRE_ORDER' ? `Releases ${product.releaseDate}` : 'Official Edition'}
                </span>
              )}
              <div className="text-lg font-extrabold text-white tracking-tight">{formatINR(product.price)}</div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => openProductDetail(product.id)}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-gray-200 border border-white/10 transition"
                title="View Details"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                onClick={() => addToCart(product, 0)}
                disabled={product.stock === 0}
                className="px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-purple-900/30 transition"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>{product.status === 'PRE_ORDER' ? 'Pre-Order' : 'Add'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 7. HEADER & NAVIGATION BAR
  // ============================================================================
  const renderNavbar = () => (
    <header className="sticky top-0 z-40 bg-[#07080d]/90 backdrop-blur-xl border-b border-white/10">
      {/* Top Utility Bar */}
      <div className="bg-gradient-to-r from-purple-950/60 via-[#141829] to-blue-950/60 border-b border-white/5 text-[11px] text-gray-300 px-4 py-1.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <Zap className="w-3 h-3" /> Instant Digital Key Delivery 24×7
            </span>
            <span className="hidden sm:inline text-gray-400">|</span>
            <span className="hidden sm:inline">
              Use Code <strong className="text-purple-300 font-mono">NEXUS10</strong> for 10% OFF
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => { setInfoSubpage('SUPPORT'); setActivePage('INFO'); }}
              className="hover:text-white transition"
            >
              24/7 Support & FAQ
            </button>
            <button
              onClick={() => { setInfoSubpage('STACK'); setActivePage('INFO'); }}
              className="hover:text-cyan-400 transition flex items-center gap-1"
            >
              <Terminal className="w-3 h-3" /> Architecture & API Setup
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-gray-200"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setActivePage('HOME')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 via-blue-600 to-emerald-500 p-0.5 shadow-lg shadow-purple-600/30">
              <div className="w-full h-full bg-[#07080d] rounded-[10px] flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-purple-400 group-hover:scale-110 transition" />
              </div>
            </div>
            <div>
              <span className="text-lg sm:text-xl font-black tracking-wider bg-gradient-to-r from-white via-purple-200 to-cyan-300 bg-clip-text text-transparent block leading-none">
                NEXUS VAULT
              </span>
              <span className="text-[10px] tracking-[0.22em] text-purple-400 font-semibold uppercase">
                Digital & Hardware Store
              </span>
            </div>
          </button>
        </div>

        {/* Search Bar with Live Autocomplete */}
        <div className="relative flex-1 max-w-xl hidden md:block">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setActivePage('CATALOGUE');
                  setSearchFocused(false);
                }
              }}
              placeholder="Search games, PS5, PC keys, genres, accessories..."
              className="w-full bg-[#141829] border border-white/10 focus:border-purple-500 rounded-xl pl-10 pr-20 py-2.5 text-sm text-white placeholder-gray-400 outline-none transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-14 text-gray-400 hover:text-white p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              onClick={() => setActivePage('CATALOGUE')}
              className="absolute right-1.5 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-bold text-white transition"
            >
              Search
            </button>
          </div>

          {/* Search Autocomplete Dropdown */}
          {searchFocused && (
            <div className="absolute left-0 right-0 mt-2 bg-[#0f111a] border border-purple-500/30 rounded-2xl shadow-2xl overflow-hidden z-50">
              {searchQuery.trim() === '' ? (
                <div className="p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2.5 flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-orange-400" /> Trending Searches
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {TRENDING_SEARCHES.map((term) => (
                      <button
                        key={term}
                        onMouseDown={() => {
                          if (term === 'Under ₹499') {
                            navigateToCatalogue({ priceTier: 'UNDER_499' });
                          } else if (term === 'PS5') {
                            navigateToCatalogue({ platform: 'PS5' });
                          } else {
                            setSearchQuery(term);
                            setActivePage('CATALOGUE');
                          }
                        }}
                        className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-purple-600/30 border border-white/10 text-xs text-gray-200 transition"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : searchSuggestions.length > 0 ? (
                <div className="divide-y divide-white/5">
                  {searchSuggestions.map((item) => (
                    <button
                      key={item.id}
                      onMouseDown={() => openProductDetail(item.id)}
                      className="w-full flex items-center gap-3 p-3 hover:bg-white/5 text-left transition"
                    >
                      <img src={item.image} alt={item.title} className="w-12 h-12 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold text-white truncate">{item.title}</div>
                        <div className="text-xs text-gray-400">
                          {item.platforms.join(' • ')} • <span className="text-purple-400">{item.genre}</span>
                        </div>
                      </div>
                      <div className="text-sm font-extrabold text-emerald-400">{formatINR(item.price)}</div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-sm text-gray-400">
                  No exact matches found for "{searchQuery}". Press Enter to browse catalogue.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center gap-2">
          {/* Compare Drawer Button */}
          <button
            onClick={() => setCompareOpen(true)}
            title="Compare Games"
            className="relative p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 transition hidden sm:flex items-center gap-1.5"
          >
            <Scale className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-semibold hidden xl:inline">Compare</span>
            {compareIds.length > 0 && (
              <span className="px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-cyan-500 text-black">
                {compareIds.length}
              </span>
            )}
          </button>

          {/* Wishlist Button */}
          <button
            onClick={() => setActivePage('WISHLIST')}
            title="Wishlist"
            className={`relative p-2.5 rounded-xl border transition ${
              activePage === 'WISHLIST'
                ? 'bg-pink-600/20 border-pink-500 text-pink-300'
                : 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-200'
            }`}
          >
            <Heart className="w-4 h-4 text-pink-400" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-pink-600 text-white text-[10px] font-bold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Shopping Cart Button */}
          <button
            onClick={() => setCartOpen(true)}
            title="Shopping Cart"
            className="relative p-2.5 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 text-white transition flex items-center gap-2"
          >
            <ShoppingCart className="w-4 h-4 text-purple-300" />
            <span className="text-xs font-bold hidden sm:inline">{formatINR(cartTotals.subtotal)}</span>
            <span className="px-1.5 py-0.5 rounded-full bg-purple-500 text-white text-[10px] font-extrabold">
              {cartTotals.totalItems}
            </span>
          </button>

          {/* User Account / Orders */}
          {user ? (
            <button
              onClick={() => setActivePage('ACCOUNT')}
              className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 transition ${
                activePage === 'ACCOUNT'
                  ? 'bg-blue-600/30 border-blue-400 text-white'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-200'
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-[11px] font-black text-white">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span className="hidden xl:inline max-w-[90px] truncate">{user.name.split(' ')[0]}</span>
            </button>
          ) : (
            <button
              onClick={() => setAuthModalOpen(true)}
              className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white flex items-center gap-1.5 transition"
            >
              <User className="w-4 h-4 text-blue-400" />
              <span className="hidden sm:inline">Sign In</span>
            </button>
          )}

          {/* Admin Dashboard Trigger */}
          <button
            onClick={() => setActivePage('ADMIN')}
            title="Admin Dashboard"
            className={`p-2.5 rounded-xl border transition ${
              activePage === 'ADMIN'
                ? 'bg-emerald-600/30 border-emerald-400 text-emerald-300'
                : 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-400 hover:text-emerald-300'
            }`}
          >
            <Shield className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Secondary Category Navigation Strip (Desktop) */}
      <nav className="hidden lg:block border-t border-white/5 bg-[#0a0c14]">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between text-xs font-semibold text-gray-300">
          <div className="flex items-center gap-1">
            {[
              { label: 'Home', action: () => setActivePage('HOME'), active: activePage === 'HOME' },
              { label: 'All Games', action: () => navigateToCatalogue({}), active: activePage === 'CATALOGUE' && filterPlatform === 'ALL' && filterFormat === 'ALL' },
              { label: 'PC Games', action: () => navigateToCatalogue({ platform: 'PC' }), active: activePage === 'CATALOGUE' && filterPlatform === 'PC' },
              { label: 'PlayStation', action: () => navigateToCatalogue({ platform: 'PS5' }), active: activePage === 'CATALOGUE' && filterPlatform === 'PS5' },
              { label: 'Xbox', action: () => navigateToCatalogue({ platform: 'Xbox Series X/S' }), active: activePage === 'CATALOGUE' && filterPlatform === 'Xbox Series X/S' },
              { label: 'Nintendo', action: () => navigateToCatalogue({ platform: 'Nintendo Switch' }), active: activePage === 'CATALOGUE' && filterPlatform === 'Nintendo Switch' },
              { label: 'Accessories', action: () => navigateToCatalogue({ format: 'Accessory' }), active: activePage === 'CATALOGUE' && filterFormat === 'Accessory' },
              { label: 'Gift Cards', action: () => navigateToCatalogue({ format: 'Gift Card' }), active: activePage === 'CATALOGUE' && filterFormat === 'Gift Card' },
              { label: 'Deals & Offers', action: () => setActivePage('DEALS'), active: activePage === 'DEALS', highlight: true }
            ].map((tab) => (
              <button
                key={tab.label}
                onClick={tab.action}
                className={`px-3.5 py-2.5 transition border-b-2 ${
                  tab.active
                    ? 'border-purple-500 text-white bg-purple-500/10'
                    : tab.highlight
                    ? 'border-transparent text-emerald-400 hover:text-emerald-300'
                    : 'border-transparent hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setActivePage('ACCOUNT')}
              className="py-2 text-gray-400 hover:text-purple-300 transition flex items-center gap-1.5"
            >
              <Key className="w-3.5 h-3.5 text-purple-400" /> My Orders & Keys ({orders.length})
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0f111a] border-b border-white/10 px-4 py-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { setActivePage('CATALOGUE'); setMobileMenuOpen(false); } }}
              placeholder="Search games, platforms..."
              className="w-full bg-[#141829] border border-white/10 rounded-xl pl-9 pr-4 py-2 text-sm text-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <button onClick={() => { setActivePage('HOME'); setMobileMenuOpen(false); }} className="p-2.5 rounded-xl bg-white/5 text-left text-white">Home</button>
            <button onClick={() => navigateToCatalogue({})} className="p-2.5 rounded-xl bg-white/5 text-left text-white">All Games</button>
            <button onClick={() => navigateToCatalogue({ platform: 'PC' })} className="p-2.5 rounded-xl bg-white/5 text-left text-gray-200">PC Games</button>
            <button onClick={() => navigateToCatalogue({ platform: 'PS5' })} className="p-2.5 rounded-xl bg-white/5 text-left text-gray-200">PlayStation</button>
            <button onClick={() => navigateToCatalogue({ platform: 'Xbox Series X/S' })} className="p-2.5 rounded-xl bg-white/5 text-left text-gray-200">Xbox</button>
            <button onClick={() => navigateToCatalogue({ platform: 'Nintendo Switch' })} className="p-2.5 rounded-xl bg-white/5 text-left text-gray-200">Nintendo Switch</button>
            <button onClick={() => navigateToCatalogue({ format: 'Accessory' })} className="p-2.5 rounded-xl bg-white/5 text-left text-gray-200">Accessories</button>
            <button onClick={() => navigateToCatalogue({ format: 'Gift Card' })} className="p-2.5 rounded-xl bg-white/5 text-left text-gray-200">Gift Cards</button>
            <button onClick={() => { setActivePage('DEALS'); setMobileMenuOpen(false); }} className="p-2.5 rounded-xl bg-emerald-500/20 text-left text-emerald-300">Deals & Offers</button>
            <button onClick={() => { setActivePage('ACCOUNT'); setMobileMenuOpen(false); }} className="p-2.5 rounded-xl bg-purple-500/20 text-left text-purple-300">My Orders & Library</button>
          </div>
        </div>
      )}
    </header>
  );

  // ============================================================================
  // 8. HOMEPAGE VIEW
  // ============================================================================
  const renderHomepage = () => {
    const activeHero = heroGames[heroIndex] || heroGames[0];
    const trendingGames = products.filter((p) => p.tags?.includes('Trending'));
    const under499Games = products.filter((p) => p.price <= 499);
    const accessories = products.filter((p) => p.format === 'Accessory');
    const giftCards = products.filter((p) => p.format === 'Gift Card');
    const recentProducts = recentlyViewed.map((id) => products.find((p) => p.id === id)).filter(Boolean);

    return (
      <div className="space-y-14 pb-16">
        {/* HERO SHOWCASE */}
        {activeHero && (
          <section className="relative overflow-hidden border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 pt-6 pb-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Main Hero Stage */}
                <div className="lg:col-span-9 relative rounded-3xl overflow-hidden border border-white/15 min-h-[420px] sm:min-h-[480px] flex items-end shadow-2xl">
                  <img
                    src={activeHero.image}
                    alt={activeHero.title}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080d] via-[#07080d]/65 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#07080d]/95 via-[#07080d]/40 to-transparent" />

                  <div className="relative z-10 p-6 sm:p-10 max-w-2xl space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-600/30 border border-purple-400/40 backdrop-blur-md text-xs font-bold text-purple-200">
                      <Sparkles className="w-3.5 h-3.5 text-purple-300" />
                      <span>{activeHero.heroTagline}</span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                      {activeHero.title}
                    </h1>

                    <p className="text-sm sm:text-base text-gray-300 line-clamp-2">
                      {activeHero.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {activeHero.platforms.map((pl) => (
                        <span
                          key={pl}
                          className="px-2.5 py-1 rounded-lg bg-white/10 backdrop-blur-md text-xs font-semibold text-white border border-white/10"
                        >
                          {pl}
                        </span>
                      ))}
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
                        {activeHero.format}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <button
                        onClick={() => {
                          addToCart(activeHero, 0);
                          setCartOpen(true);
                        }}
                        className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-extrabold text-sm flex items-center gap-2 shadow-xl shadow-purple-600/30 transition"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span>
                          {activeHero.status === 'PRE_ORDER' ? 'Pre-Order Now' : 'Buy Now'} — {formatINR(activeHero.price)}
                        </span>
                      </button>
                      <button
                        onClick={() => openProductDetail(activeHero.id)}
                        className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white font-bold text-sm transition"
                      >
                        Explore Details
                      </button>
                      <button
                        onClick={() => toggleWishlist(activeHero.id)}
                        className="p-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white transition"
                        title="Save to Wishlist"
                      >
                        <Heart className={`w-4 h-4 ${wishlist.includes(activeHero.id) ? 'fill-pink-500 text-pink-500' : ''}`} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Side Hero Selector Rail (Epic Games Store Style) */}
                <div className="lg:col-span-3 flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
                  {heroGames.map((game, idx) => (
                    <button
                      key={game.id}
                      onClick={() => setHeroIndex(idx)}
                      className={`flex-shrink-0 w-60 lg:w-full flex items-center gap-3 p-3 rounded-2xl border text-left transition ${
                        idx === heroIndex
                          ? 'bg-[#141829] border-purple-500 shadow-lg shadow-purple-900/25'
                          : 'bg-[#0f111a]/70 border-white/5 hover:bg-[#141829]/70'
                      }`}
                    >
                      <img src={game.image} alt={game.title} className="w-12 h-14 rounded-xl object-cover flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-white line-clamp-2">{game.title}</div>
                        <div className="text-[11px] text-purple-400 font-semibold mt-1">{formatINR(game.price)}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* QUICK CATEGORY PILLS */}
        <section className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { title: 'PC Digital Keys', sub: 'Steam / Epic / GOG', icon: Monitor, color: 'from-purple-600/20 to-blue-600/20', action: () => navigateToCatalogue({ platform: 'PC' }) },
              { title: 'PlayStation 5', sub: 'Discs & PSN Keys', icon: Gamepad2, color: 'from-blue-600/20 to-cyan-600/20', action: () => navigateToCatalogue({ platform: 'PS5' }) },
              { title: 'Xbox Series X|S', sub: 'Game Pass & Keys', icon: Tv, color: 'from-emerald-600/20 to-green-600/20', action: () => navigateToCatalogue({ platform: 'Xbox Series X/S' }) },
              { title: 'Games Under ₹499', sub: 'Budget Blockbusters', icon: Tag, color: 'from-amber-600/20 to-orange-600/20', action: () => navigateToCatalogue({ priceTier: 'UNDER_499' }) },
              { title: 'Pro Gear & VR', sub: 'Controllers & Mice', icon: Cpu, color: 'from-pink-600/20 to-rose-600/20', action: () => navigateToCatalogue({ format: 'Accessory' }) },
              { title: 'Wallet Gift Cards', sub: 'Instant Top-Ups', icon: Gift, color: 'from-indigo-600/20 to-violet-600/20', action: () => navigateToCatalogue({ format: 'Gift Card' }) }
            ].map((cat) => (
              <button
                key={cat.title}
                onClick={cat.action}
                className={`p-4 rounded-2xl bg-gradient-to-br ${cat.color} border border-white/10 hover:border-purple-400/50 text-left transition group`}
              >
                <cat.icon className="w-6 h-6 text-white mb-2.5 group-hover:scale-110 transition" />
                <div className="text-sm font-bold text-white">{cat.title}</div>
                <div className="text-[11px] text-gray-400">{cat.sub}</div>
              </button>
            ))}
          </div>
        </section>

        {/* TRENDING AAA GAMES GRID */}
        <section className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 text-purple-400 text-xs font-bold uppercase tracking-wider mb-1">
                <Flame className="w-4 h-4 text-orange-400" /> Most Popular Across India
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">Trending Blockbusters</h2>
            </div>
            <button
              onClick={() => navigateToCatalogue({})}
              className="text-xs sm:text-sm font-bold text-purple-400 hover:text-purple-300 flex items-center gap-1"
            >
              View All {products.length} Products <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingGames.map((game) => (
              <ProductCard key={game.id} product={game} />
            ))}
          </div>
        </section>

        {/* GAMES UNDER ₹499 SPOTLIGHT */}
        <section className="max-w-7xl mx-auto px-4">
          <div className="rounded-3xl bg-gradient-to-r from-[#141829] via-[#17122b] to-[#0f111a] border border-purple-500/20 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                  STEAL DEALS • INSTANT STEAM / GOG KEYS
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">Must-Play Games Under ₹499</h2>
              </div>
              <button
                onClick={() => navigateToCatalogue({ priceTier: 'UNDER_499' })}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white flex items-center gap-1.5"
              >
                Browse Budget Store <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {under499Games.map((game) => (
                <ProductCard key={game.id} product={game} compact />
              ))}
            </div>
          </div>
        </section>

        {/* GAMING ACCESSORIES & ESPSORTS GEAR */}
        <section className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-6">
            <div>
              <div className="text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1">
                Official Warranty • Insured Courier Delivery
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">Pro Gaming Hardware & VR</h2>
            </div>
            <button
              onClick={() => navigateToCatalogue({ format: 'Accessory' })}
              className="text-xs sm:text-sm font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              All Gear <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {accessories.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>

        {/* DIGITAL GIFT CARDS & SUBSCRIPTIONS */}
        <section className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-6">
            <div>
              <div className="text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
                Zero Processing Fee • Instant Code Reveal
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">Digital Gift Cards & Game Pass</h2>
            </div>
            <button
              onClick={() => navigateToCatalogue({ format: 'Gift Card' })}
              className="text-xs sm:text-sm font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
            >
              All Gift Cards <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {giftCards.map((card) => (
              <ProductCard key={card.id} product={card} />
            ))}
          </div>
        </section>

        {/* RECENTLY VIEWED STRIP */}
        {recentProducts.length > 0 && (
          <section className="max-w-7xl mx-auto px-4">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-400" /> Recently Viewed By You
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
              {recentProducts.slice(0, 6).map((item) => (
                <button
                  key={item.id}
                  onClick={() => openProductDetail(item.id)}
                  className="bg-[#0f111a] border border-white/10 hover:border-purple-500/50 rounded-xl p-2.5 text-left transition group"
                >
                  <img src={item.image} alt={item.title} className="w-full h-24 object-cover rounded-lg mb-2" />
                  <div className="text-xs font-bold text-white truncate group-hover:text-purple-300">{item.title}</div>
                  <div className="text-xs font-extrabold text-emerald-400 mt-0.5">{formatINR(item.price)}</div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  };

  // ============================================================================
  // 9. CATALOGUE PAGE WITH MULTI-FACET FILTERING & SORTING
  // ============================================================================
  const renderCatalogue = () => {
    const platforms = ['ALL', 'PC', 'PS5', 'PS4', 'Xbox Series X/S', 'Xbox One', 'Nintendo Switch'];
    const genres = ['ALL', 'Action', 'RPG', 'Open World', 'Sports', 'Racing', 'FPS', 'Horror', 'Adventure', 'Sandbox', 'Accessory', 'Gift Card'];
    const formats = ['ALL', 'Digital Key', 'Physical Disc', 'Accessory', 'Gift Card'];
    const priceTiers = [
      { id: 'ALL', label: 'All Prices' },
      { id: 'UNDER_499', label: 'Under ₹499' },
      { id: '500_999', label: '₹500 – ₹999' },
      { id: '1000_1999', label: '₹1,000 – ₹1,999' },
      { id: '2000_4999', label: '₹2,000 – ₹4,999' },
      { id: 'ABOVE_5000', label: 'Above ₹5,000' }
    ];

    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">Store Catalogue</h1>
            <p className="text-xs sm:text-sm text-gray-400">
              Showing {filteredCatalogue.length} verified products • Official Indian INR pricing
            </p>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#141829] border border-white/15 rounded-xl px-3.5 py-2.5 text-xs font-bold text-white outline-none focus:border-purple-500"
            >
              <option value="POPULARITY">Sort: Popularity</option>
              <option value="PRICE_ASC">Price: Low to High</option>
              <option value="PRICE_DESC">Price: High to Low</option>
              <option value="RATING">Best Rated</option>
              <option value="DISCOUNT">Biggest Discount</option>
              <option value="NEWEST">Newest & Pre-Orders</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-3 space-y-6 bg-[#0f111a] border border-white/10 rounded-2xl p-5 h-fit">
            <div className="flex items-center justify-between">
              <span className="text-sm font-extrabold text-white flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-purple-400" /> Filters
              </span>
              <button
                onClick={() => {
                  setFilterPlatform('ALL');
                  setFilterGenre('ALL');
                  setFilterPriceTier('ALL');
                  setFilterFormat('ALL');
                  setFilterMinRating(0);
                  setSearchQuery('');
                }}
                className="text-xs text-purple-400 hover:underline"
              >
                Reset All
              </button>
            </div>

            {/* Platform Filter */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">Platform</label>
              <div className="flex flex-wrap gap-1.5">
                {platforms.map((pl) => (
                  <button
                    key={pl}
                    onClick={() => setFilterPlatform(pl)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      filterPlatform === pl
                        ? 'bg-purple-600 border-purple-400 text-white'
                        : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                    }`}
                  >
                    {pl}
                  </button>
                ))}
              </div>
            </div>

            {/* Delivery Format */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">Product Format</label>
              <div className="space-y-1.5">
                {formats.map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => setFilterFormat(fmt)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition ${
                      filterFormat === fmt
                        ? 'bg-blue-600/30 text-blue-300 border border-blue-500/40'
                        : 'text-gray-300 hover:bg-white/5'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Tiers */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">Price Range</label>
              <div className="space-y-1.5">
                {priceTiers.map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => setFilterPriceTier(tier.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition ${
                      filterPriceTier === tier.id
                        ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40'
                        : 'text-gray-300 hover:bg-white/5'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Genre Select */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">Genre</label>
              <select
                value={filterGenre}
                onChange={(e) => setFilterGenre(e.target.value)}
                className="w-full bg-[#141829] border border-white/15 rounded-xl px-3 py-2 text-xs font-semibold text-white outline-none"
              >
                {genres.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            {/* Minimum Rating */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">
                Minimum Rating: {filterMinRating > 0 ? `${filterMinRating}★ & above` : 'Any'}
              </label>
              <div className="flex gap-1.5">
                {[0, 4.5, 4.7, 4.9].map((r) => (
                  <button
                    key={r}
                    onClick={() => setFilterMinRating(r)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold border ${
                      filterMinRating === r
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                        : 'bg-white/5 border-white/10 text-gray-400'
                    }`}
                  >
                    {r === 0 ? 'All' : `${r}★`}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Results Grid */}
          <div className="lg:col-span-9">
            {filteredCatalogue.length === 0 ? (
              <div className="bg-[#0f111a] border border-white/10 rounded-3xl p-12 text-center space-y-4">
                <Gamepad2 className="w-12 h-12 text-gray-600 mx-auto" />
                <h3 className="text-xl font-bold text-white">No matching products found</h3>
                <p className="text-sm text-gray-400 max-w-md mx-auto">
                  Try clearing one or more filters or searching for another platform or game title.
                </p>
                <button
                  onClick={() => {
                    setFilterPlatform('ALL');
                    setFilterGenre('ALL');
                    setFilterPriceTier('ALL');
                    setFilterFormat('ALL');
                    setSearchQuery('');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 text-white text-xs font-bold"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCatalogue.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 10. INDIVIDUAL PRODUCT DETAIL VIEW (With Real User Reviews Only)
  // ============================================================================
  const ProductDetailView = () => {
    const product = products.find((p) => p.id === selectedProductId) || products[0];
    const [activeImg, setActiveImg] = useState(0);
    const [reqTab, setReqTab] = useState('MIN');
    const [revRating, setRevRating] = useState(5);
    const [revComment, setRevComment] = useState('');

    if (!product) return null;

    const gallery = product.gallery?.length ? product.gallery : [product.image];
    const edition = product.editions?.[selectedEditionIdx] || { name: 'Standard Edition', priceDelta: 0, format: product.format, perks: 'Full Standard Access' };
    const finalPrice = product.price + (edition.priceDelta || 0);
    const finalFormat = edition.format || product.format;
    const productReviews = reviews[product.id] || [];
    const relatedProducts = products.filter((p) => p.id !== product.id && (p.genre === product.genre || p.platforms.some((pl) => product.platforms.includes(pl)))).slice(0, 4);

    const handleSubmitReview = (e) => {
      e.preventDefault();
      if (!revComment.trim()) return;
      const newRev = {
        id: Date.now(),
        author: user ? user.name : 'Verified Store Guest',
        rating: revRating,
        comment: revComment.trim(),
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
      };
      setReviews((prev) => ({
        ...prev,
        [product.id]: [newRev, ...(prev[product.id] || [])]
      }));
      setRevComment('');
      showToast('Thank you! Your review has been published.');
    };

    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <button onClick={() => setActivePage('HOME')} className="hover:text-white">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={() => navigateToCatalogue({ genre: product.genre })} className="hover:text-white">{product.genre}</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-purple-400 font-semibold">{product.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Gallery & System Requirements */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl overflow-hidden border border-white/15 bg-[#0f111a] relative aspect-video">
              <img src={gallery[activeImg] || product.image} alt={product.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-3 py-1 rounded-lg bg-black/75 backdrop-blur-md text-xs font-bold text-amber-400 border border-amber-500/30">
                  Metacritic {product.metacritic}
                </span>
                <span className="px-3 py-1 rounded-lg bg-black/75 backdrop-blur-md text-xs font-bold text-white border border-white/10">
                  {product.releaseDate}
                </span>
              </div>
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-3">
                {gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImg(idx)}
                    className={`w-24 h-16 rounded-xl overflow-hidden border-2 transition ${
                      activeImg === idx ? 'border-purple-500 scale-105' : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* About Game */}
            <div className="bg-[#0f111a] border border-white/10 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-extrabold text-white">About {product.title}</h2>
              <p className="text-sm text-gray-300 leading-relaxed">{product.description}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10 text-xs">
                <div>
                  <span className="text-gray-500 block">Developer</span>
                  <span className="text-white font-semibold">{product.developer}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Publisher</span>
                  <span className="text-white font-semibold">{product.publisher}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Genre</span>
                  <span className="text-purple-400 font-semibold">{product.genre}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Delivery Type</span>
                  <span className="text-emerald-400 font-semibold">{finalFormat}</span>
                </div>
              </div>
            </div>

            {/* System Requirements / Hardware Specs */}
            {product.sysReq && (
              <div className="bg-[#0f111a] border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-white">System Requirements & Technical Specs</h3>
                  <div className="flex bg-[#141829] p-1 rounded-xl border border-white/10">
                    <button
                      onClick={() => setReqTab('MIN')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                        reqTab === 'MIN' ? 'bg-purple-600 text-white' : 'text-gray-400'
                      }`}
                    >
                      Minimum
                    </button>
                    <button
                      onClick={() => setReqTab('REC')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                        reqTab === 'REC' ? 'bg-purple-600 text-white' : 'text-gray-400'
                      }`}
                    >
                      Recommended
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {Object.entries(reqTab === 'MIN' ? product.sysReq.min : product.sysReq.rec).map(([key, val]) => (
                    <div key={key} className="p-3 rounded-xl bg-white/5 border border-white/5">
                      <span className="uppercase text-[10px] tracking-wider text-gray-400 font-bold block">{key}</span>
                      <span className="text-gray-100 font-semibold mt-0.5 block">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Purchase Box */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 bg-[#0f111a] border border-purple-500/30 rounded-3xl p-6 space-y-6 shadow-2xl">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 ${
                      finalFormat === 'Physical Disc' || finalFormat === 'Accessory'
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}
                  >
                    {finalFormat === 'Physical Disc' || finalFormat === 'Accessory' ? (
                      <><Package className="w-3.5 h-3.5" /> Physical Courier Delivery</>
                    ) : (
                      <><Key className="w-3.5 h-3.5" /> Instant Digital Key / Activation</>
                    )}
                  </span>
                  <span className="text-xs font-semibold text-gray-400">
                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-black text-white">{product.title}</h1>
                <p className="text-xs text-gray-400 mt-1">{product.subtitle}</p>
              </div>

              {/* Platform Selection */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">
                  Select Platform
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.platforms.map((pl) => (
                    <button
                      key={pl}
                      onClick={() => setSelectedPlatformChoice(pl)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                        selectedPlatformChoice === pl
                          ? 'bg-purple-600 border-purple-400 text-white shadow-lg shadow-purple-900/40'
                          : 'bg-[#141829] border-white/10 text-gray-300 hover:border-white/30'
                      }`}
                    >
                      {pl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Edition Selection */}
              {product.editions && product.editions.length > 0 && (
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">
                    Select Edition
                  </label>
                  <div className="space-y-2.5">
                    {product.editions.map((ed, idx) => {
                      const edPrice = product.price + (ed.priceDelta || 0);
                      return (
                        <button
                          key={ed.name}
                          onClick={() => setSelectedEditionIdx(idx)}
                          className={`w-full p-3.5 rounded-2xl border text-left transition ${
                            selectedEditionIdx === idx
                              ? 'bg-purple-600/15 border-purple-500'
                              : 'bg-[#141829] border-white/10 hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-white">{ed.name}</span>
                            <span className="text-sm font-extrabold text-emerald-400">{formatINR(edPrice)}</span>
                          </div>
                          <div className="text-xs text-gray-400 mt-1">{ed.perks}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Price Summary */}
              <div className="p-4 rounded-2xl bg-[#141829] border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-400 block">Total Price (Incl. Digital/Courier Info)</span>
                  <span className="text-3xl font-black text-white">{formatINR(finalPrice)}</span>
                </div>
                {product.originalPrice > product.price && (
                  <div className="text-right">
                    <span className="text-xs text-gray-500 line-through block">
                      {formatINR(product.originalPrice + (edition.priceDelta || 0))}
                    </span>
                    <span className="text-xs font-bold text-emerald-400">
                      Save {formatINR(product.originalPrice - product.price)}
                    </span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={() => {
                    addToCart(product, selectedEditionIdx, selectedPlatformChoice);
                    setActivePage('CHECKOUT');
                  }}
                  disabled={product.stock === 0}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-black text-sm shadow-xl shadow-purple-700/30 transition"
                >
                  {product.status === 'PRE_ORDER' ? 'Pre-Order & Checkout Now' : 'Buy Now'}
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => addToCart(product, selectedEditionIdx, selectedPlatformChoice)}
                    disabled={product.stock === 0}
                    className="py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-xs flex items-center justify-center gap-2 transition"
                  >
                    <ShoppingCart className="w-4 h-4" /> Add to Cart
                  </button>
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-xs flex items-center justify-center gap-2 transition"
                  >
                    <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? 'fill-pink-500 text-pink-500' : ''}`} />
                    {wishlist.includes(product.id) ? 'Wishlisted' : 'Add to Wishlist'}
                  </button>
                </div>
              </div>

              {/* Trust Guarantees */}
              <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-gray-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>100% Authorized Publisher Keys & Sealed Retail Discs</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span>Protected by Razorpay SSL Checkout & GST Invoice</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section (Zero Fake Pre-filled Reviews) */}
        <div className="bg-[#0f111a] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-black text-white">Verified Buyer Reviews</h3>
              <p className="text-xs text-gray-400">
                {productReviews.length === 0
                  ? 'No customer reviews submitted yet. Be the first to share your experience!'
                  : `${productReviews.length} customer review(s)`}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmitReview} className="bg-[#141829] border border-white/10 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-gray-300">Your Rating:</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRevRating(star)}
                    className="p-1"
                  >
                    <Star className={`w-4 h-4 ${star <= revRating ? 'fill-amber-400 text-amber-400' : 'text-gray-600'}`} />
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={revComment}
                onChange={(e) => setRevComment(e.target.value)}
                placeholder="Write an honest review about performance, delivery speed, or gameplay..."
                className="flex-1 bg-[#0f111a] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-purple-500"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-xs font-bold text-white"
              >
                Post Review
              </button>
            </div>
          </form>

          {productReviews.length > 0 && (
            <div className="space-y-3">
              {productReviews.map((r) => (
                <div key={r.id} className="p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-white">{r.author}</span>
                    <span className="text-[11px] text-gray-500">{r.date}</span>
                  </div>
                  <div className="flex gap-0.5 mb-2">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-gray-300">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Games */}
        {relatedProducts.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-black text-white">More Like This</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // ============================================================================
  // 11. MULTI-STEP CHECKOUT FLOW (WITH HONEST RAZORPAY INTEGRATION ARCHITECTURE)
  // ============================================================================
  const CheckoutView = () => {
    const [step, setStep] = useState(1);
    const [custName, setCustName] = useState(user?.name || '');
    const [custEmail, setCustEmail] = useState(user?.email || '');
    const [custPhone, setCustPhone] = useState(user?.phone || '');
    const [address, setAddress] = useState(user?.address || '');
    const [city, setCity] = useState(user?.city || 'Hyderabad');
    const [stateName, setStateName] = useState(user?.state || 'Telangana');
    const [pinCode, setPinCode] = useState(user?.pinCode || '');
    const [paymentMethod, setPaymentMethod] = useState('RAZORPAY_UPI');
    const [razorpayKeyId, setRazorpayKeyId] = useState('');
    const [sandboxApproved, setSandboxApproved] = useState(true);
    const [formError, setFormError] = useState('');
    const [completedOrder, setCompletedOrder] = useState(null);

    if (cart.length === 0 && !completedOrder) {
      return (
        <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
          <ShoppingCart className="w-14 h-14 text-gray-600 mx-auto" />
          <h2 className="text-2xl font-black text-white">Your Cart is Empty</h2>
          <p className="text-sm text-gray-400">Add games, gift cards, or accessories to proceed to checkout.</p>
          <button
            onClick={() => setActivePage('HOME')}
            className="px-6 py-3 rounded-xl bg-purple-600 text-white text-sm font-bold"
          >
            Explore Store
          </button>
        </div>
      );
    }

    const handleStep1Next = (e) => {
      e.preventDefault();
      setFormError('');
      if (!custName.trim() || !custEmail.includes('@') || custPhone.replace(/\D/g, '').length < 10) {
        setFormError('Please enter a valid full name, email address, and 10-digit Indian mobile number.');
        return;
      }
      if (!cartTotals.hasPhysical) {
        setStep(3); // Automatically skip shipping for digital-only orders
      } else {
        setStep(2);
      }
    };

    const handleStep2Next = (e) => {
      e.preventDefault();
      setFormError('');
      if (!address.trim() || !city.trim() || !stateName.trim() || !/^\d{6}$/.test(pinCode.trim())) {
        setFormError('Please enter a complete street address, city, state, and 6-digit Indian PIN code.');
        return;
      }
      setStep(3);
    };

    const handlePlaceOrder = () => {
      setFormError('');
      if (paymentMethod !== 'COD' && !razorpayKeyId.trim() && !sandboxApproved) {
        setFormError('Please enter a Razorpay Key ID or enable Sandbox Test Checkout mode.');
        return;
      }

      const orderId = `NXV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const issuedItems = cart.map((item) => ({
        ...item,
        activationKey:
          item.format === 'Digital Key' || item.format === 'Gift Card'
            ? generateActivationKey(item.platform === 'PS5' ? 'PSN' : item.platform === 'PC' ? 'STM' : 'NXV')
            : null,
        trackingId:
          item.format === 'Physical Disc' || item.format === 'Accessory'
            ? `BLUEDART-${Math.floor(10000000 + Math.random() * 89999999)}`
            : null
      }));

      const newOrder = {
        id: orderId,
        date: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
        customer: { name: custName, email: custEmail, phone: custPhone },
        shippingAddress: cartTotals.hasPhysical ? `${address}, ${city}, ${stateName} - ${pinCode}, India` : 'Digital Delivery (No Physical Shipping)',
        paymentMethod,
        paymentMode: paymentMethod === 'COD' ? 'Cash on Delivery' : razorpayKeyId.trim() ? `Razorpay (${razorpayKeyId.slice(0, 10)}...)` : 'Razorpay Sandbox Test Mode',
        paymentStatus: paymentMethod === 'COD' ? 'Payable on Delivery' : 'Verified (Sandbox Test)',
        fulfillmentStatus: cartTotals.hasPhysical ? 'Processing Dispatch' : 'Digital Keys Issued',
        items: issuedItems,
        totals: { ...cartTotals }
      };

      // Decrement stock
      setProducts((prev) =>
        prev.map((prod) => {
          const orderedQty = cart
            .filter((c) => c.productId === prod.id)
            .reduce((s, c) => s + c.qty, 0);
          return orderedQty > 0 ? { ...prod, stock: Math.max(0, prod.stock - orderedQty) } : prod;
        })
      );

      setOrders((prev) => [newOrder, ...prev]);
      setCompletedOrder(newOrder);
      setCart([]);
      setAppliedCoupon(null);
      setStep(4);
      showToast(`Order ${orderId} confirmed!`);
    };

    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Progress Stepper */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8 text-xs font-bold">
          {[
            { num: 1, label: 'Customer Info' },
            { num: 2, label: cartTotals.hasPhysical ? 'Shipping Address' : 'Digital Fast-Track' },
            { num: 3, label: 'Payment Gateway' },
            { num: 4, label: 'Confirmation' }
          ].map((s, idx) => (
            <React.Fragment key={s.num}>
              <div
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${
                  step === s.num
                    ? 'bg-purple-600 border-purple-400 text-white'
                    : step > s.num
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                    : 'bg-[#0f111a] border-white/10 text-gray-500'
                }`}
              >
                <span>{step > s.num ? '✓' : s.num}</span>
                <span className="hidden sm:inline">{s.label}</span>
              </div>
              {idx < 3 && <div className="w-6 sm:w-12 h-0.5 bg-white/10" />}
            </React.Fragment>
          ))}
        </div>

        {step === 4 && completedOrder ? (
          <div className="max-w-3xl mx-auto bg-[#0f111a] border border-emerald-500/40 rounded-3xl p-6 sm:p-10 space-y-6 shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Order Confirmed</span>
                <h2 className="text-2xl sm:text-3xl font-black text-white">Order #{completedOrder.id}</h2>
                <p className="text-xs text-gray-400">Receipt sent to {completedOrder.customer.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-[#141829] border border-white/10 text-xs">
              <div>
                <span className="text-gray-400 block">Payment Method</span>
                <span className="text-white font-bold">{completedOrder.paymentMode}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Payment Status</span>
                <span className="text-emerald-400 font-bold">{completedOrder.paymentStatus}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Amount Paid</span>
                <span className="text-white font-black text-sm">{formatINR(completedOrder.totals.grandTotal)}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-extrabold text-white">Purchased Items & Instant Digital Keys</h3>
              {completedOrder.items.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-white">
                      {item.title} <span className="text-gray-400 font-normal">× {item.qty}</span>
                    </div>
                    <div className="text-xs text-gray-400">{item.editionName} • {item.platform}</div>
                  </div>
                  {item.activationKey ? (
                    <div className="flex items-center gap-2 bg-black/60 border border-purple-500/40 px-3 py-2 rounded-xl">
                      <Key className="w-3.5 h-3.5 text-purple-400" />
                      <code className="text-xs font-mono font-bold text-purple-300">{item.activationKey}</code>
                      <button
                        onClick={() => {
                          navigator.clipboard?.writeText(item.activationKey);
                          showToast('Activation key copied!');
                        }}
                        className="p-1 hover:text-white text-gray-400"
                        title="Copy Key"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="text-xs text-blue-300 font-semibold">
                      Courier AWB: <span className="font-mono">{item.trackingId}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => setActivePage('ACCOUNT')}
                className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold"
              >
                Open Digital Library & My Orders
              </button>
              <button
                onClick={() => setActivePage('HOME')}
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              {formError && (
                <div className="mb-4 p-3.5 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* STEP 1: CUSTOMER INFO */}
              {step === 1 && (
                <form onSubmit={handleStep1Next} className="bg-[#0f111a] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
                  <h2 className="text-xl font-black text-white">Step 1: Customer Information</h2>
                  {!cartTotals.hasPhysical && (
                    <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                      <Zap className="w-4 h-4" />
                      <span>Your cart contains only instant digital items. Physical shipping address will be automatically skipped!</span>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="text-xs font-bold text-gray-300 block mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        value={custName}
                        onChange={(e) => setCustName(e.target.value)}
                        placeholder="e.g. Aarav Sharma"
                        className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-300 block mb-1.5">Email Address (For Digital Keys) *</label>
                      <input
                        type="email"
                        value={custEmail}
                        onChange={(e) => setCustEmail(e.target.value)}
                        placeholder="gamer@example.com"
                        className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-300 block mb-1.5">Indian Mobile Number (+91) *</label>
                      <input
                        type="tel"
                        value={custPhone}
                        onChange={(e) => setCustPhone(e.target.value)}
                        placeholder="9876543210"
                        className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
                        required
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-sm"
                  >
                    {cartTotals.hasPhysical ? 'Continue to Shipping' : 'Continue to Payment'}
                  </button>
                </form>
              )}

              {/* STEP 2: SHIPPING ADDRESS */}
              {step === 2 && (
                <form onSubmit={handleStep2Next} className="bg-[#0f111a] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
                  <h2 className="text-xl font-black text-white">Step 2: Physical Delivery Address</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="text-xs font-bold text-gray-300 block mb-1.5">Flat / House No., Building, Street *</label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Plot 42, Jubilee Hills Road No. 36"
                        className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-300 block mb-1.5">City *</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-300 block mb-1.5">State *</label>
                      <input
                        type="text"
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-300 block mb-1.5">6-Digit PIN Code *</label>
                      <input
                        type="text"
                        maxLength={6}
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value)}
                        placeholder="500033"
                        className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-300 block mb-1.5">Country</label>
                      <input
                        type="text"
                        value="India"
                        disabled
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-400"
                      />
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep(1)} className="px-5 py-3 rounded-xl bg-white/10 text-xs font-bold text-white">
                      Back
                    </button>
                    <button type="submit" className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-sm">
                      Continue to Payment
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 3: RAZORPAY & INDIAN PAYMENT GATEWAY */}
              {step === 3 && (
                <div className="bg-[#0f111a] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
                  <div>
                    <h2 className="text-xl font-black text-white">Step 3: Secure Indian Payment Gateway</h2>
                    <p className="text-xs text-gray-400 mt-1">
                      Powered by Razorpay Checkout SDK • Zero card details are ever stored on our servers.
                    </p>
                  </div>

                  {/* Honest Gateway Integration Status Banner */}
                  <div className="p-4 rounded-2xl bg-blue-950/40 border border-blue-500/30 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-blue-300 flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5" /> Razorpay API Key Configuration
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300">
                        {razorpayKeyId.trim() ? 'Custom Key Provided' : 'Sandbox Test Environment'}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-300 leading-relaxed">
                      To process live INR bank transactions, configure <code className="text-cyan-300">NEXT_PUBLIC_RAZORPAY_KEY_ID</code> and <code className="text-cyan-300">RAZORPAY_KEY_SECRET</code> on your backend server. For immediate testing without live bank charges, use Sandbox Test Mode below.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={razorpayKeyId}
                        onChange={(e) => setRazorpayKeyId(e.target.value)}
                        placeholder="Optional: rzp_test_xxxxxxxxxxxxxx"
                        className="flex-1 bg-[#07080d] border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white"
                      />
                      <label className="flex items-center gap-2 text-xs text-emerald-300 font-semibold px-3 py-2 bg-emerald-500/10 rounded-xl border border-emerald-500/30 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={sandboxApproved}
                          onChange={(e) => setSandboxApproved(e.target.checked)}
                        />
                        <span>Sandbox Test Checkout</span>
                      </label>
                    </div>
                  </div>

                  {/* Payment Methods */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { id: 'RAZORPAY_UPI', title: 'UPI / QR (GPay, PhonePe, Paytm)', sub: 'Instant zero-fee UPI intent', icon: Smartphone },
                      { id: 'RAZORPAY_CARD', title: 'Credit / Debit Cards', sub: 'Visa, Mastercard, RuPay, Amex', icon: CreditCard },
                      { id: 'RAZORPAY_NETBANKING', title: 'Net Banking', sub: 'HDFC, ICICI, SBI, Axis & 50+ Banks', icon: Building2 },
                      { id: 'RAZORPAY_WALLET', title: 'Wallets & EMI', sub: 'Amazon Pay, Mobikwik, Freecharge', icon: Wallet }
                    ].map((pm) => (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id)}
                        className={`p-4 rounded-2xl border text-left flex items-start gap-3 transition ${
                          paymentMethod === pm.id
                            ? 'bg-purple-600/20 border-purple-500'
                            : 'bg-[#141829] border-white/10 hover:border-white/25'
                        }`}
                      >
                        <pm.icon className="w-5 h-5 text-purple-400 mt-0.5" />
                        <div>
                          <div className="text-xs font-bold text-white">{pm.title}</div>
                          <div className="text-[11px] text-gray-400">{pm.sub}</div>
                        </div>
                      </button>
                    ))}

                    {/* Cash on Delivery ONLY if all items are physical */}
                    {cart.every((i) => i.format === 'Physical Disc' || i.format === 'Accessory') && (
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('COD')}
                        className={`sm:col-span-2 p-4 rounded-2xl border text-left flex items-start gap-3 transition ${
                          paymentMethod === 'COD'
                            ? 'bg-emerald-600/20 border-emerald-500'
                            : 'bg-[#141829] border-white/10 hover:border-white/25'
                        }`}
                      >
                        <Truck className="w-5 h-5 text-emerald-400 mt-0.5" />
                        <div>
                          <div className="text-xs font-bold text-white">Cash on Delivery (Eligible Physical Order)</div>
                          <div className="text-[11px] text-gray-400">Pay via cash or UPI QR at your doorstep upon courier arrival</div>
                        </div>
                      </button>
                    )}
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(cartTotals.hasPhysical ? 2 : 1)}
                      className="px-5 py-3.5 rounded-xl bg-white/10 text-xs font-bold text-white"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={handlePlaceOrder}
                      className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-black font-black text-sm shadow-xl shadow-emerald-900/30 transition"
                    >
                      Complete Order • {formatINR(cartTotals.grandTotal)}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Order Summary */}
            <div className="lg:col-span-4">
              <div className="bg-[#0f111a] border border-white/10 rounded-3xl p-6 space-y-4">
                <h3 className="text-base font-extrabold text-white">Order Summary</h3>
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div key={item.cartKey} className="flex items-center justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <div className="font-bold text-white truncate">{item.title} × {item.qty}</div>
                        <div className="text-[11px] text-gray-400">{item.platform} • {item.format}</div>
                      </div>
                      <span className="font-bold text-gray-200">{formatINR(item.unitPrice * item.qty)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/10 pt-3 space-y-2 text-xs">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span>{formatINR(cartTotals.subtotal)}</span>
                  </div>
                  {cartTotals.discount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Discount ({appliedCoupon?.code})</span>
                      <span>-{formatINR(cartTotals.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-400">
                    <span>GST (18%)</span>
                    <span>{formatINR(cartTotals.gst)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Shipping</span>
                    <span>{cartTotals.shipping === 0 ? 'FREE' : formatINR(cartTotals.shipping)}</span>
                  </div>
                  <div className="flex justify-between text-base font-black text-white pt-2 border-t border-white/10">
                    <span>Total Payable</span>
                    <span className="text-purple-400">{formatINR(cartTotals.grandTotal)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ============================================================================
  // 12. USER ACCOUNT, ORDERS & DIGITAL KEY LIBRARY
  // ============================================================================
  const AccountView = () => {
    const [tab, setTab] = useState('LIBRARY'); // LIBRARY, ORDERS, PROFILE
    const [editName, setEditName] = useState(user?.name || '');
    const [editPhone, setEditPhone] = useState(user?.phone || '');
    const [editAddress, setEditAddress] = useState(user?.address || '');
    const [revealedKeys, setRevealedKeys] = useState({});

    const digitalItems = orders.flatMap((ord) =>
      ord.items
        .filter((i) => i.activationKey)
        .map((i) => ({ ...i, orderId: ord.id, orderDate: ord.date }))
    );

    const handleSaveProfile = (e) => {
      e.preventDefault();
      if (!user) return;
      setUser({ ...user, name: editName, phone: editPhone, address: editAddress });
      showToast('Profile & saved address updated!');
    };

    return (
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-[#0f111a] border border-white/10 rounded-3xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-xl font-black text-white">
              {user ? user.name.charAt(0).toUpperCase() : 'G'}
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-white">
                {user ? user.name : 'Guest Vault Explorer'}
              </h1>
              <p className="text-xs text-gray-400">
                {user ? `${user.email} • Member since 2026` : 'Sign in to sync your profile across sessions'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user ? (
              <button
                onClick={() => {
                  setUser(null);
                  showToast('Signed out');
                }}
                className="px-4 py-2.5 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-300 text-xs font-bold flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-4 py-2.5 rounded-xl bg-purple-600 text-white text-xs font-bold"
              >
                Sign In / Create Account
              </button>
            )}
          </div>
        </div>

        {/* Account Tabs */}
        <div className="flex gap-2 border-b border-white/10 pb-3">
          {[
            { id: 'LIBRARY', label: `Digital Key Library (${digitalItems.length})`, icon: Key },
            { id: 'ORDERS', label: `Order History (${orders.length})`, icon: Package },
            { id: 'PROFILE', label: 'Profile & Saved Address', icon: User }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                tab === t.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        {/* DIGITAL LIBRARY */}
        {tab === 'LIBRARY' && (
          <div className="space-y-4">
            {digitalItems.length === 0 ? (
              <div className="bg-[#0f111a] border border-white/10 rounded-3xl p-12 text-center space-y-3">
                <Key className="w-12 h-12 text-gray-600 mx-auto" />
                <h3 className="text-lg font-bold text-white">No Digital Keys Purchased Yet</h3>
                <p className="text-xs text-gray-400 max-w-md mx-auto">
                  Any PC Steam/GOG keys, PlayStation codes, or Gift Cards you purchase appear here immediately for one-click activation.
                </p>
                <button
                  onClick={() => navigateToCatalogue({ format: 'Digital Key' })}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 text-white text-xs font-bold"
                >
                  Browse Digital Keys
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {digitalItems.map((item, idx) => {
                  const keyUid = `${item.orderId}_${idx}`;
                  const isRevealed = revealedKeys[keyUid];
                  return (
                    <div key={keyUid} className="bg-[#0f111a] border border-purple-500/30 rounded-2xl p-4 flex gap-4">
                      <img src={item.image} alt={item.title} className="w-20 h-24 rounded-xl object-cover flex-shrink-0" />
                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="text-sm font-bold text-white truncate">{item.title}</div>
                        <div className="text-[11px] text-gray-400">{item.platform} • Order #{item.orderId}</div>
                        <div className="flex items-center gap-2 bg-black/60 border border-white/10 rounded-xl px-3 py-2">
                          <code className="text-xs font-mono font-bold text-emerald-400 flex-1 truncate">
                            {isRevealed ? item.activationKey : '••••-••••-••••-••••'}
                          </code>
                          <button
                            onClick={() => setRevealedKeys((p) => ({ ...p, [keyUid]: !p[keyUid] }))}
                            className="text-[11px] font-bold text-purple-300 hover:text-white"
                          >
                            {isRevealed ? 'Hide' : 'Reveal'}
                          </button>
                          {isRevealed && (
                            <button
                              onClick={() => {
                                navigator.clipboard?.writeText(item.activationKey);
                                showToast('Key copied to clipboard!');
                              }}
                              className="p-1 text-gray-300 hover:text-white"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ORDER HISTORY */}
        {tab === 'ORDERS' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="bg-[#0f111a] border border-white/10 rounded-3xl p-12 text-center space-y-3">
                <Package className="w-12 h-12 text-gray-600 mx-auto" />
                <h3 className="text-lg font-bold text-white">No Orders Placed Yet</h3>
                <button
                  onClick={() => setActivePage('HOME')}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 text-white text-xs font-bold"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              orders.map((ord) => (
                <div key={ord.id} className="bg-[#0f111a] border border-white/10 rounded-2xl p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                    <div>
                      <span className="text-sm font-black text-white">Order #{ord.id}</span>
                      <span className="text-xs text-gray-400 ml-3">{ord.date}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                        {ord.fulfillmentStatus}
                      </span>
                      <span className="text-sm font-black text-white">{formatINR(ord.totals.grandTotal)}</span>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">
                    Delivery: <span className="text-gray-200">{ord.shippingAddress}</span>
                  </div>
                  <div className="space-y-2">
                    {ord.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between text-xs bg-white/5 px-3 py-2 rounded-xl">
                        <span className="text-white font-semibold">{it.title} ({it.platform}) × {it.qty}</span>
                        <span className="text-gray-300">{formatINR(it.unitPrice * it.qty)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* PROFILE EDITOR */}
        {tab === 'PROFILE' && (
          <div className="max-w-xl bg-[#0f111a] border border-white/10 rounded-3xl p-6">
            {!user ? (
              <div className="text-center space-y-3 py-6">
                <p className="text-sm text-gray-300">Create a free Nexus Vault account to save your delivery address and profile.</p>
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 text-white text-xs font-bold"
                >
                  Sign In / Register
                </button>
              </div>
            ) : (
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <h3 className="text-lg font-bold text-white">Edit Profile & Saved Address</h3>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Full Name</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Default Shipping Address</label>
                  <textarea
                    rows={3}
                    value={editAddress}
                    onChange={(e) => setEditAddress(e.target.value)}
                    className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white"
                  />
                </div>
                <button type="submit" className="px-6 py-3 rounded-xl bg-purple-600 text-white text-xs font-bold">
                  Save Changes
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    );
  };

  // ============================================================================
  // 13. DEALS & OFFERS PAGE (LIVE COUNTDOWN + PROMO CODES)
  // ============================================================================
  const DealsView = () => {
    const [secondsLeft, setSecondsLeft] = useState(14 * 3600 + 28 * 60 + 45);
    useEffect(() => {
      const timer = setInterval(() => {
        setSecondsLeft((s) => (s > 0 ? s - 1 : 86400));
      }, 1000);
      return () => clearInterval(timer);
    }, []);

    const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
    const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
    const secs = String(secondsLeft % 60).padStart(2, '0');

    const discountedProducts = products
      .filter((p) => p.originalPrice > p.price)
      .sort((a, b) => (b.originalPrice - b.price) / b.originalPrice - (a.originalPrice - a.price) / a.originalPrice);

    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
        {/* Flash Sale Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-purple-900/60 via-[#141829] to-emerald-900/50 border border-purple-500/30 p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-3 text-center lg:text-left">
            <span className="px-3 py-1 rounded-full bg-amber-500 text-black text-xs font-black uppercase">
              Weekend Flash Vault Sale
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-white">Up to 85% OFF AAA & Indie Hits</h1>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              Stack active promo codes at checkout for extra savings on PC Steam keys, PlayStation titles, and pro esports hardware.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-black/60 border border-white/15 px-6 py-4 rounded-2xl">
            <Clock className="w-6 h-6 text-purple-400" />
            <div>
              <span className="text-[10px] uppercase tracking-wider text-gray-400 block">Sale Ends In</span>
              <span className="text-2xl sm:text-3xl font-mono font-black text-white">
                {hrs}:{mins}:{secs}
              </span>
            </div>
          </div>
        </div>

        {/* Active Promo Codes */}
        <div>
          <h2 className="text-xl font-black text-white mb-4">Active Coupon Codes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {coupons.filter((c) => c.active).map((c) => (
              <div key={c.code} className="bg-[#0f111a] border border-dashed border-purple-500/50 rounded-2xl p-5 flex items-center justify-between gap-4">
                <div>
                  <span className="px-2.5 py-1 rounded-lg bg-purple-600/20 text-purple-300 font-mono font-black text-sm">
                    {c.code}
                  </span>
                  <p className="text-xs text-gray-300 mt-2">{c.desc}</p>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(c.code);
                    setCouponInput(c.code);
                    showToast(`Copied ${c.code} to clipboard!`);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-purple-600 text-xs font-bold text-white transition"
                >
                  Copy
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Discounted Products Grid */}
        <div>
          <h2 className="text-xl font-black text-white mb-6">All Discounted Deals ({discountedProducts.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {discountedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 14. WISHLIST VIEW
  // ============================================================================
  const WishlistView = () => {
    const wishProducts = wishlist.map((id) => products.find((p) => p.id === id)).filter(Boolean);
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">My Wishlist ({wishProducts.length})</h1>
            <p className="text-xs text-gray-400">Saved titles & price-drop tracking</p>
          </div>
        </div>

        {wishProducts.length === 0 ? (
          <div className="bg-[#0f111a] border border-white/10 rounded-3xl p-12 text-center space-y-4">
            <Heart className="w-12 h-12 text-gray-600 mx-auto" />
            <h3 className="text-lg font-bold text-white">Your Wishlist is Empty</h3>
            <button
              onClick={() => setActivePage('HOME')}
              className="px-5 py-2.5 rounded-xl bg-purple-600 text-white text-xs font-bold"
            >
              Discover Games
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    );
  };

  // ============================================================================
  // 15. SECURE ADMIN DASHBOARD (CRUD + ORDERS + COUPONS + LIVE ANALYTICS)
  // ============================================================================
  const AdminDashboardView = () => {
    const [adminTab, setAdminTab] = useState('PRODUCTS'); // PRODUCTS, ORDERS, COUPONS
    const [newTitle, setNewTitle] = useState('');
    const [newGenre, setNewGenre] = useState('Action');
    const [newPlatform, setNewPlatform] = useState('PC');
    const [newFormat, setNewFormat] = useState('Digital Key');
    const [newPrice, setNewPrice] = useState('');
    const [newOrigPrice, setNewOrigPrice] = useState('');
    const [newStock, setNewStock] = useState('100');
    const [newImage, setNewImage] = useState('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80');

    // New coupon state
    const [cCode, setCCode] = useState('');
    const [cType, setCType] = useState('PERCENT');
    const [cVal, setCVal] = useState('15');
    const [cMin, setCMin] = useState('1000');

    if (!adminUnlocked) {
      return (
        <div className="max-w-md mx-auto px-4 py-16">
          <div className="bg-[#0f111a] border border-emerald-500/30 rounded-3xl p-8 space-y-5 text-center shadow-2xl">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white">Admin Vault Access</h2>
              <p className="text-xs text-gray-400 mt-1">
                Enter Administrator PIN to manage products, inventory, coupons, and orders. (Demo PIN: <strong className="text-emerald-400 font-mono">2026</strong>)
              </p>
            </div>
            <input
              type="password"
              value={adminPinInput}
              onChange={(e) => setAdminPinInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && adminPinInput === '2026') {
                  setAdminUnlocked(true);
                  showToast('Admin mode unlocked');
                }
              }}
              placeholder="Enter PIN (2026)"
              className="w-full bg-[#141829] border border-white/15 rounded-xl px-4 py-3 text-center text-lg font-mono tracking-widest text-white outline-none focus:border-emerald-500"
            />
            <button
              onClick={() => {
                if (adminPinInput === '2026') {
                  setAdminUnlocked(true);
                  showToast('Admin mode unlocked');
                } else {
                  showToast('Incorrect PIN. Use 2026 for demo access.', 'error');
                }
              }}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm"
            >
              Unlock Admin Dashboard
            </button>
          </div>
        </div>
      );
    }

    const totalRevenue = orders.reduce((sum, o) => sum + o.totals.grandTotal, 0);
    const totalStockUnits = products.reduce((sum, p) => sum + p.stock, 0);

    const handleAddProduct = (e) => {
      e.preventDefault();
      if (!newTitle.trim() || !newPrice) return;
      const pNum = Number(newPrice);
      const oNum = Number(newOrigPrice) || pNum;
      const created = {
        id: `custom-${Date.now()}`,
        title: newTitle.trim(),
        subtitle: 'Official Store Edition',
        developer: 'Partner Studio',
        publisher: 'Nexus Publishing',
        releaseDate: '2026',
        status: 'IN_STOCK',
        format: newFormat,
        platforms: [newPlatform],
        genre: newGenre,
        tags: ['Trending', 'New Release'],
        price: pNum,
        originalPrice: oNum,
        rating: 4.8,
        metacritic: 88,
        stock: Number(newStock) || 50,
        image: newImage.trim() || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80',
        accent: 'from-purple-600 to-blue-700',
        description: 'Added directly via the Nexus Vault Administrator Dashboard.',
        editions: [{ name: 'Standard Edition', priceDelta: 0, format: newFormat, perks: 'Full Access' }],
        sysReq: {
          min: { os: 'Windows 10 64-bit', cpu: 'Core i5-8400', ram: '8 GB', gpu: 'GTX 1060', storage: '50 GB' },
          rec: { os: 'Windows 11 64-bit', cpu: 'Core i7-12700', ram: '16 GB', gpu: 'RTX 3060', storage: '50 GB SSD' }
        }
      };
      setProducts((prev) => [created, ...prev]);
      setNewTitle('');
      setNewPrice('');
      setNewOrigPrice('');
      showToast(`Added "${created.title}" to storefront!`);
    };

    const handleCreateCoupon = (e) => {
      e.preventDefault();
      if (!cCode.trim()) return;
      const clean = cCode.trim().toUpperCase();
      setCoupons((prev) => [
        {
          code: clean,
          type: cType,
          value: Number(cVal) || 10,
          minOrder: Number(cMin) || 0,
          platformFilter: null,
          desc: `${cType === 'PERCENT' ? `${cVal}% OFF` : `₹${cVal} OFF`} on orders above ₹${cMin}`,
          active: true
        },
        ...prev
      ]);
      setCCode('');
      showToast(`Promo code ${clean} activated!`);
    };

    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Administrator Console</span>
            <h1 className="text-2xl sm:text-3xl font-black text-white">Store Operations & Analytics</h1>
          </div>
          <button
            onClick={() => {
              setProducts(INITIAL_PRODUCTS);
              setCoupons(INITIAL_COUPONS);
              showToast('Store catalogue reset to default');
            }}
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-gray-300 flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset Demo Catalogue
          </button>
        </div>

        {/* Real-Time KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#0f111a] border border-white/10 rounded-2xl p-5">
            <span className="text-xs text-gray-400 block">Recorded Checkout Revenue</span>
            <span className="text-2xl font-black text-emerald-400 mt-1 block">{formatINR(totalRevenue)}</span>
            <span className="text-[11px] text-gray-500 mt-1 block">Live from completed orders</span>
          </div>
          <div className="bg-[#0f111a] border border-white/10 rounded-2xl p-5">
            <span className="text-xs text-gray-400 block">Total Orders Placed</span>
            <span className="text-2xl font-black text-white mt-1 block">{orders.length}</span>
            <span className="text-[11px] text-gray-500 mt-1 block">Instant + Courier orders</span>
          </div>
          <div className="bg-[#0f111a] border border-white/10 rounded-2xl p-5">
            <span className="text-xs text-gray-400 block">Active Catalogue SKUs</span>
            <span className="text-2xl font-black text-purple-400 mt-1 block">{products.length}</span>
            <span className="text-[11px] text-gray-500 mt-1 block">{totalStockUnits} total units in stock</span>
          </div>
          <div className="bg-[#0f111a] border border-white/10 rounded-2xl p-5">
            <span className="text-xs text-gray-400 block">Active Promo Codes</span>
            <span className="text-2xl font-black text-cyan-400 mt-1 block">{coupons.filter((c) => c.active).length}</span>
            <span className="text-[11px] text-gray-500 mt-1 block">Real-time cart discount engine</span>
          </div>
        </div>

        {/* Admin Sub-Tabs */}
        <div className="flex gap-2 border-b border-white/10 pb-3">
          {[
            { id: 'PRODUCTS', label: 'Product & Inventory CRUD' },
            { id: 'ORDERS', label: `Order Fulfillment (${orders.length})` },
            { id: 'COUPONS', label: 'Promo Code Manager' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setAdminTab(t.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition ${
                adminTab === t.id ? 'bg-emerald-600 text-white' : 'bg-white/5 text-gray-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB 1: PRODUCTS CRUD */}
        {adminTab === 'PRODUCTS' && (
          <div className="space-y-6">
            <form onSubmit={handleAddProduct} className="bg-[#0f111a] border border-white/10 rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-extrabold text-white">Add New Game / Product to Live Store</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Game / Product Title *"
                  className="bg-[#141829] border border-white/10 rounded-xl px-3.5 py-2.5 text-white"
                  required
                />
                <select value={newPlatform} onChange={(e) => setNewPlatform(e.target.value)} className="bg-[#141829] border border-white/10 rounded-xl px-3.5 py-2.5 text-white">
                  <option value="PC">PC</option>
                  <option value="PS5">PS5</option>
                  <option value="Xbox Series X/S">Xbox Series X/S</option>
                  <option value="Nintendo Switch">Nintendo Switch</option>
                </select>
                <select value={newGenre} onChange={(e) => setNewGenre(e.target.value)} className="bg-[#141829] border border-white/10 rounded-xl px-3.5 py-2.5 text-white">
                  <option value="Action">Action</option>
                  <option value="RPG">RPG</option>
                  <option value="Open World">Open World</option>
                  <option value="FPS">FPS</option>
                  <option value="Racing">Racing</option>
                  <option value="Sports">Sports</option>
                </select>
                <select value={newFormat} onChange={(e) => setNewFormat(e.target.value)} className="bg-[#141829] border border-white/10 rounded-xl px-3.5 py-2.5 text-white">
                  <option value="Digital Key">Digital Key</option>
                  <option value="Physical Disc">Physical Disc</option>
                  <option value="Accessory">Accessory</option>
                  <option value="Gift Card">Gift Card</option>
                </select>
                <input
                  type="number"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  placeholder="Selling Price (₹) *"
                  className="bg-[#141829] border border-white/10 rounded-xl px-3.5 py-2.5 text-white"
                  required
                />
                <input
                  type="number"
                  value={newOrigPrice}
                  onChange={(e) => setNewOrigPrice(e.target.value)}
                  placeholder="MRP / Original Price (₹)"
                  className="bg-[#141829] border border-white/10 rounded-xl px-3.5 py-2.5 text-white"
                />
                <input
                  type="number"
                  value={newStock}
                  onChange={(e) => setNewStock(e.target.value)}
                  placeholder="Stock Quantity"
                  className="bg-[#141829] border border-white/10 rounded-xl px-3.5 py-2.5 text-white"
                />
                <button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl py-2.5">
                  + Publish Product
                </button>
              </div>
            </form>

            <div className="bg-[#0f111a] border border-white/10 rounded-2xl overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-white/5 text-gray-400 uppercase text-[10px]">
                  <tr>
                    <th className="p-3.5">Product</th>
                    <th className="p-3.5">Format</th>
                    <th className="p-3.5">Price (₹)</th>
                    <th className="p-3.5">Stock</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-white/[0.02]">
                      <td className="p-3.5 font-bold text-white">{p.title}</td>
                      <td className="p-3.5 text-gray-300">{p.format}</td>
                      <td className="p-3.5">
                        <input
                          type="number"
                          value={p.price}
                          onChange={(e) => {
                            const val = Math.max(0, Number(e.target.value));
                            setProducts((prev) => prev.map((item) => (item.id === p.id ? { ...item, price: val } : item)));
                          }}
                          className="w-24 bg-[#141829] border border-white/10 rounded-lg px-2 py-1 text-emerald-400 font-bold"
                        />
                      </td>
                      <td className="p-3.5">
                        <input
                          type="number"
                          value={p.stock}
                          onChange={(e) => {
                            const val = Math.max(0, Number(e.target.value));
                            setProducts((prev) => prev.map((item) => (item.id === p.id ? { ...item, stock: val } : item)));
                          }}
                          className="w-20 bg-[#141829] border border-white/10 rounded-lg px-2 py-1 text-white"
                        />
                      </td>
                      <td className="p-3.5 text-right">
                        <button
                          onClick={() => {
                            setProducts((prev) => prev.filter((item) => item.id !== p.id));
                            showToast(`Deleted "${p.title}"`);
                          }}
                          className="p-1.5 rounded-lg bg-red-500/15 hover:bg-red-500/30 text-red-400"
                          title="Delete Product"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: ORDER MANAGEMENT */}
        {adminTab === 'ORDERS' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="bg-[#0f111a] border border-white/10 rounded-2xl p-8 text-center text-xs text-gray-400">
                No customer orders recorded yet. Place a test order through Checkout to inspect order management here.
              </div>
            ) : (
              orders.map((ord) => (
                <div key={ord.id} className="bg-[#0f111a] border border-white/10 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-bold text-white">#{ord.id} — {ord.customer.name} ({ord.customer.phone})</div>
                    <div className="text-xs text-gray-400">{ord.date} • {ord.items.length} item(s) • Total: {formatINR(ord.totals.grandTotal)}</div>
                  </div>
                  <select
                    value={ord.fulfillmentStatus}
                    onChange={(e) => {
                      const next = e.target.value;
                      setOrders((prev) => prev.map((o) => (o.id === ord.id ? { ...o, fulfillmentStatus: next } : o)));
                      showToast(`Order #${ord.id} marked as ${next}`);
                    }}
                    className="bg-[#141829] border border-white/15 rounded-xl px-3 py-2 text-xs font-bold text-emerald-300"
                  >
                    <option value="Digital Keys Issued">Digital Keys Issued</option>
                    <option value="Processing Dispatch">Processing Dispatch</option>
                    <option value="Shipped via Courier">Shipped via Courier</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: COUPON MANAGER */}
        {adminTab === 'COUPONS' && (
          <div className="space-y-6">
            <form onSubmit={handleCreateCoupon} className="bg-[#0f111a] border border-white/10 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
              <input
                type="text"
                value={cCode}
                onChange={(e) => setCCode(e.target.value)}
                placeholder="CODE (e.g. DIWALI20)"
                className="bg-[#141829] border border-white/10 rounded-xl px-3 py-2.5 text-white uppercase font-mono"
                required
              />
              <select value={cType} onChange={(e) => setCType(e.target.value)} className="bg-[#141829] border border-white/10 rounded-xl px-3 py-2.5 text-white">
                <option value="PERCENT">Percentage (%)</option>
                <option value="FLAT">Flat Discount (₹)</option>
              </select>
              <input
                type="number"
                value={cVal}
                onChange={(e) => setCVal(e.target.value)}
                placeholder="Discount Value"
                className="bg-[#141829] border border-white/10 rounded-xl px-3 py-2.5 text-white"
              />
              <input
                type="number"
                value={cMin}
                onChange={(e) => setCMin(e.target.value)}
                placeholder="Min Order (₹)"
                className="bg-[#141829] border border-white/10 rounded-xl px-3 py-2.5 text-white"
              />
              <button type="submit" className="bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl py-2.5">
                Create Coupon
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {coupons.map((c) => (
                <div key={c.code} className="bg-[#0f111a] border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <div className="font-mono font-black text-purple-300 text-sm">{c.code}</div>
                    <div className="text-xs text-gray-400">{c.desc}</div>
                  </div>
                  <button
                    onClick={() => setCoupons((prev) => prev.map((x) => (x.code === c.code ? { ...x, active: !x.active } : x)))}
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${
                      c.active ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'
                    }`}
                  >
                    {c.active ? 'Active' : 'Disabled'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // ============================================================================
  // 16. INFORMATION, SUPPORT, LEGAL & TECHNICAL ARCHITECTURE GUIDE VIEW
  // ============================================================================
  const InfoPagesView = () => {
    const [contactSent, setContactSent] = useState(false);

    return (
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'SUPPORT', label: 'FAQ & Support' },
            { id: 'CONTACT', label: 'Contact Us' },
            { id: 'ABOUT', label: 'About Nexus Vault' },
            { id: 'STACK', label: 'Production Stack & .env Guide' },
            { id: 'TERMS', label: 'Terms & Conditions' },
            { id: 'PRIVACY', label: 'Privacy Policy' },
            { id: 'REFUND', label: 'Refund & Cancellation' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setInfoSubpage(t.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                infoSubpage === t.id ? 'bg-purple-600 text-white' : 'bg-[#0f111a] border border-white/10 text-gray-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="bg-[#0f111a] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5 text-sm text-gray-300 leading-relaxed">
          {infoSubpage === 'SUPPORT' && (
            <>
              <h2 className="text-2xl font-black text-white">Customer Support & Frequently Asked Questions</h2>
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-white/5">
                  <h4 className="font-bold text-white mb-1">How fast are Digital Game Keys & Gift Cards delivered?</h4>
                  <p className="text-xs text-gray-400">Digital activation keys for Steam, GOG, PlayStation Store, and Xbox are issued immediately upon payment verification and remain permanently accessible in your Digital Key Library.</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5">
                  <h4 className="font-bold text-white mb-1">How are Physical PS5/Xbox Discs and Gaming Accessories shipped?</h4>
                  <p className="text-xs text-gray-400">Physical items ship via insured air courier (BlueDart / Delhivery) across 19,000+ Indian PIN codes with live AWB tracking. Shipping is free above ₹1,999.</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5">
                  <h4 className="font-bold text-white mb-1">Are all keys region-compatible with Indian accounts?</h4>
                  <p className="text-xs text-gray-400">Yes. Every key and wallet top-up is verified for India (INR) and Global activation.</p>
                </div>
              </div>
            </>
          )}

          {infoSubpage === 'CONTACT' && (
            <>
              <h2 className="text-2xl font-black text-white">Contact Gamer Support</h2>
              <p className="text-xs text-gray-400">Support Desk Hours: 24×7 for Digital Keys • 9 AM – 9 PM IST for Courier Logistics • Email: support@nexusvault.in</p>
              {contactSent ? (
                <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                  Ticket received! Our support specialists will reply within 2 hours.
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setContactSent(true);
                    showToast('Support ticket submitted');
                  }}
                  className="space-y-3 max-w-lg"
                >
                  <input type="text" required placeholder="Your Name" className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white" />
                  <input type="email" required placeholder="Your Email" className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white" />
                  <input type="text" placeholder="Order ID (Optional, e.g. NXV-2026-1024)" className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white" />
                  <textarea rows={4} required placeholder="Describe your query..." className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white" />
                  <button type="submit" className="px-6 py-3 rounded-xl bg-purple-600 text-white text-xs font-bold">Submit Ticket</button>
                </form>
              )}
            </>
          )}

          {infoSubpage === 'ABOUT' && (
            <>
              <h2 className="text-2xl font-black text-white">About NEXUS VAULT</h2>
              <p>NEXUS VAULT is built for Indian PC, PlayStation, Xbox, and Nintendo gamers seeking authorized digital activation keys, sealed physical collector discs, and tournament-grade esports hardware with transparent INR pricing and GST-compliant invoicing.</p>
            </>
          )}

          {infoSubpage === 'STACK' && (
            <>
              <h2 className="text-2xl font-black text-white">Production Full-Stack & Razorpay Integration Blueprint</h2>
              <p className="text-xs text-gray-400">
                To deploy NEXUS VAULT with a live PostgreSQL/Supabase backend and live Razorpay webhooks, configure the following environment variables on your Next.js / Node.js server:
              </p>
              <pre className="bg-[#07080d] border border-white/10 rounded-2xl p-4 text-xs font-mono text-emerald-300 overflow-x-auto">
{`# .env.local (Next.js App Router + Supabase + Razorpay)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Razorpay India Payment Gateway (Never expose SECRET on client)
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret_key
RAZORPAY_WEBHOOK_SECRET=your_webhook_signing_secret`}
              </pre>
              <div className="text-xs text-gray-300 space-y-1">
                <p><strong>Core Database Tables:</strong> <code>users</code>, <code>products</code>, <code>product_editions</code>, <code>orders</code>, <code>order_items</code>, <code>digital_keys_vault</code>, <code>coupons</code>, <code>reviews</code>.</p>
                <p><strong>Security Flow:</strong> Server creates a Razorpay Order ID via <code>POST /api/razorpay/create-order</code>, verifies HMAC SHA-256 signature on <code>POST /api/razorpay/verify</code>, and atomically allocates an encrypted activation key from <code>digital_keys_vault</code>.</p>
              </div>
            </>
          )}

          {infoSubpage === 'TERMS' && (
            <>
              <h2 className="text-2xl font-black text-white">Terms & Conditions</h2>
              <p className="text-xs text-gray-400">All digital keys are single-use official publisher licenses. Pre-order keys are delivered on or before the publisher’s official global preload window.</p>
            </>
          )}

          {infoSubpage === 'PRIVACY' && (
            <>
              <h2 className="text-2xl font-black text-white">Privacy & Data Protection Policy</h2>
              <p className="text-xs text-gray-400">NEXUS VAULT never stores raw credit/debit card numbers or UPI PINs. All payment instruments are tokenized directly by PCI-DSS Level 1 certified Razorpay servers.</p>
            </>
          )}

          {infoSubpage === 'REFUND' && (
            <>
              <h2 className="text-2xl font-black text-white">Refund & Cancellation Policy</h2>
              <p className="text-xs text-gray-400">Unrevealed digital activation keys may be cancelled within 7 days of purchase. Once a digital key has been revealed or redeemed on Steam/PSN/Xbox, it cannot be returned unless proven defective. Sealed physical discs and hardware carry a 7-day replacement guarantee for transit damage.</p>
            </>
          )}
        </div>
      </div>
    );
  };

  // ============================================================================
  // 17. SLIDE-OVER SHOPPING CART DRAWER
  // ============================================================================
  const renderCartDrawer = () => {
    if (!cartOpen) return null;
    return (
      <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
        <div className="w-full max-w-md bg-[#0f111a] border-l border-white/10 h-full flex flex-col shadow-2xl">
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-purple-400" />
              <h2 className="text-lg font-black text-white">Your Cart ({cartTotals.totalItems})</h2>
            </div>
            <button onClick={() => setCartOpen(false)} className="p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <Gamepad2 className="w-12 h-12 text-gray-600 mx-auto" />
                <p className="text-sm text-gray-400">Your gaming cart is currently empty.</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.cartKey} className="flex gap-3 p-3 rounded-2xl bg-[#141829] border border-white/10">
                  <img src={item.image} alt={item.title} className="w-16 h-20 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-white truncate">{item.title}</div>
                    <div className="text-[11px] text-gray-400 truncate">{item.editionName} • {item.platform}</div>
                    <div className="text-sm font-extrabold text-emerald-400 mt-1">{formatINR(item.unitPrice * item.qty)}</div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2 bg-black/50 rounded-lg border border-white/10 px-1.5 py-0.5">
                        <button onClick={() => updateCartQty(item.cartKey, -1)} className="p-1 text-gray-300 hover:text-white">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-white px-1">{item.qty}</span>
                        <button onClick={() => updateCartQty(item.cartKey, 1)} className="p-1 text-gray-300 hover:text-white">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button onClick={() => removeFromCart(item.cartKey)} className="text-gray-500 hover:text-red-400 p-1">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-5 border-t border-white/10 bg-[#0a0c14] space-y-4">
              {/* Promo Code Input */}
              <div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Promo code (NEXUS10, WELCOME500)"
                    className="flex-1 bg-[#141829] border border-white/10 rounded-xl px-3 py-2 text-xs text-white uppercase font-mono"
                  />
                  <button
                    onClick={() => handleApplyCoupon()}
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-xs font-bold text-white"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-[11px] text-red-400 mt-1">{couponError}</p>}
                {appliedCoupon && (
                  <div className="flex items-center justify-between text-[11px] text-emerald-400 mt-1">
                    <span>Applied: {appliedCoupon.code} (-{formatINR(cartTotals.discount)})</span>
                    <button onClick={() => setAppliedCoupon(null)} className="underline">Remove</button>
                  </div>
                )}
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>{formatINR(cartTotals.subtotal)}</span>
                </div>
                {cartTotals.discount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Promo Discount</span>
                    <span>-{formatINR(cartTotals.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-400">
                  <span>GST (18%)</span>
                  <span>{formatINR(cartTotals.gst)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Delivery ({cartTotals.hasPhysical ? 'Physical Courier' : 'Instant Digital'})</span>
                  <span>{cartTotals.shipping === 0 ? 'FREE' : formatINR(cartTotals.shipping)}</span>
                </div>
                <div className="flex justify-between text-base font-black text-white pt-2 border-t border-white/10">
                  <span>Total Payable</span>
                  <span className="text-purple-400">{formatINR(cartTotals.grandTotal)}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setCartOpen(false);
                  setActivePage('CHECKOUT');
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-black text-sm shadow-lg"
              >
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ============================================================================
  // 18. SIDE-BY-SIDE GAME COMPARISON MODAL
  // ============================================================================
  const renderCompareModal = () => {
    if (!compareOpen) return null;
    const comparedItems = compareIds.map((id) => products.find((p) => p.id === id)).filter(Boolean);

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <div className="w-full max-w-4xl bg-[#0f111a] border border-cyan-500/30 rounded-3xl p-6 space-y-5 max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-white flex items-center gap-2">
              <Scale className="w-5 h-5 text-cyan-400" /> Side-by-Side Game & Spec Comparison
            </h2>
            <button onClick={() => setCompareOpen(false)} className="p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {comparedItems.length === 0 ? (
            <p className="text-sm text-gray-400 py-8 text-center">
              Click the scale icon on any game card to add up to 3 titles for comparison.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr>
                    <th className="p-3 text-gray-400 w-36">Attribute</th>
                    {comparedItems.map((item) => (
                      <th key={item.id} className="p-3 min-w-[200px]">
                        <div className="relative">
                          <img src={item.image} alt={item.title} className="w-full h-28 object-cover rounded-xl mb-2" />
                          <button
                            onClick={() => toggleCompare(item.id)}
                            className="absolute top-1.5 right-1.5 p-1 rounded-lg bg-black/75 text-gray-300 hover:text-red-400"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="text-sm font-black text-white">{item.title}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  <tr>
                    <td className="p-3 font-bold text-gray-400">Price</td>
                    {comparedItems.map((i) => <td key={i.id} className="p-3 font-black text-emerald-400 text-sm">{formatINR(i.price)}</td>)}
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-gray-400">Platforms</td>
                    {comparedItems.map((i) => <td key={i.id} className="p-3 text-gray-200">{i.platforms.join(', ')}</td>)}
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-gray-400">Format</td>
                    {comparedItems.map((i) => <td key={i.id} className="p-3 text-purple-300 font-semibold">{i.format}</td>)}
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-gray-400">Metacritic</td>
                    {comparedItems.map((i) => <td key={i.id} className="p-3 text-amber-400 font-bold">{i.metacritic} / 100</td>)}
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-gray-400">Rec. GPU</td>
                    {comparedItems.map((i) => <td key={i.id} className="p-3 text-gray-300">{i.sysReq?.rec?.gpu || 'N/A'}</td>)}
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-gray-400">Action</td>
                    {comparedItems.map((i) => (
                      <td key={i.id} className="p-3">
                        <button
                          onClick={() => {
                            addToCart(i, 0);
                            setCompareOpen(false);
                            setCartOpen(true);
                          }}
                          className="px-3.5 py-2 rounded-xl bg-purple-600 text-white font-bold"
                        >
                          Add to Cart
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ============================================================================
  // 19. AUTH MODAL (LOGIN / REGISTER / PASSWORD RESET)
  // ============================================================================
  const AuthModal = () => {
    const [mode, setMode] = useState('LOGIN'); // LOGIN, REGISTER, FORGOT
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    if (!authModalOpen) return null;

    const handleSubmit = (e) => {
      e.preventDefault();
      if (mode === 'FORGOT') {
        showToast(`Password reset link dispatched to ${email}`);
        setMode('LOGIN');
        return;
      }
      const displayName = mode === 'REGISTER' && name.trim() ? name.trim() : email.split('@')[0];
      setUser({
        name: displayName,
        email,
        phone: '9876543210',
        address: ''
      });
      setAuthModalOpen(false);
      showToast(`Welcome back, ${displayName}!`);
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <div className="w-full max-w-md bg-[#0f111a] border border-purple-500/30 rounded-3xl p-6 sm:p-8 space-y-5 relative">
          <button
            onClick={() => setAuthModalOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>

          <div>
            <h2 className="text-2xl font-black text-white">
              {mode === 'LOGIN' ? 'Sign In to Nexus Vault' : mode === 'REGISTER' ? 'Create Gamer Account' : 'Reset Password'}
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Access your Digital Key Library, Wishlist, and Order History
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === 'REGISTER' && (
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-3 text-sm text-white"
              />
            )}
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-3 text-sm text-white"
            />
            {mode !== 'FORGOT' && (
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full bg-[#141829] border border-white/10 rounded-xl px-4 py-3 text-sm text-white"
              />
            )}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-sm"
            >
              {mode === 'LOGIN' ? 'Sign In' : mode === 'REGISTER' ? 'Create Account' : 'Send Reset Link'}
            </button>
          </form>

          <div className="flex items-center justify-between text-xs text-gray-400 pt-2">
            {mode === 'LOGIN' ? (
              <>
                <button onClick={() => setMode('REGISTER')} className="text-purple-400 hover:underline">
                  New here? Create account
                </button>
                <button onClick={() => setMode('FORGOT')} className="hover:text-white">
                  Forgot password?
                </button>
              </>
            ) : (
              <button onClick={() => setMode('LOGIN')} className="text-purple-400 hover:underline">
                Already have an account? Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 20. FOOTER COMPONENT
  // ============================================================================
  const renderFooter = () => (
    <footer className="bg-[#05060a] border-t border-white/10 text-xs text-gray-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-white font-black text-base">
            <Gamepad2 className="w-5 h-5 text-purple-400" /> NEXUS VAULT
          </div>
          <p className="leading-relaxed">
            India’s premier digital & physical gaming store. Authorized keys for Steam, PlayStation, Xbox, Nintendo, and pro esports peripherals.
          </p>
          <div className="flex flex-wrap gap-2 pt-1 text-[10px] font-bold text-gray-300">
            <span className="px-2 py-1 rounded bg-white/5 border border-white/10">UPI / QR</span>
            <span className="px-2 py-1 rounded bg-white/5 border border-white/10">RAZORPAY</span>
            <span className="px-2 py-1 rounded bg-white/5 border border-white/10">RUPAY / VISA</span>
            <span className="px-2 py-1 rounded bg-white/5 border border-white/10">18% GST INVOICE</span>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-wider mb-3">Store Platforms</h4>
          <ul className="space-y-2">
            <li><button onClick={() => navigateToCatalogue({ platform: 'PC' })} className="hover:text-white">PC Digital Keys</button></li>
            <li><button onClick={() => navigateToCatalogue({ platform: 'PS5' })} className="hover:text-white">PlayStation 5 Games</button></li>
            <li><button onClick={() => navigateToCatalogue({ platform: 'Xbox Series X/S' })} className="hover:text-white">Xbox Series X/S</button></li>
            <li><button onClick={() => navigateToCatalogue({ platform: 'Nintendo Switch' })} className="hover:text-white">Nintendo Switch</button></li>
            <li><button onClick={() => navigateToCatalogue({ priceTier: 'UNDER_499' })} className="hover:text-emerald-400">Games Under ₹499</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-wider mb-3">Customer Care</h4>
          <ul className="space-y-2">
            <li><button onClick={() => { setInfoSubpage('SUPPORT'); setActivePage('INFO'); }} className="hover:text-white">Support & FAQ</button></li>
            <li><button onClick={() => { setInfoSubpage('CONTACT'); setActivePage('INFO'); }} className="hover:text-white">Contact Us</button></li>
            <li><button onClick={() => setActivePage('ACCOUNT')} className="hover:text-white">Track Orders & Digital Keys</button></li>
            <li><button onClick={() => { setInfoSubpage('STACK'); setActivePage('INFO'); }} className="hover:text-cyan-400">Production API & .env Setup</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-wider mb-3">Policies & Legal</h4>
          <ul className="space-y-2">
            <li><button onClick={() => { setInfoSubpage('ABOUT'); setActivePage('INFO'); }} className="hover:text-white">About Us</button></li>
            <li><button onClick={() => { setInfoSubpage('TERMS'); setActivePage('INFO'); }} className="hover:text-white">Terms & Conditions</button></li>
            <li><button onClick={() => { setInfoSubpage('PRIVACY'); setActivePage('INFO'); }} className="hover:text-white">Privacy Policy</button></li>
            <li><button onClick={() => { setInfoSubpage('REFUND'); setActivePage('INFO'); }} className="hover:text-white">Refund & Cancellation Policy</button></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-4 px-4 text-center text-[11px] text-gray-500">
        © 2026 NEXUS VAULT Gaming Retail India. All game titles, trademarks, and cover artwork belong to their respective publishers.
      </div>
    </footer>
  );

  // ============================================================================
  // 21. ROOT RENDER
  // ============================================================================
  return (
    <div className="min-h-screen bg-[#07080d] text-gray-100 font-sans selection:bg-purple-600 selection:text-white flex flex-col">
      {renderNavbar()}

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl shadow-2xl border backdrop-blur-xl text-xs font-bold flex items-center gap-2.5 transition-all ${
            toast.type === 'error'
              ? 'bg-red-950/90 border-red-500 text-red-200'
              : 'bg-[#141829]/95 border-purple-500 text-white'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-red-400" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Main Dynamic Viewport */}
      <main className="flex-1">
        {activePage === 'HOME' && renderHomepage()}
        {activePage === 'CATALOGUE' && renderCatalogue()}
        {activePage === 'PRODUCT' && <ProductDetailView />}
        {activePage === 'CHECKOUT' && <CheckoutView />}
        {activePage === 'ACCOUNT' && <AccountView />}
        {activePage === 'WISHLIST' && <WishlistView />}
        {activePage === 'DEALS' && <DealsView />}
        {activePage === 'ADMIN' && <AdminDashboardView />}
        {activePage === 'INFO' && <InfoPagesView />}
      </main>

      {renderFooter()}
      {renderCartDrawer()}
      {renderCompareModal()}
      <AuthModal />
    </div>
  );
}