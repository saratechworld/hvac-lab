//==================================================
// HVAC INTERACTIVE ACADEMY v3.0
// Electrical Lab Simulator
//==================================================

//==============================
// SLIDERS
//==============================

const voltage = document.getElementById("voltage");
const resistance = document.getElementById("resistance");
const batterySlider = document.getElementById("batterySlider");

//==============================
// DISPLAY VALUES
//==============================

const voltageValue = document.getElementById("voltageValue");
const resistanceValue = document.getElementById("resistanceValue");
const batteryValue = document.getElementById("batteryValue");

const current = document.getElementById("current");
const digitalVoltage = document.getElementById("digitalVoltage");
const powerValue = document.getElementById("powerValue");
const temperature = document.getElementById("temperature");
const batteryStatus = document.getElementById("batteryStatus");
const status = document.getElementById("status");
const teacher = document.getElementById("teacher");
const formula = document.getElementById("formula");

//==============================
// LEFT PANEL
//==============================

const batteryFill = document.getElementById("batteryFill");
const batteryText = document.getElementById("batteryText");
const voltageMeter = document.getElementById("voltageMeter");
const ammeterValue = document.getElementById("ammeterValue");

const bulb = document.getElementById("bulb");

const wire1 = document.getElementById("wire1");
const wire2 = document.getElementById("wire2");
const wire3 = document.getElementById("wire3");

const powerButton = document.getElementById("power");

//==============================
// SYSTEM
//==============================

let powerON = true;

//==============================
// CALCULATION ENGINE
//==============================

function updateCircuit(){

    if(!powerON){

        voltageValue.innerHTML="0 Volt";
        resistanceValue.innerHTML="0 Ohm";

        batteryValue.innerHTML=batterySlider.value+"%";

        current.innerHTML="0.00 A";
        ammeterValue.innerHTML="0.00 A";

        digitalVoltage.innerHTML="0.0 V";
        voltageMeter.innerHTML="0.0 V";

        powerValue.innerHTML="0 W";
        temperature.innerHTML="25°C";

        formula.innerHTML=
        "I = V ÷ R<br><br>0 ÷ 0<br><br>= 0.00 A";

        teacher.innerHTML=
        "Circuit is OFF.<br><br>Press ON to start.";

        status.innerHTML="OFF";

        batteryStatus.innerHTML=batterySlider.value+"%";

        return;

    }

    //---------------------------------

    let V = Number(voltage.value);

    let R = Number(resistance.value);

    let B = Number(batterySlider.value);

    //---------------------------------

    let I = V / R;

    let P = V * I;

    let T = 25 + I * 3;

    //---------------------------------

    voltageValue.innerHTML=V+" Volt";

    resistanceValue.innerHTML=R+" Ohm";

    batteryValue.innerHTML=B+"%";

    batteryText.innerHTML=B+"%";

    batteryStatus.innerHTML=B+"%";

    //---------------------------------

    current.innerHTML=I.toFixed(2)+" A";

    ammeterValue.innerHTML=I.toFixed(2)+" A";

    //---------------------------------

    digitalVoltage.innerHTML=V.toFixed(1)+" V";

    voltageMeter.innerHTML=V.toFixed(1)+" V";

    //---------------------------------

    powerValue.innerHTML=P.toFixed(0)+" W";

    temperature.innerHTML=T.toFixed(0)+"°C";

    //---------------------------------

    formula.innerHTML=

    "I = V ÷ R"

    +"<br><br>"

    +V+" ÷ "+R

    +"<br><br>= "

    +I.toFixed(2)

    +" A";

    //---------------------------------
    // BATTERY BAR
    //---------------------------------

    batteryFill.style.width = B + "%";

    if(B > 60){

        batteryFill.style.background =
        "linear-gradient(90deg,#00ff66,#00cc55)";

    }
    else if(B > 20){

        batteryFill.style.background =
        "linear-gradient(90deg,#ffd500,#ff9800)";

    }
    else{

        batteryFill.style.background =
        "linear-gradient(90deg,#ff4444,#cc0000)";

    }


    //---------------------------------
    // BULB BRIGHTNESS
    //---------------------------------

    let glow = Math.min(100,20 + I * 18);

    bulb.style.filter =
    "brightness(" + glow + "%)";

    if(powerON){

        bulb.classList.add("bulbON");
        bulb.classList.remove("bulbOFF");

    }


    //---------------------------------
    // WIRE COLOR
    //---------------------------------

    if(I < 5){

        wire1.style.background="#00ff66";
        wire2.style.background="#00ff66";
        wire3.style.background="#00ff66";

        status.innerHTML="🟢 SAFE";
        status.className="safe";

        teacher.innerHTML=
        "<b>Normal Operation</b><br><br>" +
        "Current is within the safe range.";

    }

    else if(I < 10){

        wire1.style.background="#ff9800";
        wire2.style.background="#ff9800";
        wire3.style.background="#ff9800";

        status.innerHTML="🟡 WARNING";
        status.className="warning";

        teacher.innerHTML=
        "<b>Warning</b><br><br>" +
        "Current is increasing. Monitor the circuit.";

    }

    else{

        wire1.style.background="#ff0000";
        wire2.style.background="#ff0000";
        wire3.style.background="#ff0000";

        status.innerHTML="🔴 DANGER";
        status.className="danger";

        teacher.innerHTML=
        "<b>Danger!</b><br><br>" +
        "Current is too high. Increase Resistance immediately.";

    }

}

