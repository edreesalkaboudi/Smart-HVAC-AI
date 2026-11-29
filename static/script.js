// =====================================================
// Smart HVAC AI - Frontend Controller
// =====================================================


// =====================================================
// Product Settings
// =====================================================

const productSettings = {

    "لقاحات": {
        min: 2,
        max: 8
    },

    "أدوية عادية": {
        min: 18,
        max: 24
    },

    "مستلزمات طبية": {
        min: 20,
        max: 26
    },

    "طماطم": {
        min: 20,
        max: 30
    },

    "فواكه": {
        min: 20,
        max: 30
    },

    "قمح": {
        min: 15,
        max: 25
    }
};


// =====================================================
// Global Variables
// =====================================================

const zones = [];

let systemRunning = false;


// =====================================================
// Generate Initial Temperature
// Range: -10°C to 50°C
// =====================================================

function generateInitialTemperature() {

    const temperature =
        Math.random() * (50 - (-10)) + (-10);

    return Number(temperature.toFixed(1));
}


// =====================================================
// Create Six Zones
// =====================================================

function createZones() {

    const container =
        document.getElementById("zonesContainer");

    const products =
        Object.keys(productSettings);


    for (let i = 1; i <= 6; i++) {

        const defaultProduct =
            products[i - 1];

        const settings =
            productSettings[defaultProduct];

        const defaultTemp =
            generateInitialTemperature();


        zones.push({

            id: i,

            product: defaultProduct,

            currentTemp: defaultTemp,

            action: 0,

            running: false

        });


        const card =
            document.createElement("div");

        card.className =
            "zone-card off";

        card.id =
            `zone-${i}`;


        card.innerHTML = `

            <div class="zone-header">

                <div class="zone-title">
                    Zone ${i}
                </div>

                <div class="zone-number">
                    HVAC UNIT ${i}
                </div>

            </div>


            <select
                class="product-select"
                id="product-${i}"
            >

                ${products
                    .map(product => `

                        <option
                            value="${product}"
                            ${product === defaultProduct
                                ? "selected"
                                : ""}
                        >
                            ${product}
                        </option>

                    `)
                    .join("")}

            </select>


            <div class="product-range">

                <span>
                    MIN:
                    <strong id="min-${i}">
                        ${settings.min}°C
                    </strong>
                </span>

                <span>
                    MAX:
                    <strong id="max-${i}">
                        ${settings.max}°C
                    </strong>
                </span>

            </div>


            <div class="temperature-box">

                <div class="temp-label">
                    CURRENT TEMPERATURE
                </div>

                <div
                    class="temperature"
                    id="display-${i}"
                >
                    ${defaultTemp.toFixed(1)}°C
                </div>

            </div>


            <div
                class="hvac-device"
                id="device-${i}"
            >

                <div
                    class="device-icon"
                    id="icon-${i}"
                >
                    🟢
                </div>

                <div
                    class="device-name"
                    id="device-name-${i}"
                >
                    HVAC OFF
                </div>

            </div>


            <div
                class="action-status action-off"
                id="action-${i}"
            >
                🟢 OFF
            </div>


            <div class="agent-indicator">

                <span class="agent-dot"></span>

                AI AGENT MONITORING

            </div>

        `;


        container.appendChild(card);


        const select =
            document.getElementById(`product-${i}`);


        select.addEventListener(
            "change",
            () => {

                updateProduct(
                    i,
                    select.value
                );

            }
        );

    }

}


// =====================================================
// Update Product
// =====================================================

function updateProduct(zoneId, product) {

    const settings =
        productSettings[product];

    const zone =
        zones[zoneId - 1];


    zone.product =
        product;


    document.getElementById(
        `min-${zoneId}`
    ).textContent =
        settings.min + "°C";


    document.getElementById(
        `max-${zoneId}`
    ).textContent =
        settings.max + "°C";


    document.getElementById(
        `display-${zoneId}`
    ).textContent =
        zone.currentTemp.toFixed(1) + "°C";

}


// =====================================================
// Send Zone Data to Flask / AI Model
// =====================================================

