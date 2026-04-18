score=0;
cross=true;

audio=new Audio('bgMusic.mp3');
audiogo=new Audio('gameOver.mp3');

let audioPlayed=false;
document.onkeydown=addEventListener('keydown', function music(e){
    if (!audioPlayed){
        audio.play();
        audioPlayed=true;
    }
})
document.onkeydown=addEventListener('keydown',callback);
function callback(e){
    console.log(e.keyCode);
    if(e.keyCode==38){
        player=document.getElementsByClassName('player')[0];
        player.classList.add('animatePlayer');
        setTimeout(() =>{player.classList.remove('animatePlayer')},700);  
    }
    if(e.keyCode==39){
       player=document.getElementsByClassName('player')[0];
       playerX=parseInt(window.getComputedStyle(player,null).getPropertyValue('left'));
       player.style.left= playerX +112+ "px";
    }
    if(e.keyCode==37){
       player=document.getElementsByClassName('player')[0];
       playerX=parseInt(window.getComputedStyle(player,null).getPropertyValue('left'));
       player.style.left= (playerX -112)+ "px";
    }
}
setInterval(()=>{
player=document.getElementsByClassName('player')[0];
gameover=document.getElementsByClassName('player')[0];
villian=document.getElementsByClassName('villian')[0];

px=parseInt(window.getComputedStyle(player,null).getPropertyValue('left'));
py=parseInt(window.getComputedStyle(player,null).getPropertyValue('top'));
vx=parseInt(window.getComputedStyle(villian,null).getPropertyValue('left'));
vy=parseInt(window.getComputedStyle(villian,null).getPropertyValue('top'));
let gameOver=document.getElementsByClassName('gameOver')[0]
offsetX=Math.abs(px-vx);
offsetY=Math.abs(py-vy);
if(offsetX<73 && offsetY<52){
    gameOver.innerHTML="Game Over ~Reload to Play Again";
    document.getElementsByClassName('player')[0].style.bottom="-150px";
    villian.classList.remove('animateVillian');
    audiogo.play();
    setTimeout(()=>{
      audiogo.pause();
      audio.pause();
    },2000);
}
else if(offsetX < 145 && cross){
    score+=1;
    updateScore(score);
    cross=false;
    setTimeout(()=>{
      cross=true;
    },1000);
    setTimeout(()=>{
    aniDur=parseFloat(window.getComputedStyle(player,null).getPropertyValue('animation-duration'));
    newDur=aniDur-0.8;
    villian.style.animationDuration= newDur+'s';
    console.log("New animation duration",newDur);
    },500);
    
}
else{

}
},100);
function updateScore(score){
    scoreCount.innerHTML="Your Score: "+score;
}