//==================================================
// POWER BUTTON
//==================================================

powerButton.addEventListener("click", function(){

    powerON = !powerON;

    if(powerON){

        powerButton.innerHTML = "🟢 ON";
        powerButton.style.background = "#00c853";

        bulb.classList.remove("bulbOFF");
        bulb.classList.add("bulbON");

    }
    else{

        powerButton.innerHTML = "🔴 OFF";
        powerButton.style.background = "#d50000";

        bulb.classList.remove("bulbON");
        bulb.classList.add("bulbOFF");

        wire1.style.background="#888";
        wire2.style.background="#888";
        wire3.style.background="#888";

    }

    updateCircuit();

});


//==================================================
// SLIDER EVENTS
//==================================================

voltage.addEventListener("input", updateCircuit);

resistance.addEventListener("input", updateCircuit);

batterySlider.addEventListener("input", updateCircuit);


//==================================================
// EXTRA SAFETY FEATURES
//==================================================

function safetyCheck(){

    if(!powerON) return;

    let V = Number(voltage.value);
    let R = Number(resistance.value);
    let B = Number(batterySlider.value);

    let I = V / R;

    //==========================
    // LOW BATTERY
    //==========================

    if(B <= 20){

        teacher.innerHTML +=
        "<br><br>🔋 <b>Battery Low</b>";

    }

    //==========================
    // OVERLOAD
    //==========================

    if(I >= 15){

        powerON = false;

        powerButton.innerHTML = "🔴 TRIPPED";

        powerButton.style.background = "#b71c1c";

        bulb.classList.remove("bulbON");
        bulb.classList.add("bulbOFF");

        wire1.style.background="#666";
        wire2.style.background="#666";
        wire3.style.background="#666";

        teacher.innerHTML =
        "<b>⚠ OVERLOAD TRIPPED</b><br><br>" +
        "Reduce Voltage or Increase Resistance.";

        status.innerHTML="TRIPPED";

        updateCircuit();

    }

}


//==================================================
// RUN SAFETY
//==================================================

voltage.addEventListener("input", safetyCheck);

resistance.addEventListener("input", safetyCheck);

batterySlider.addEventListener("input", safetyCheck);


//==================================================
// START
//==================================================

updateCircuit();

safetyCheck();

console.log("HVAC Interactive Academy v3.0 Loaded Successfully.");
