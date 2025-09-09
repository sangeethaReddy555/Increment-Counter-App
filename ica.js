let p=document.getElementById('one');
        let q=document.getElementById('five');
        let r=document.getElementById('ten');
        let s=document.getElementById('ffy');
        let t=document.getElementById('hndr');
        let a=document.getElementById('main')
        let c=0;
        p.onclick=function(){
            c+=1;
            a.textContent=c;
        }
        q.onclick=function(){
            c=c+5;
            a.textContent=c;
        }
        r.onclick=function(){
            c=c+10;
            a.textContent=c;
        }
        s.onclick=function(){
            c=c+50;
            a.textContent=c;
        }
        t.onclick=function(){
            c=c+100;
            a.textContent=c;
        }