async function predictZone(zone) {

    const settings =
        productSettings[zone.product];


    const response =
        await fetch(
            "/predict",
            {

                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({

                    zone_id:
                        zone.id,

                    product_type:
                        zone.product,

                    min_temp:
                        settings.min,

                    max_temp:
                        settings.max,

                    current_temp:
                        zone.currentTemp

                })

            }
        );


    if (!response.ok) {

        throw new Error(
            "Prediction request failed"
        );

    }


    return await response.json();

}


// =====================================================
// Update Zone UI
// =====================================================

function updateZoneUI(zone, result) {

    const card =
        document.getElementById(
            `zone-${zone.id}`
        );


    const display =
        document.getElementById(
            `display-${zone.id}`
        );


    const action =
        document.getElementById(
            `action-${zone.id}`
        );


    const icon =
        document.getElementById(
            `icon-${zone.id}`
        );


    const deviceName =
        document.getElementById(
            `device-name-${zone.id}`
        );


    display.textContent =
        zone.currentTemp.toFixed(1) + "°C";


    card.classList.remove(
        "heating",
        "cooling",
        "off"
    );


    card.classList.remove(
        "active"
    );


    action.classList.remove(
        "action-heating",
        "action-cooling",
        "action-off"
    );


    if (result.action === 1) {

        card.classList.add(
            "heating",
            "active"
        );


        action.classList.add(
            "action-heating"
        );


        icon.textContent =
            "🔥";


        deviceName.textContent =
            "HVAC HEATING";


        action.textContent =
            "🔥 HEATING";

    }


    else if (result.action === 2) {

        card.classList.add(
            "cooling",
            "active"
        );


        action.classList.add(
            "action-cooling"
        );


        icon.textContent =
            "❄️";


        deviceName.textContent =
            "HVAC COOLING";


        action.textContent =
            "❄️ COOLING";

    }


    else {

        card.classList.add(
            "off",
            "active"
        );


        action.classList.add(
            "action-off"
        );


        icon.textContent =
            "🟢";


        deviceName.textContent =
            "HVAC OFF";


        action.textContent =
            "🟢 OFF";

    }

}


// =====================================================
// Run One Zone
// =====================================================

async function runZone(zone) {

    while (systemRunning) {

        try {

            const result =
                await predictZone(zone);


            zone.currentTemp =
                result.new_temperature;


            zone.action =
                result.action;


            updateZoneUI(
                zone,
                result
            );


            await new Promise(
                resolve =>
                    setTimeout(
                        resolve,
                        1500
                    )
            );

        }


        catch (error) {

            console.error(
                `Zone ${zone.id} error:`,
                error
            );

            break;

        }

    }

}


// =====================================================
// Start AI System
// =====================================================

function startSystem() {

    if (systemRunning) {
        return;
    }


    systemRunning =
        true;


    document.getElementById(
        "systemStatus"
    ).textContent =
        "AI AGENT ACTIVE";


    document.getElementById(
        "startBtn"
    ).disabled =
        true;


    document.getElementById(
        "stopBtn"
    ).disabled =
        false;


    zones.forEach(
        zone => {

            zone.running =
                true;

            runZone(zone);

        }
    );

}


// =====================================================
// Stop AI System
// =====================================================

function stopSystem() {

    systemRunning =
        false;


    document.getElementById(
        "systemStatus"
    ).textContent =
        "SYSTEM STOPPED";


    document.getElementById(
        "startBtn"
    ).disabled =
        false;


    document.getElementById(
        "stopBtn"
    ).disabled =
        true;


    zones.forEach(
        zone => {

            zone.running =
                false;

        }
    );

}


// =====================================================
// Update Dashboard Statistics
// =====================================================

function updateStatistics() {

    let heating = 0;

    let cooling = 0;

    let off = 0;


    zones.forEach(
        zone => {

            if (zone.action === 1) {

                heating++;

            }

            else if (zone.action === 2) {

                cooling++;

            }

            else {

                off++;

            }

        }
    );


    document.getElementById(
        "heatingCount"
    ).textContent =
        heating;


    document.getElementById(
        "coolingCount"
    ).textContent =
        cooling;


    document.getElementById(
        "offCount"
    ).textContent =
        off;

}


