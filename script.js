var arr=[{songName:"Starboy",time:"3:51",url:"./songs/weekend.mp3",img:"https://cdn-images.dzcdn.net/images/cover/134778e4c4f19ea71c82408300925a9a/1900x1900-000000-80-0-0.jpg"},
    {songName:"One Kiss",time:"3:35",url:"./songs/onekissdua.mp3",img:"https://m.media-amazon.com/images/M/MV5BZTU5MDBhOTItZGQ1My00NGNjLWI0ZmItMDU2YWExYmExOTQ5XkEyXkFqcGc@._V1_.jpg"},
    {songName:"Attention",time:"3:28",url:"./songs/att.mp3",img:"https://cdn-images.dzcdn.net/images/cover/b752b5ed8fad66b79e2705840630dd94/1900x1900-000000-80-0-0.jpg"},
    {songName:"The Box",time:"3:16",url:"./songs/therbox.mp3",img:"https://cdn-images.dzcdn.net/images/cover/4cecb47ae25837b9dd022004b5cacbdc/1900x1900-000000-80-0-0.jpg"},
    {songName:"One Dance",time:"2:55",url:"./songs/onedance.mp3",img:"https://cdn-images.dzcdn.net/images/cover/56bdb7a86a27fadb96332c0c8f1b8e81/1900x1900-000000-80-0-0.jpg"},
     {songName:"Without Me",time:"2:55",url:"./songs/eminem.mp3",img:"https://i.scdn.co/image/ab67616d0000b2737614dc8b0eab9abd91cc0d71"}
]

var allSongs=document.querySelector("#allsongs");
var poster=document.querySelector("#left");

var play=document.querySelector("#play");
var backward=document.querySelector("#backward");
var forward=document.querySelector("#forward");

var audio=new Audio();

var selectedSong=0;

function mainFunction(){
    var clutter="";
arr.forEach(function(elem,index){
    
    clutter+= `<div class="songcard" id=${index}>
                <div class="part1">
                    <img src=${elem.img} alt=${elem.songName}>
                <h2>${elem.songName}</h2>
                
                </div>
                <h6>${elem.time}</h6>
            </div>`
})
audio.src=arr[selectedSong].url;
poster.style.backgroundImage=`url(${arr[selectedSong].img})`

allSongs.innerHTML=clutter;
}
mainFunction();

allSongs.addEventListener("click",function(dets){
    selectedSong=dets.target.id;
    play.innerHTML=`<i class="ri-pause-mini-fill"></i>`
   flag=1;
    mainFunction();
    audio.play();

})
var flag=0;
play.addEventListener("click",function(){
    if(flag==0){
    play.innerHTML=`<i class="ri-pause-mini-fill"></i>`
    mainFunction();
    audio.play();
    flag=1;
    }else{
        play.innerHTML=`<i class="ri-play-mini-fill"></i>`
        mainFunction();
        audio.pause();
    flag=0;}

})
forward.addEventListener("click",function(){
    if(selectedSong==arr.length-1){
        selectedSong=0;
        mainFunction();
        audio.play();
    }else{
        selectedSong++;
        mainFunction();
        audio.play();

    }           
})
backward.addEventListener("click",function(){
    if(selectedSong==0){
        selectedSong=arr.length-1;
        mainFunction();
        audio.play();
    }   else{
        selectedSong--;
        mainFunction();
        audio.play();       

    }
})



