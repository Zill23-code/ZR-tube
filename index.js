function loadData (){
    fetch('https://openapi.programming-hero.com/api/phero-tube/categories')
    .then((res)=> res.json())
    .then((data)=> displayCategories(data.categories))
}
function removeActiveClass (){
  const activeButtons = document.getElementsByClassName('active')
 for (let btn of activeButtons){
  btn.classList.remove('active')
 }
 console.log(activeButtons);
}
function loadVideos (){
    fetch('https://openapi.programming-hero.com/api/phero-tube/videos')
    .then(response=> response.json())
    .then(data=>displayVideos(data.videos))
}
const loadCategoriesVideos =(id)=>{
  const url =`
  https://openapi.programming-hero.com/api/phero-tube/category/${id}
  
  `
  console.log(url)
  fetch(url)
  .then(res=>res.json())
  .then(data=>{
    removeActiveClass()
    document.getElementById('btn-all').classList.add('active')
    const clickedButton = document.getElementById(`btn-${id}`)
    clickedButton.classList.add('active')
    console.log(clickedButton)
    displayVideos(data.category)
  }
    
    
  )

}


function displayCategories (categories){
    // get element by ID
    const categoriesContainer = document.getElementById('category-container')
   
    //Loop operation on array of object
    for (let cat of categories){
        //console.log(cat);

        // create element
        const elementDiv = document.createElement('div')
        elementDiv.innerHTML=`
        <button id='btn-${cat.category_id}' onclick="loadCategoriesVideos(${cat.category_id})" class="btn btn-sm hover:bg-[#FF1F3D] hover:text-white">${cat.category} </button>
        `
        categoriesContainer.appendChild(elementDiv)
    }


}

// {
//     "category_id": "1001",
//     "video_id": "aaaa",
//     "thumbnail": "https://i.ibb.co/L1b6xSq/shape.jpg",
//     "title": "Shape of You",
//     "authors": [
//         {
//             "profile_picture": "https://i.ibb.co/D9wWRM6/olivia.jpg",
//             "profile_name": "Olivia Mitchell",
//             "verified": ""
//         }
//     ],
//     "others": {
//         "views": "100K",
//         "posted_date": "16278"
//     },
//     "description": "Dive into the rhythm of 'Shape of You,' a captivating track that blends pop sensibilities with vibrant beats. Created by Olivia Mitchell, this song has already gained 100K views since its release. With its infectious melody and heartfelt lyrics, 'Shape of You' is perfect for fans looking for an uplifting musical experience. Let the music take over as Olivia's vocal prowess and unique style create a memorable listening journey."
// }
const displayVideos = (videos)=>{
    const videosContainer = document.getElementById('videos-container')
    videosContainer.innerHTML="";

    if(videos.length ==0){
      videosContainer.innerHTML=`
      <div class=" py-20 col-span-full flex flex-col justify-center items-center text-center">
    <img class="w-[120px]" src="Icon.png" alt="">
    <h2 class="text-2xl font-semibold">Oops!! Sorry, There is no content here</h2>
</div>
      
      `;
      return;
    }
    // loop operation on array of object  but it will be forEach loop
   
   videos.forEach(video=>{
    console.log(video)
    // create element name will be div
    const videoCard = document.createElement('div')
    videoCard.innerHTML=`
  <div class="card bg-base-100 ">
            <figure class="relative">
                <img class="w-full h-[150px] object-cover" src="${video.thumbnail}" class="w-full rounded-lg" />
              
                <span class="absolute bottom-2 right-2 bg-black/70 text-white text-sm px-2 py-1 rounded">
                  3hrs 56 min ago
                </span>
              </figure>
              
            
            <div class=" flex gap-3 px-1 py-5">
                <div class="profile">
                    <div class="$$avatar">
                        <div class="ring-primary ring-offset-base-100 w-6 rounded-full ring-2 ring-offset-2">
                          <img src="${video.authors[0].profile_picture} " />
                        </div>
                      </div>
                </div>
                <div class="intro ">
                    <h2 class="text-sm font-semibold">Midnight Serenade</h2>
                    <p class=" text-sm text-gray-400 flex gap-1">${video.authors[0].profile_name} <img class="w-5 h-5" src="https://img.icons8.com/?size=100&id=QMxOVe0B9VzG&format=png&color=000000" </p>
                    <p class="text-sm text-gray-400">${video.others.views} views</p>
                </div>
              
            </div>
            <button onclick=loadvideoDetails('${video.video_id}') class="btn btn-block">Show Details</button>
          </div>
    
    `
    videosContainer.appendChild(videoCard)
   })
}
const loadvideoDetails =(videoId)=>{
  console.log(videoId)
  const url =`
  https://openapi.programming-hero.com/api/phero-tube/video/${videoId}
  
  `
  fetch(url)
  .then(res=>res.json())
  .then(data=>showVideoDetails(data.video))

}
const showVideoDetails =(video)=>{
  console.log(video)
  document.getElementById('video_details').showModal();
  const detailsContainer = document.getElementById('details-container')
  detailsContainer.innerHTML= `
  <h2>${video.title} </h2>

  <div class="card bg-base-100 image-full  shadow-sm">
  <figure>
    <img
      src="${video.thumbnail}" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">Card Title</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div class="card-actions justify-end">
      <button class="btn btn-primary">Watch Now</button>
    </div>
  </div>
</div>
  
  `

}



loadData();
