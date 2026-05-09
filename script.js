// <!-- Minimal JS -->

  function handleForm(e){
    e.preventDefault();
    alert("Form submitted successfully!");
  }

  function showImage(img){
    let w = window.open("");
    w.document.write("<img src='" + img.src + "' style='width:100%'>");

    
  }

    // Filter
  function filterDocs(category){
    let items = document.querySelectorAll(".doc-item");

    items.forEach(item => {
      if(category === "all"){
        item.style.display = "block";
      } else {
        item.style.display = item.classList.contains(category) ? "block" : "none";
      }
    });
  }

  // Search
  function searchDocs(){
    let input = document.getElementById("searchInput").value.toLowerCase();
    let items = document.querySelectorAll(".doc-item");

    items.forEach(item => {
      let text = item.innerText.toLowerCase();
      item.style.display = text.includes(input) ? "block" : "none";
    });
  }







//   <!-- ================= gallery ================= -->

 let scale = 1;

  // Open modal + set image
  function openModal(src){
    scale = 1;

    const img = document.getElementById("modalImage");
    img.src = src;
    img.style.transform = "scale(1)";

    document.getElementById("downloadBtn").href = src;
  }

  // Zoom In
  function zoomIn(){
    scale += 0.2;
    document.getElementById("modalImage").style.transform = `scale(${scale})`;
  }

  // Zoom Out
  function zoomOut(){
    if(scale > 0.4){
      scale -= 0.2;
      document.getElementById("modalImage").style.transform = `scale(${scale})`;
    }
  }

  // Reset Zoom
  function resetZoom(){
    scale = 1;
    document.getElementById("modalImage").style.transform = "scale(1)";
  }

  // Filter Gallery
  function filterGallery(category){
    let items = document.querySelectorAll(".gallery-item");

    items.forEach(item => {
      if(category === "all"){
        item.style.display = "block";
      } else {
        item.style.display = item.classList.contains(category) ? "block" : "none";
      }
    });
  }