console.log('안녕'); //java의 print

//돋보기 눌러서 공간 길게 만들기
//serch box 불러오기
const searchEl = document.querySelector('.search');
const searchInputEl = document.querySelector('.search input');
//const searchInputEl = searchEl.querySelector(' input'); 이렇게도 사용 가능(searchEl(search)안에서 imput을 찾아라)
//js에서 변수 저장 방법 3가지
//변수: var 변수명 = 데이터; (구버전)
//변수: let 변수명 = 데이터; (신버전, 추천방식), 데이터를 받아들이는것이 훨씬 수월함
//상수: const 변수명 = 데이터; (변하지 않음)
// console.log(searchEl);
// console.log(searchInputEl);

//Listner: 대기한다
//click이라는 이벤트가 발생할때까지 대기하겠다
//function(익명함수): click이라는 이벤트가 발생했을때 필요한 기능, 굳이 이름 불필요로 익명함수이다
searchEl.addEventListener('click',function(){
  console.log(111);
  searchInputEl.focus();
}); 
searchInputEl.addEventListener('focus',function(){
  searchInputEl.setAttribute('placeholder','통합검색');
  searchEl.classList.add('focused');
});
//blur : 이벤트가 끝났을때 돌아가기
searchInputEl.addEventListener('blur',function(){
  searchEl.classList.remove('focused');
  searchInputEl.setAttribute('placeholder','');
});

const baadgeE1 = document.querySelector('#head_layout .badges');
const totopEl = document.querySelector('#to-top');
window.addEventListener('scroll',_.throttle(function(){//lodash기능을 불러일으키는 메서드
  if(window.scrollY > 500){
    //배지 숨기기
    //baadgeE1.style.display = 'none';
    //gsap.to(요소,지속시간,옵션);
    gsap.to(baadgeE1,.6,{
      opacity:0
    })
    //상단 이동 버튼 보이기
    gsap.to(totopEl,.8,{
      x:0
    })
  }else{
    //배지 보이기
    //baadgeE1.style.display = 'block';
    gsap.to(baadgeE1,.6,{
      opacity:1
    })
    //상단 이동 버튼 숨기기
    gsap.to(totopEl,.8,{
      x:500
    })
  }
},300)); //0.3초마다 이 함수를 불러오겠다(300=0.3s)

// 상단으로 이동
totopEl.addEventListener('click',function(){
  gsap.to(window,.7,{
    scrollTo:0
  })
})

const fadeinEls = document.querySelectorAll('section.banner .fade-in');
// console.log(fadeinE1);
fadeinEls.forEach(function(fadeEl,index){
  gsap.to(fadeEl,.5,{
  opacity: 1,
  delay:(index+1)*.3
  })
});

new Swiper('.notice-line .swiper-container',{
  direction:'vertical', //수직 슬라이드
  autoplay:true , //자동재생여부
  loop:true //반복재생여부
});

new Swiper('.promotion .swiper-container',{ 
  loop:true,
  slidesPerView : 3,
  spaceBetween : 10,
  centeredSlides : true,
  autoplay :{
    delay:20000 //5초마다 다음 슬라이드 재생
  },
  pagination:{
    el:'.promotion .swiper-pagination',
    clickable : true,
  },
  navigation:{
    prevEl:'.promotion .swiper-prev',
    nextEl:'.promotion .swiper-next'
  }
});

//promotion 슬라이드 토글 기능
// 슬라이드 영역
const promotionEl = document.querySelector('.promotion');
// 슬라이드 영역 토글하는 버튼
const promotionToggleEl = document.querySelector('.toggle-promotion');

// console.log(promotionEl);
// console.log(promotionToggleEl);

promotionToggleEl.addEventListener('click',function(){
  // console.log(promotionEl.classList.contains('hide'));
  if(promotionEl.classList.contains('hide')){
    //요소에 hide 클래스 존재
    promotionEl.classList.remove('hide');
  }else{
    //요소에 hide 클래스
    promotionEl.classList.add('hide')
  }
});

//스크롤 영역 감지
const spyEls = document.querySelectorAll('section.scroll-spy');
// console.log(spyEls);
//각 요소들 기능 처리

spyEls.forEach(function(spyEl){
  new ScrollMagic.Scene({
    triggerElement: spyEl,
    triggerHook:0.8
  }).setClassToggle(spyEl,'show')
  .addTo(new ScrollMagic.Controller());
});

//AWARDS SWIPE
new Swiper('.awards .swiper-container',{
  slidesPerView:5,
  loop: true,
  spaceBetween: 30,
  autoplay:{
    delay:3000
  },
  navigation:{
    prevEl:'.awards .swiper-prev',
    nextEl:'.awards .swiper-next'
  }
});