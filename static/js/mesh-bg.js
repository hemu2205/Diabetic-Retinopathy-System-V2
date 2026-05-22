/**
 * mesh-bg.js — Three.js 3D Eye + Medical Particles for landing hero
 */
(function(){
  'use strict';
  var container = document.getElementById('hero-canvas');
  if(!container||typeof THREE==='undefined') return;

  var W=container.clientWidth, H=container.clientHeight;
  var renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  renderer.setSize(W,H);
  container.appendChild(renderer.domElement);

  var scene=new THREE.Scene();
  var camera=new THREE.PerspectiveCamera(50,W/H,0.1,100);
  camera.position.set(0,0,5);

  // Lights
  var ambient=new THREE.AmbientLight(0x6450FF,0.4);
  scene.add(ambient);
  var point1=new THREE.PointLight(0x00DCC8,1.5,20);
  point1.position.set(3,2,4);
  scene.add(point1);
  var point2=new THREE.PointLight(0x6450FF,1.2,20);
  point2.position.set(-3,-2,3);
  scene.add(point2);

  // === 3D EYE ===
  var eyeGroup=new THREE.Group();

  // Eyeball (sclera)
  var scleraGeo=new THREE.SphereGeometry(1,64,64);
  var scleraMat=new THREE.MeshPhongMaterial({color:0x111130,transparent:true,opacity:0.85,shininess:80,specular:0x6450FF});
  var sclera=new THREE.Mesh(scleraGeo,scleraMat);
  eyeGroup.add(sclera);

  // Iris
  var irisGeo=new THREE.SphereGeometry(0.52,64,64);
  var irisMat=new THREE.MeshPhongMaterial({color:0x00DCC8,emissive:0x003322,emissiveIntensity:0.6,shininess:120,specular:0x00ffcc,transparent:true,opacity:0.9});
  var iris=new THREE.Mesh(irisGeo,irisMat);
  iris.position.z=0.75;
  iris.scale.z=0.3;
  eyeGroup.add(iris);

  // Pupil
  var pupilGeo=new THREE.SphereGeometry(0.22,32,32);
  var pupilMat=new THREE.MeshPhongMaterial({color:0x050510,emissive:0x6450FF,emissiveIntensity:0.3,shininess:100});
  var pupil=new THREE.Mesh(pupilGeo,pupilMat);
  pupil.position.z=0.92;
  pupil.scale.z=0.2;
  eyeGroup.add(pupil);

  // Iris ring glow
  var ringGeo=new THREE.TorusGeometry(0.52,0.03,16,64);
  var ringMat=new THREE.MeshBasicMaterial({color:0x00DCC8,transparent:true,opacity:0.6});
  var ring=new THREE.Mesh(ringGeo,ringMat);
  ring.position.z=0.78;
  eyeGroup.add(ring);

  // Outer wireframe shell
  var shellGeo=new THREE.IcosahedronGeometry(1.35,1);
  var shellMat=new THREE.MeshBasicMaterial({color:0x6450FF,wireframe:true,transparent:true,opacity:0.08});
  var shell=new THREE.Mesh(shellGeo,shellMat);
  eyeGroup.add(shell);

  // Scanning ring
  var scanGeo=new THREE.TorusGeometry(1.2,0.015,8,64);
  var scanMat=new THREE.MeshBasicMaterial({color:0x00DCC8,transparent:true,opacity:0.4});
  var scanRing=new THREE.Mesh(scanGeo,scanMat);
  eyeGroup.add(scanRing);

  eyeGroup.position.set(0,0,0);
  scene.add(eyeGroup);

  // === MEDICAL PARTICLES REMOVED FOR CLEANER LOOK ===

  // === DNA HELIX (medical accent) ===
  var helixGroup=new THREE.Group();
  var helixMat1=new THREE.MeshBasicMaterial({color:0x6450FF,transparent:true,opacity:0.3});
  var helixMat2=new THREE.MeshBasicMaterial({color:0x00DCC8,transparent:true,opacity:0.3});
  var bondMat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.05});

  for(var j=0;j<40;j++){
    var t=j/40*Math.PI*4;
    var y=j*0.15-3;
    var s1=new THREE.Mesh(new THREE.SphereGeometry(0.04,8,8),helixMat1);
    s1.position.set(Math.cos(t)*0.5,y,Math.sin(t)*0.5);
    helixGroup.add(s1);
    var s2=new THREE.Mesh(new THREE.SphereGeometry(0.04,8,8),helixMat2);
    s2.position.set(Math.cos(t+Math.PI)*0.5,y,Math.sin(t+Math.PI)*0.5);
    helixGroup.add(s2);
    if(j%3===0){
      var bond=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,1,4),bondMat);
      bond.position.set(0,y,0);
      bond.rotation.z=Math.PI/2;
      bond.rotation.y=t;
      helixGroup.add(bond);
    }
  }
  helixGroup.position.set(-3,0,-2);
  scene.add(helixGroup);

  // Second helix
  var helix2=helixGroup.clone();
  helix2.position.set(3,0,-2); // Symmetrical to the left one (-3, 0, -2)
  scene.add(helix2);

  // Mouse parallax
  var mouse={x:0,y:0};
  document.addEventListener('mousemove',function(e){
    mouse.x=(e.clientX/W-0.5)*2;
    mouse.y=(e.clientY/H-0.5)*2;
  });

  var clock=new THREE.Clock();
  var hidden=false;
  document.addEventListener('visibilitychange',function(){hidden=document.hidden});

  function animate(){
    requestAnimationFrame(animate);
    if(hidden) return;
    var t=clock.getElapsedTime();

    // Eye float + rotate
    eyeGroup.rotation.y=Math.sin(t*0.3)*0.15+mouse.x*0.1;
    eyeGroup.rotation.x=Math.cos(t*0.25)*0.08+mouse.y*0.05;
    eyeGroup.position.y=Math.sin(t*0.5)*0.15;

    // Iris glow pulse
    irisMat.emissiveIntensity=0.4+Math.sin(t*2)*0.2;

    // Shell rotate
    shell.rotation.x=t*0.1;
    shell.rotation.y=t*0.15;

    // Scan ring
    scanRing.rotation.x=t*0.4;
    scanRing.rotation.y=t*0.2;
    scanMat.opacity=0.2+Math.sin(t*1.5)*0.2;

    // Particles removed

    // DNA rotate
    helixGroup.rotation.y=t*0.2;
    helix2.rotation.y=-t*0.2;

    // Camera parallax
    camera.position.x+=(mouse.x*0.3-camera.position.x)*0.02;
    camera.position.y+=(mouse.y*0.2-camera.position.y)*0.02;
    camera.lookAt(0,0,0);

    renderer.render(scene,camera);
  }
  animate();

  window.addEventListener('resize',function(){
    W=container.clientWidth;H=container.clientHeight;
    camera.aspect=W/H;camera.updateProjectionMatrix();
    renderer.setSize(W,H);
  });
})();
