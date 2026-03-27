export const destinations = {
    bali: {
        id: 'bali',
        name: 'Bali',
        country: 'Indonesia',
        tagline: 'Spirituality, Surf, and Sun-Drenched Rice Paddies',
        tags: ['🌴 Tropical', '🛕 Cultural', '🏄 Adventure', '🧘 Wellness', '⭐ 4.9/5'],
        heroImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=2000&q=90',
        description: 'Bali is an Indonesian island known for its forested volcanic mountains, iconic rice paddies, beaches, and coral reefs. The island is home to religious sites such as cliffside Uluwatu Temple.',
        facts: [
            { icon: '🌡️', label: 'Best Season', val: 'April – October' },
            { icon: '💱', label: 'Currency', val: 'IDR (Rupiah)' },
            { icon: '⏰', label: 'Time Zone', val: 'WITA (UTC+8)' },
            { icon: '✈️', label: 'Nearest Airport', val: 'Ngurah Rai International' }
        ],
        packages: [
            {
                title: 'Ubud Spiritual Escape',
                duration: '5 Days',
                price: 899,
                rating: '4.9',
                img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=700&q=80',
                includes: ['Temple Tours', 'Yoga Retreat', 'Rice Terrace Trek'],
            },
            {
                title: 'Coastal Surf Safari',
                duration: '7 Days',
                price: 1190,
                rating: '4.8',
                img: 'https://images.unsplash.com/photo-1510525009512-ad7fc4a28d83?w=700&q=80',
                includes: ['Surf Lessons', 'Seminyak Beach', 'Sunset Cruise'],
            },
            {
                title: 'Island Hopping Gili',
                duration: '6 Days',
                price: 1050,
                rating: '4.9',
                img: 'https://images.unsplash.com/photo-1582553578880-31e5e8c95ece?w=700&q=80',
                includes: ['Snorkelling', 'Gili Trawangan', 'Glass-bottom Boat'],
            }
        ],
        experiences: [
            { icon: '🛕', title: 'Temple Visits', desc: 'Explore sacred Pura Besakih and Tanah Lot.' },
            { icon: '🏄', title: 'World-Class Surf', desc: 'Beginner-friendly breaks at Kuta & Canggu.' },
            { icon: '🌾', title: 'Rice Paddy Treks', desc: 'Walk the iconic Tegallalang terraces.' },
            { icon: '🌺', title: 'Spa & Wellness', desc: 'Balinese massage and luxury spa experiences.' },
            { icon: '🍲', title: 'Culinary Tours', desc: 'Cooking classes and vibrant night markets.' },
            { icon: '🤿', title: 'Dive & Snorkel', desc: 'Crystal waters of Amed and Menjangan Island.' }
        ],
        gallery: [
            { url: 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=500&q=80', caption: 'Rice Terraces, Ubud' },
            { url: 'https://images.unsplash.com/photo-1559628233-100c798642d8?w=500&q=80', caption: 'Tanah Lot Temple' },
            { url: 'https://images.unsplash.com/photo-1562602833-0f4ab2fc46e5?w=500&q=80', caption: 'Seminyak Beach' },
            { url: 'https://images.unsplash.com/photo-1573790387438-4da905039392?w=500&q=80', caption: 'Sacred Monkey Forest' },
            { url: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=500&q=80', caption: 'Balinese Sunset' },
            { url: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=500&q=80', caption: 'Nusa Dua Waters' }
        ]
    },
    paris: {
        id: 'paris',
        name: 'Paris',
        country: 'France',
        tagline: 'Art, Romance, and World-Class Gastronomy',
        tags: ['🥐 Culinary', '🎨 Art & Culture', '💖 Romantic', '🏛️ Historic', '⭐ 4.8/5'],
        heroImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=2000&q=90',
        description: 'Paris, France\'s capital, is a major European city and a global center for art, fashion, gastronomy and culture. Its 19th-century cityscape is crisscrossed by wide boulevards and the River Seine.',
        facts: [
            { icon: '🌡️', label: 'Best Season', val: 'April – June, Sept – Oct' },
            { icon: '💱', label: 'Currency', val: 'EUR (€)' },
            { icon: '⏰', label: 'Time Zone', val: 'CET (UTC+1)' },
            { icon: '✈️', label: 'Nearest Airport', val: 'Charles de Gaulle (CDG)' }
        ],
        packages: [
            {
                title: 'Classic Romance Weekend',
                duration: '3 Days',
                price: 850,
                rating: '4.8',
                img: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce782f?w=700&q=80',
                includes: ['Eiffel Tower Dining', 'Seine River Cruise', 'Montmartre Tour'],
            },
            {
                title: 'Art & History Immersion',
                duration: '5 Days',
                price: 1200,
                rating: '4.9',
                img: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=700&q=80',
                includes: ['Louvre Priority Access', 'Versailles Trip', 'Musee d\'Orsay'],
            },
            {
                title: 'Gourmet Paris Experience',
                duration: '4 Days',
                price: 1100,
                rating: '4.9',
                img: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?w=700&q=80',
                includes: ['Baking Masterclass', 'Wine Tasting', 'Michelin Star Dinner'],
            }
        ],
        experiences: [
            { icon: '🗼', title: 'Eiffel Tower', desc: 'Views from the iconic wrought-iron lattice tower.' },
            { icon: '🎨', title: 'The Louvre', desc: 'Home to the Mona Lisa and Venus de Milo.' },
            { icon: '🥖', title: 'French Cafés', desc: 'Croissants and espresso in Saint-Germain.' },
            { icon: '🏰', title: 'Palace of Versailles', desc: 'Opulent history just outside the city.' },
            { icon: '🛍️', title: 'Champs-Élysées', desc: 'Luxury shopping and the Arc de Triomphe.' },
            { icon: '🛥️', title: 'Seine Cruises', desc: 'Romantic twilight boat rides through the city core.' }
        ],
        gallery: [
            { url: 'https://images.unsplash.com/photo-1543305113-82aa376d41a8?w=500&q=80', caption: 'Eiffel Tower View' },
            { url: 'https://images.unsplash.com/photo-1522093008174-be6e200bc711?w=500&q=80', caption: 'The Louvre Museum' },
            { url: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?w=500&q=80', caption: 'Seine River' },
            { url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500&q=80', caption: 'Arc de Triomphe' },
            { url: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=500&q=80', caption: 'Montmartre Street' },
            { url: 'https://images.unsplash.com/photo-1471623432079-b009d30b6729?w=500&q=80', caption: 'Riverside Walk' }
        ]
    },
    dubai: {
        id: 'dubai',
        name: 'Dubai',
        country: 'UAE',
        tagline: 'Modern Luxury and Desert Adventures',
        tags: ['🏙️ Modern', '🏎️ Luxury', '🏜️ Desert', '🛍️ Shopping', '⭐ 4.9/5'],
        heroImage: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=2000&q=90',
        description: 'Dubai is a city and emirate in the United Arab Emirates known for luxury shopping, ultramodern architecture and a lively nightlife scene.',
        facts: [
            { icon: '🌡️', label: 'Best Season', val: 'November – March' },
            { icon: '💱', label: 'Currency', val: 'AED (Dirham)' },
            { icon: '⏰', label: 'Time Zone', val: 'GST (UTC+4)' },
            { icon: '✈️', label: 'Nearest Airport', val: 'Dubai International (DXB)' }
        ],
        packages: [
            {
                title: 'Desert Safari & Stars',
                duration: '2 Days',
                price: 350,
                rating: '4.8',
                img: 'https://images.unsplash.com/photo-1542317148-8dfbfb26ca6c?w=700&q=80',
                includes: ['Dune Bashing', 'Bedouin Camp Dinner', 'Stargazing'],
            },
            {
                title: 'Ultimate Luxury City Tour',
                duration: '4 Days',
                price: 1800,
                rating: '4.9',
                img: 'https://images.unsplash.com/photo-1528702748617-c64d49f918af?w=700&q=80',
                includes: ['Burj Khalifa VIP', 'Helicopter Ride', 'Yacht Cruise'],
            },
            {
                title: 'Shopping & Leisure Getaway',
                duration: '5 Days',
                price: 1300,
                rating: '4.7',
                img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=700&q=80',
                includes: ['Dubai Mall Access', 'Ski Dubai Pass', 'Atlantis Aquaventure'],
            }
        ],
        experiences: [
            { icon: '🏙️', title: 'Burj Khalifa', desc: 'Witness views from the tallest building in the world.' },
            { icon: '🏜️', title: 'Desert Safaris', desc: 'Thrilling off-road adventures and camel rides.' },
            { icon: '🛍️', title: 'Dubai Mall', desc: 'Endless high-end retail and indoor aquariums.' },
            { icon: '🏖️', title: 'Palm Jumeirah', desc: 'Luxurious beachfront resorts and waterparks.' },
            { icon: '🚤', title: 'Marina Cruises', desc: 'Dine on board traditional dhows amidst skyscrapers.' },
            { icon: '🕌', title: 'Old Dubai', desc: 'Gold and Spice Souks along the Dubai Creek.' }
        ],
        gallery: [
            { url: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=500&q=80', caption: 'Dubai Skyline' },
            { url: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=500&q=80', caption: 'Burj Al Arab' },
            { url: 'https://images.unsplash.com/photo-1542317148-8dfbfb26ca6c?w=500&q=80', caption: 'Desert Safari' },
            { url: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?w=500&q=80', caption: 'Dubai Marina' },
            { url: 'https://images.unsplash.com/photo-1507747867623-2895fc2416f4?w=500&q=80', caption: 'Palm Jumeirah' },
            { url: 'https://images.unsplash.com/photo-1528702748617-c64d49f918af?w=500&q=80', caption: 'Burj Khalifa' }
        ]
    },
    yosemite: {
        id: 'yosemite',
        name: 'Yosemite',
        country: 'USA',
        tagline: 'Awe-Inspiring Granite Cliffs and Waterfalls',
        tags: ['🌲 Nature', '⛺ Camping', '🥾 Hiking', '📸 Photography', '⭐ 4.9/5'],
        heroImage: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=2000&q=90',
        description: 'Yosemite National Park is in California’s Sierra Nevada mountains. It’s famed for its giant, ancient sequoia trees, and for Tunnel View, the iconic vista of towering Bridalveil Fall and the granite cliffs of El Capitan and Half Dome.',
        facts: [
            { icon: '🌡️', label: 'Best Season', val: 'May – September' },
            { icon: '💱', label: 'Currency', val: 'USD ($)' },
            { icon: '⏰', label: 'Time Zone', val: 'PST (UTC-8)' },
            { icon: '✈️', label: 'Nearest Airport', val: 'Fresno Yosemite (FAT)' }
        ],
        packages: [
            {
                title: 'Half Dome Hiking Challenge',
                duration: '3 Days',
                price: 550,
                rating: '4.9',
                img: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=700&q=80',
                includes: ['Guided Ascent', 'Permit Included', 'Basecamp Setup'],
            },
            {
                title: 'Yosemite Photography Tour',
                duration: '4 Days',
                price: 850,
                rating: '4.8',
                img: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=700&q=80',
                includes: ['Sunrise Sessions', 'Pro Coaching', 'Valley Floor Tour'],
            },
            {
                title: 'Family Cabin Retreat',
                duration: '5 Days',
                price: 1200,
                rating: '4.7',
                img: 'https://images.unsplash.com/photo-1510312603814-1e5b229f3dcb?w=700&q=80',
                includes: ['Log Cabin', 'Sequoia Groves', 'Ranger Lead Bonfire'],
            }
        ],
        experiences: [
            { icon: '⛰️', title: 'Half Dome', desc: 'A challenging hike up an iconic granite dome.' },
            { icon: '💦', title: 'Yosemite Falls', desc: 'One of the tallest waterfalls in North America.' },
            { icon: '🌲', title: 'Mariposa Grove', desc: 'Wander among giant ancient sequoias.' },
            { icon: '🧗', title: 'El Capitan', desc: 'Watch world-class rock climbers take on the wall.' },
            { icon: '🏔️', title: 'Glacier Point', desc: 'Breathtaking panoramic views of the valley.' },
            { icon: '📸', title: 'Tunnel View', desc: 'The classic Ansel Adams landscape shot.' }
        ],
        gallery: [
            { url: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=500&q=80', caption: 'Yosemite Valley' },
            { url: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=500&q=80', caption: 'Half Dome' },
            { url: 'https://images.unsplash.com/photo-1510312603814-1e5b229f3dcb?w=500&q=80', caption: 'Giant Sequoias' },
            { url: 'https://images.unsplash.com/photo-1527027142415-df710fbb9f7c?w=500&q=80', caption: 'Yosemite Falls' },
            { url: 'https://images.unsplash.com/photo-1457459686225-c75bbcebab76?w=500&q=80', caption: 'El Capitan' },
            { url: 'https://images.unsplash.com/photo-1502472621453-43ef0c74ac9f?w=500&q=80', caption: 'Vernal Fall' }
        ]
    }
};
