const video = document.getElementById("video");
const captureBtn = document.getElementById("captureBtn");
const preview = document.getElementById("preview");
const cloudImage = document.getElementById("cloudImage");
const downloadBtn = document.getElementById("downloadBtn");

// 🔴 Replace with your Cloudinary details
const CLOUD_NAME = "dnzjyyum1";
const UPLOAD_PRESET = "SANTHO";
const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

// CAMERA ACCESS
navigator.mediaDevices.getUserMedia({ video: true })
.then(stream => {
  video.srcObject = stream;
})
.catch(() => alert("Camera access denied"));

// CAPTURE IMAGE
captureBtn.addEventListener("click", () => {
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0);

  const imageData = canvas.toDataURL("image/jpeg");
  preview.src = imageData;

  uploadToCloudinary(imageData);
});

// UPLOAD TO CLOUDINARY
async function uploadToCloudinary(dataURL) {
  const blob = await fetch(dataURL).then(res => res.blob());
  const formData = new FormData();
  formData.append("file", blob);
  formData.append("upload_preset", UPLOAD_PRESET);

  const response = await fetch(CLOUDINARY_URL, {
    method: "POST",
    body: formData
  });

  const data = await response.json();
  cloudImage.src = data.secure_url;
  downloadBtn.href = data.secure_url;
  downloadBtn.style.display = "inline-block";
}
