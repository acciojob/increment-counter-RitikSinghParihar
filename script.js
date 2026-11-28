//your JS code here. If required.
let count=document.getelementbyid("counter");
let incrementBtn=document.getelementbyid("incrementBtn");

incrementBtn.addeventlistner("click",function(){
	alert(count);
	count++;
	count.innertext=count;
});
