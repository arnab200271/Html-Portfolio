let playing=false;
let score;
let timeremaining;
let action;
let corectans;
 document.getElementById("startreset").onclick = function(){
    if(playing==true){
        location.reload();
    }else{
        playing = true;
        score = 0;
        document.getElementById("scorevalue").innerHTML = score;
            show("timeremaining")
            timeremaining = 60;
        document.getElementById("trvalue").innerHTML=timeremaining;
        hide("gmover")
          document.getElementById("startreset").innerHTML = "Reset Game";
          showcountdowun();
          genarateQA()
    }
 }
 function showcountdowun(){
   action = setInterval(function (){
    timeremaining--;
        document.getElementById("trvalue").innerHTML=timeremaining;
        if(timeremaining==0) {
            stopcountdowun()
            show("gmover")
            document.getElementById("gmover").innerHTML=` <p>game over !</p>
            <p>your score is  ${score}</p>`
            hide("timeremaining");
            hide("correct");
            hide("wrong");
            playing = false;
            document.getElementById("startreset").innerHTML = "start Game"
        }
    },1000)
 }
 function stopcountdowun(){
    clearInterval(action)
 }
    
 function genarateQA(){
 let x =1+Math.floor(9*Math.random());
 let y =1+Math.floor(9*Math.random());
 corectans = x*y
 document.getElementById("question").innerHTML = x + "X" + y;
 let corectpostion = 1+Math.round(3*Math.random());
 document.getElementById("box" + corectpostion).innerHTML = corectans;
  var answer = [corectans];
  for(i=1;i<5;i++){
    if(i != corectpostion){
        let wrongasn;
        do{
            wrongasn =(1+Math.floor(9*Math.random()))*(1+Math.floor(9*Math.random()));
        }while(answer .indexOf(wrongasn) > -1)
            answer.push(wrongasn);
            document.getElementById("box" + i).innerHTML= wrongasn;
    }
  }
 }
 for (i = 1; i < 5; i++) {
    document.getElementById('box' + i).onclick = function() 
    {
        //if we are playing
        if (playing == true) //yes
        {
            if (this.innerHTML == corectans) //correct answer
            {
                //yes
                //increase score
                score++;
                document.getElementById('scorevalue').innerHTML = score;
                //show correct box for sec and hide wrong box
                hide('wrong');
                show('correct');
                setTimeout(function() {
                        hide('correct');
                    }, 1000)
                    //genreate QA
                    genarateQA();
            } else {
                //wrong answer
                hide('correct');
                show('wrong');
                setTimeout(function() {
                    hide('wrong');
                }, 1000)
            }
        }
    }

}

function show(id){
  document.getElementById(id).style.display="block";
}
function hide(id){
    document.getElementById(id).style.display="none";
}


