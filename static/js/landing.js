/**
 * landing.js — Landing page interactions: scroll reveals, counters, 3D tilt, custom cursor, navbar
 */
(function(){
  'use strict';

  // === SCROLL REVEAL (Intersection Observer) ===
  var revealEls=document.querySelectorAll('[data-reveal]');
  if(revealEls.length){
    var revealObs=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          // Stagger children
          var children=e.target.querySelectorAll('[data-reveal-child]');
          if(children.length){
            children.forEach(function(c,i){
              c.style.transitionDelay=(i*80)+'ms';
              c.classList.add('visible');
            });
          }
          e.target.classList.add('visible');
          revealObs.unobserve(e.target);
        }
      });
    },{threshold:0.12});
    revealEls.forEach(function(el){revealObs.observe(el)});
  }

  // === COUNTER ANIMATION ===
  function animateCounter(el,target,suffix){
    suffix=suffix||'';
    var duration=1800;
    var startTime;
    function step(ts){
      if(!startTime) startTime=ts;
      var progress=Math.min((ts-startTime)/duration,1);
      var eased=1-Math.pow(1-progress,3); // ease-out cubic
      el.textContent=Math.floor(eased*target).toLocaleString()+suffix;
      if(progress<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var counterEls=document.querySelectorAll('[data-counter]');
  if(counterEls.length){
    var counterObs=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          var target=parseInt(e.target.getAttribute('data-counter'),10);
          var suffix=e.target.getAttribute('data-suffix')||'';
          animateCounter(e.target,target,suffix);
          counterObs.unobserve(e.target);
        }
      });
    },{threshold:0.3});
    counterEls.forEach(function(el){counterObs.observe(el)});
  }

  // === 3D TILT ON CARDS ===
  var tiltCards=document.querySelectorAll('[data-tilt]');
  tiltCards.forEach(function(card){
    card.addEventListener('mousemove',function(e){
      var rect=card.getBoundingClientRect();
      var x=(e.clientX-rect.left)/rect.width-0.5;
      var y=(e.clientY-rect.top)/rect.height-0.5;
      card.style.transform='perspective(600px) rotateY('+x*12+'deg) rotateX('+(-y*12)+'deg) scale(1.03)';
    });
    card.addEventListener('mouseleave',function(){
      card.style.transform='perspective(600px) rotateY(0) rotateX(0) scale(1)';
    });
  });

  // === CUSTOM CURSOR ===
  var cursor=document.getElementById('cursor');
  if(cursor){
    document.addEventListener('mousemove',function(e){
      cursor.style.left=(e.clientX-10)+'px';
      cursor.style.top=(e.clientY-10)+'px';
    });
    var hoverEls=document.querySelectorAll('a, button, [data-tilt], .btn');
    hoverEls.forEach(function(el){
      el.addEventListener('mouseenter',function(){cursor.classList.add('hover')});
      el.addEventListener('mouseleave',function(){cursor.classList.remove('hover')});
    });
    // Hide on mobile
    if('ontouchstart' in window) cursor.style.display='none';
  }

  // === NAVBAR SCROLL ===
  var nav=document.querySelector('.landing-nav');
  if(nav){
    window.addEventListener('scroll',function(){
      if(window.scrollY>50) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    });
  }

  // === SMOOTH SCROLL FOR ANCHOR LINKS ===
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var target=document.querySelector(a.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // === MOBILE MENU ===
  var menuBtn=document.getElementById('mobile-menu-btn');
  var mobileMenu=document.getElementById('mobile-menu');
  if(menuBtn&&mobileMenu){
    menuBtn.addEventListener('click',function(){
      mobileMenu.classList.toggle('open');
      menuBtn.classList.toggle('active');
    });
    mobileMenu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){
        mobileMenu.classList.remove('open');
        menuBtn.classList.remove('active');
      });
    });
  }
})();