// =====================================================
// Update Statistics Every 300ms
// =====================================================

setInterval(
    updateStatistics,
    300
);


// =====================================================
// Button Events (Main System)
// =====================================================

document
    .getElementById("startBtn")
    .addEventListener(
        "click",
        startSystem
    );


document
    .getElementById("stopBtn")
    .addEventListener(
        "click",
        stopSystem
    );


// =====================================================
// CUSTOM ZONE - Continuous Simulation
// =====================================================

let customSystemRunning = false;
let customCurrentTemp = null;
let customProduct = null;
let customMin = null;
let customMax = null;


// =====================================================
// Start Custom Simulation
// =====================================================

async function startCustomSimulation() {

    // Read inputs

    customProduct =
        document.getElementById("customProduct").value.trim();

    customMin =
        parseFloat(document.getElementById("customMin").value);

    customMax =
        parseFloat(document.getElementById("customMax").value);


    // Validation

    if (!customProduct) {

        alert("الرجاء إدخال اسم المنتج");

        return;
    }


    if (isNaN(customMin) || isNaN(customMax)) {

        alert("الرجاء إدخال قيم صحيحة لدرجات الحرارة");

        return;
    }


    if (customMin >= customMax) {

        alert("الحد الأدنى يجب أن يكون أقل من الحد الأقصى");

        return;
    }


    // Generate random initial temperature

    customCurrentTemp =
        Number((Math.random() * (50 - (-10)) + (-10)).toFixed(1));


    // Update UI

    document.getElementById("customCurrentDisplay").textContent =
        customCurrentTemp.toFixed(1) + "°C";

    document.getElementById("customStartBtn").disabled = true;

    document.getElementById("customStopBtn").disabled = false;

    document.getElementById("customResult").style.display = "none";


    // Start loop

    customSystemRunning = true;

    runCustomSimulation();

}


// =====================================================
// Custom Simulation Loop
// =====================================================

async function runCustomSimulation() {

    while (customSystemRunning) {

        try {

            const response =
                await fetch("/predict", {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        zone_id: 7,

                        product_type: customProduct,

                        min_temp: customMin,

                        max_temp: customMax,

                        current_temp: customCurrentTemp

                    })

                });


            if (!response.ok) {

                throw new Error("Prediction failed");

            }


            const result = await response.json();


            // Update temperature

            customCurrentTemp = result.new_temperature;


            // Update Temperature Display

            document.getElementById("customCurrentDisplay").textContent =
                customCurrentTemp.toFixed(1) + "°C";


            // Update Result Display

            const resultBox =
                document.getElementById("customResult");

            const resultValue =
                document.getElementById("customResultValue");

            resultBox.style.display = "block";

            resultValue.classList.remove(
                "heating", "cooling", "off"
            );


            if (result.action === 1) {

                resultValue.classList.add("heating");
                resultValue.textContent = "🔥 HEATING";

            }

            else if (result.action === 2) {

                resultValue.classList.add("cooling");
                resultValue.textContent = "❄️ COOLING";

            }

            else {

                resultValue.classList.add("off");
                resultValue.textContent = "🟢 OFF";

            }


            // Wait before next iteration

            await new Promise(
                resolve => setTimeout(resolve, 1500)
            );

        }

        catch (error) {

            console.error("Custom simulation error:", error);
            break;

        }

    }

}


// =====================================================
// Stop Custom Simulation
// =====================================================

function stopCustomSimulation() {

    customSystemRunning = false;

    document.getElementById("customStartBtn").disabled = false;

    document.getElementById("customStopBtn").disabled = true;

}


// =====================================================
// Custom Buttons Events
// =====================================================

document
    .getElementById("customStartBtn")
    .addEventListener("click", startCustomSimulation);

document
    .getElementById("customStopBtn")
    .addEventListener("click", stopCustomSimulation);


// =====================================================
// Initialize Dashboard
// =====================================================

createZones();

updateStatistics();