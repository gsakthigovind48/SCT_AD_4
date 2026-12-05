
let html5QrCode = null;
let qrCode = null;

function showScanner() {
    document.getElementById("scannerSection").style.display = "block";
    document.getElementById("generatorSection").style.display = "none";

    document.querySelectorAll(".tab")[0].classList.add("active");
    document.querySelectorAll(".tab")[1].classList.remove("active");
}

function showGenerator() {
    stopScanner();

    document.getElementById("scannerSection").style.display = "none";
    document.getElementById("generatorSection").style.display = "block";

    document.querySelectorAll(".tab")[1].classList.add("active");
    document.querySelectorAll(".tab")[0].classList.remove("active");
}

async function startScanner() {
    const result = document.getElementById("scanResult");

    try {
        if (!html5QrCode) {
            html5QrCode = new Html5Qrcode("reader");
        }

        if (html5QrCode.isScanning) {
            return;
        }

        result.textContent = "Starting camera...";

        await html5QrCode.start(
            { facingMode: "environment" },
            { fps: 10, qrbox: { width: 220, height: 220 } },
            (decodedText) => {
                result.textContent = "Scanned Result: " + decodedText;
                stopScanner();
            },
            () => {}
        );

    } catch (error) {
        result.textContent = "Camera unavailable. Please allow camera permission and use HTTPS or localhost.";
    }
}

async function stopScanner() {
    if (html5QrCode && html5QrCode.isScanning) {
        try {
            await html5QrCode.stop();
            html5QrCode.clear();
        } catch (error) {
            console.log(error);
        }
    }
}

function generateQR() {
    const text = document.getElementById("qrText").value.trim();
    const qrResult = document.getElementById("qrResult");

    if (text === "") {
        alert("Please enter text or URL!");
        return;
    }

    qrResult.innerHTML = "";

    qrCode = new QRCode(qrResult, {
        text: text,
        width: 200,
        height: 200,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
}

function downloadQR() {
    const qrResult = document.getElementById("qrResult");
    const canvas = qrResult.querySelector("canvas");
    const image = qrResult.querySelector("img");

    if (!canvas && !image) {
        alert("Please generate a QR code first!");
        return;
    }

    const link = document.createElement("a");
    link.download = "My_QR_Code.png";
    link.href = canvas ? canvas.toDataURL("image/png") : image.src;
    link.click();
}
