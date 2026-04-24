export const INITIAL_GUIDES = {
  planting: {
    heroTitle: "Potato Planting Guide",
    heroSubtitle: "Complete guide to timing, varieties, and precision planting.",
    cards: [
      { id: "best-time", title: "Best Time to Plant", imageKey: "best-time" },
      { id: "varieties", title: "Choosing Potato Varieties", imageKey: "varieties" },
      { id: "land-prep", title: "Land Preparation & Spacing", imageKey: "land-prep" },
      { id: "planting-methods", title: "Planting Methods", imageKey: "methods" }
    ],
    sections: [
      {
        id: "best-time",
        title: "Best Time to Plant",
        items: [
          { label: "Ideal Soil Temperature", text: "Plant when soil reaches 8°C–10°C for several consecutive days. Avoid planting in cold or excessively wet soil as seeds may rot." },
          { label: "Why Timing Matters", text: "Planting in warm, moderately moist soil ensures uniform sprouting and strong early establishment before pest pressure rises." },
          { label: "Sprouting Seed Potatoes", text: "Chitting (pre-sprouting) your seed potatoes in a cool, light place for 3-4 weeks before planting gives them a head start." },
          { label: "Best Field Location", text: "Prioritize well-drained loamy or sandy-loam soils and avoid low-lying depressions prone to early-season waterlogging." },
          { label: "Aligning With Rainfall", text: "Match your planting window to your region's rainfall pattern so the crop receives adequate moisture during tuber initiation." }
        ],
        explanation: "Timing is critical for potatoes. Planting too early into cold, wet soil can lead to seed piece decay and poor emergence. Delaying too much may expose the maturing plants to high heat or drought stress during tuber bulking."
      },
      {
        id: "varieties",
        title: "Choosing Potato Varieties",
        items: [
          { label: "Types of Varieties", text: "Varieties are categorized by maturity: Early (80-90 days), Medium (90-110 days), and Late (110-130 days)." },
          { label: "Why Variety Selection Is Critical", text: "Your choice determines yield potential, disease resistance (like Late Blight tolerance), and culinary use (boiling, frying, or crisps)." },
          { label: "Certified Seed Importance", text: "Always purchase 'Certified Seed Potatoes'. Using uncertified farm-saved seeds risks spreading devastating viral and bacterial diseases." },
          { label: "When to Purchase Seeds", text: "Buy from certified dealers well before the planting season begins to allow time for chitting (sprouting) before sowing." },
          { label: "Matching Altitude & Climate", text: "High-altitude farms are ideal for potato cultivation. Lowland farms perform best with fast-growing, heat-tolerant early varieties." }
        ],
        explanation: "Variety selection sets the foundation of your harvest. Select a variety that matches your local climate, soil type, and market demand, ensuring it has strong resistance to common regional diseases."
      },
      {
        id: "land-prep",
        title: "Land Preparation & Spacing",
        items: [
          { label: "Tillage Depth & Technique", text: "Till deeply to 20–30 cm. Potatoes need loose, friable soil to expand their tubers without physical resistance." },
          { label: "Benefits of Deep Tillage", text: "Loose soil improves root aeration, prevents tuber malformation, and ensures good water drainage, protecting against tuber rot." },
          { label: "Incorporating Organic Matter", text: "Mix well-rotted compost or manure into the soil weeks before planting. Avoid fresh manure as it can increase Common Scab." },
          { label: "Correct Row Spacing", text: "Space rows roughly 75 cm apart to provide enough soil for ridging later. This prevents greening of tubers." },
          { label: "Plant Spacing", text: "Space seed potatoes 25–30 cm apart within the rows for optimal tuber size and canopy development." }
        ],
        explanation: "A well-prepared, deep, and loose seedbed is essential. Compacted soil restricts tuber growth, leading to small or deformed potatoes. Proper row spacing allows enough room for earth-up operations during the vegetative stage."
      },
      {
        id: "planting-methods",
        title: "Planting Methods",
        items: [
          { label: "Planting Depth", text: "Plant seed potatoes at a depth of 10–15 cm in furrows. The 'eyes' or sprouts should face upward." },
          { label: "Ridging / Earthing Up", text: "As the plant grows, pull soil up around the base of the stem to form ridges. This protects developing tubers from sunlight." },
          { label: "Optimal Planting Moment", text: "Sow immediately after soil preparation when moisture is adequate, covering seeds carefully without compacting the soil above them." },
          { label: "Seeding Method Options", text: "Most farmers plant manually in trenches or use mechanized potato planters that automatically space and cover the seeds." },
          { label: "Handling Cut Seed Pieces", text: "If cutting large seed potatoes, ensure each piece has 1-2 strong 'eyes' and let them heal (suberize) for a few days before planting." }
        ],
        explanation: "Proper depth and ridging are fundamental. If tubers develop too close to the surface, exposure to sunlight causes them to turn green and produce solanine, making them toxic and unmarketable."
      }
    ]
  },
  care: {
    heroTitle: "Potato Crop Care & Maintenance",
    heroSubtitle: "Optimize your harvest with professional management during the critical growth phases.",
    steps: [
      { id: "watering", title: "Watering & Irrigation", description: "Managing moisture for peak yield.", imageKey: "watering", accent: "mint" },
      { id: "fertilizer", title: "Fertilizer Application", description: "Fueling growth with nutrients.", imageKey: "fertilizer", accent: "gold" },
      { id: "weeding", title: "Weed Control & Ridging", description: "Protecting resources and tubers.", imageKey: "weeding", accent: "mint" }
    ],
    sections: [
      {
        id: "watering",
        badge: "Watering & Irrigation",
        title: "How to Master Moisture Control",
        items: [
          { label: "Most Critical Growth Stage", text: "Tuber initiation and tuber bulking are the peak water-demand periods. Drought stress here drastically reduces yield and causes malformed tubers." },
          { label: "Why Potato Is Water-Sensitive", text: "Potatoes have shallow, inefficient root systems. They rely on consistent moisture in the top 30-40 cm of soil to thrive." },
          { label: "Recommended Irrigation Method", text: "Drip or furrow irrigation delivers water directly to the roots. Overhead sprinklers can create humid canopies that encourage Late Blight." },
          { label: "Avoiding Fluctuations", text: "Irregular watering (dry periods followed by heavy watering) leads to physiological disorders like hollow heart and tuber cracking." },
          { label: "End of Season Strategy", text: "Stop watering 2-3 weeks before harvest to allow the vines to die back naturally and the potato skins to set (harden)." }
        ],
        expertTip: "Professional Tip: Consistent, even moisture is the secret to perfectly shaped, blemish-free potatoes."
      },
      {
        id: "fertilizer",
        badge: "Fertilizer Application",
        title: "Maximizing Nutrient Efficiency",
        items: [
          { label: "Best Fertilizer at Planting", text: "Apply a balanced NPK fertilizer (e.g., 17:17:17) in the furrows at planting, mixing it slightly with soil so it doesn't burn the seed." },
          { label: "Optimal Topdressing Timing", text: "Top-dress with Nitrogen (like CAN) just before the main earthing-up (hilling) operation, roughly 4 weeks after emergence." },
          { label: "Role of Each Nutrient", text: "Nitrogen drives canopy growth. Phosphorus is crucial for early root and tuber development. Potassium ensures large tubers and good storage quality." },
          { label: "Calcium Importance", text: "Adequate calcium prevents internal defects and improves skin finish. Incorporate lime early if soils are acidic." },
          { label: "Avoid Over-Fertilizing", text: "Too much late-season Nitrogen delays tuber maturity, reduces skin set, and lowers specific gravity (starch content)." }
        ],
        expertTip: "Professional Tip: Potatoes extract large amounts of Potassium. If leaves show brown margins, they may be Potassium deficient."
      },
      {
        id: "weeding",
        badge: "Weed Control & Ridging",
        title: "The Fight for Resources",
        items: [
          { label: "First Weeding Window", text: "Begin weeding within 2–3 weeks of emergence to eliminate competition for water and nutrients." },
          { label: "The Hilling Process", text: "Hilling (earthing up) is unique to potatoes. Pull loose soil from the row centers up around the stems as they grow." },
          { label: "Why Hilling is Necessary", text: "It creates a loose environment for tuber expansion, controls weeds, and buries forming tubers to prevent sunlight exposure (greening)." },
          { label: "Natural Weed Suppression", text: "Once the potato canopy closes, the dense shade naturally suppresses further weed germination." },
          { label: "Chemical Control", text: "If using herbicides, apply pre-emergence sprays soon after planting. Avoid post-emergence sprays that might stunt the crop." }
        ],
        expertTip: "Professional Tip: Complete your final hilling before the plants begin to flower, as late root disturbance reduces yield."
      }
    ]
  },
  harvest: {
    heroTitle: "Potato Harvesting Guide",
    heroSubtitle: "Turn your hard work into a high-quality yield with professional harvesting and storage.",
    steps: [
      { id: "timing", title: "Timing & Maturity", description: "Identifying the perfect window for maximum quality.", imageKey: "timing", accent: "gold" },
      { id: "methods", title: "Harvesting Methods", description: "Precision manual and mechanical techniques.", imageKey: "methods", accent: "mint" },
      { id: "storage", title: "Handling & Storage", description: "Ensuring long-term safety and quality preservation.", imageKey: "storage", accent: "gold" }
    ],
    sections: [
      {
        id: "timing",
        badge: "Timing & Maturity",
        title: "How to Identify Physiological Maturity",
        items: [
          { label: "Vine Senescence", text: "Watch for the vines to turn yellow and naturally die back. This signals the plant has stopped tuber growth." },
          { label: "Skin Set (Curing)", text: "After vines die, leave tubers in the ground for 10-14 days. This 'cures' the potatoes, hardening their skins to prevent storage rot." },
          { label: "Testing Skin Set", text: "Dig up a test tuber and rub the skin with your thumb. If the skin peels off easily, they need more time in the soil." },
          { label: "Early Harvest for 'New Potatoes'", text: "You can harvest early while vines are green for small 'new potatoes', but these must be consumed immediately." },
          { label: "Weather Considerations", text: "Harvest when the soil is relatively dry. Wet soil sticks to tubers and encourages bacterial rot during storage." }
        ],
        expertTip: "Professional Tip: If vines don't die naturally due to late nitrogen or weather, farmers often use chemical desiccants or slash the vines to force skin set."
      },
      {
        id: "methods",
        badge: "Harvesting Methods",
        title: "Precision Manual and Mechanical Tools",
        items: [
          { label: "Manual Harvesting Technique", text: "Use a digging fork, inserting it well outside the potato hill and lifting from beneath to avoid spearing the tubers." },
          { label: "Danger of Bruising", text: "Potatoes bruise easily, even if the skin isn't broken. Handle them gently like eggs. Bruises turn into black spots and cause rot." },
          { label: "Mechanical Harvesters", text: "Ensure harvester chains are padded and drop heights are kept under 6 inches to minimize mechanical damage." },
          { label: "Field Curing", text: "Allow dug tubers to sit on the soil surface for 1-2 hours to let the skin dry, but never leave them exposed to hot midday sun." },
          { label: "Sorting at Harvest", text: "Immediately discard potatoes that are diseased, cut, or heavily bruised to prevent them from rotting the rest of the batch." }
        ],
        expertTip: "Professional Tip: Try to harvest during cooler parts of the day. Warm tubers are more susceptible to bruising and rot."
      },
      {
        id: "storage",
        badge: "Handling & Storage",
        title: "Ensuring Long-Term Safety",
        items: [
          { label: "Storage Environment", text: "Store potatoes in a cool (4°C–10°C), dark, and well-ventilated area with high humidity (90-95%) to prevent shrinkage." },
          { label: "The Danger of Light", text: "Never expose stored potatoes to light. Light causes them to photosynthesize, turning green and producing toxic solanine." },
          { label: "Do Not Wash Before Storage", text: "Never wash potatoes before storing them; moisture encourages bacterial soft rot. Just gently brush off dry dirt." },
          { label: "Initial Healing Period", text: "Keep newly stored potatoes slightly warmer for the first two weeks to allow any minor nicks and cuts to heal over." },
          { label: "Separate from Certain Fruits", text: "Do not store potatoes near apples, bananas, or onions. These emit ethylene gas, which causes potatoes to sprout prematurely." }
        ],
        expertTip: "Professional Tip: Check your stored potatoes regularly. One rotting potato can quickly spread disease to the entire batch."
      }
    ]
  },
  pests: {
    heroTitle: "Potato Pest & Disease Defense",
    heroSubtitle: "Implement a professional 'Crop Defense' strategy to protect your yields from evolving threats.",
    steps: [
      { id: "pests", title: "Common Pests", description: "Managing Potato Moths, Beetles, and Nematodes.", imageKey: "pests", accent: "alert" },
      { id: "diseases", title: "Common Diseases", description: "Identifying and treating Late Blight and Scab.", imageKey: "diseases", accent: "caution" },
      { id: "ipm", title: "Integrated Pest Management", description: "A proactive 'Crop Defense' strategy for long-term health.", imageKey: "ipm", accent: "safe" }
    ],
    sections: [
      {
        id: "pests",
        badge: "Common Pests",
        title: "Defending Against Insect Threats",
        items: [
          { label: "Potato Tuber Moth", text: "Larvae mine leaves and bore into tubers, leaving dark tunnels. Use deep planting, proper earthing up, and pheromone traps." },
          { label: "Colorado Potato Beetle", text: "These striped beetles and their red larvae can rapidly defoliate plants. Use crop rotation and targeted insecticides if numbers exceed thresholds." },
          { label: "Aphids", text: "While their feeding damage is minor, aphids are dangerous vectors for severe viral diseases like Potato Leafroll Virus (PLRV). Control them early." },
          { label: "Root-Knot Nematodes", text: "Microscopic worms cause galls on roots and bumpy, unmarketable tubers. Rely on strict crop rotation with non-host crops." },
          { label: "Wireworms", text: "Larvae of click beetles bore perfectly round holes into tubers. Avoid planting potatoes in fields that were recently pasture grass." }
        ],
        expertTip: "Defense Tip: Good ridging/earthing up physically blocks the Potato Tuber Moth from reaching the tubers to lay eggs."
      },
      {
        id: "diseases",
        badge: "Common Diseases",
        title: "Late Blight & Bacterial Wilt Management",
        items: [
          { label: "Late Blight (Phytophthora)", text: "The most destructive potato disease. Look for water-soaked spots on leaves and white mold. Requires preventative fungicide sprays and resistant varieties." },
          { label: "Early Blight", text: "Characterized by brown, concentric 'bullseye' spots on older leaves. Keep plants well-fertilized to resist infection." },
          { label: "Bacterial Wilt", text: "Causes sudden wilting of the plant while green. Cut stems emit a milky ooze. Use certified seeds and rotate crops immediately." },
          { label: "Common Scab", text: "Causes corky, raised blemishes on tuber skin. It thrives in dry, alkaline soils. Keep soil consistently moist during tuber initiation." },
          { label: "Viral Diseases", text: "Viruses like PVY cause stunted growth and crinkled leaves. There is no cure; infected plants must be uprooted (rogued) and destroyed." }
        ],
        expertTip: "Defense Tip: Late Blight can destroy a crop in days during cool, wet weather. Spraying must be preventative, before symptoms explode."
      },
      {
        id: "ipm",
        badge: "Integrated Pest Management (IPM)",
        title: "Proactive Crop Defense",
        items: [
          { label: "The Foundation: Certified Seed", text: "The vast majority of potato diseases are seed-borne. Using certified clean seed is the single most important IPM step." },
          { label: "Crop Rotation", text: "Never plant potatoes (or related crops like tomatoes, peppers) in the same field year after year. A 3-4 year rotation breaks disease cycles." },
          { label: "Field Sanitation", text: "Remove 'volunteer' potatoes from previous seasons and destroy cull piles, as these harbor blights and viruses." },
          { label: "Scouting and Roguing", text: "Walk your fields weekly. If you spot virus-infected or severely diseased plants, pull them up completely and burn them." },
          { label: "Balanced Use of Chemicals", text: "Use chemicals judiciously to avoid creating resistant pest populations and to protect natural predators like ladybugs." }
        ],
        expertTip: "Defense Tip: Healthy, stress-free plants grown in fertile soil with proper moisture are naturally more resistant to both pests and diseases."
      }
    ]
  }
};
