/* In pixel space the photograph has a curved top and a straight base.
   The same bounds are used by the DOM for focus, touch targets and labels. */
function createLens(canvas) {
  const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,preserveDrawingBuffer:false});
  if(!gl) return null;
  function shader(type,src){
    const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
    return s;
  }
  function program(v,f,names){
    const p=gl.createProgram();
    gl.attachShader(p,shader(gl.VERTEX_SHADER,v));
    gl.attachShader(p,shader(gl.FRAGMENT_SHADER,'precision highp float;\n'+f));
    gl.bindAttribLocation(p,0,'unit');gl.linkProgram(p);
    if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
    const result={p};for(const n of names.split(' '))result[n]=gl.getUniformLocation(p,n);
    return result;
  }
  const plane=program(`
    attribute vec2 unit;
    uniform vec2 screen;
    uniform vec4 box;
    uniform vec2 curve;
    varying vec2 uv;
    void main(){
      float x=box.x+box.z*unit.x;
      float off=(x-box.x-box.z*.5)/box.z;
      float y=box.y+(curve.x*off+curve.y*off*off);
      y=mix(y,box.y+box.w,unit.y);
      gl_Position=vec4(x/screen.x*2.-1.,1.-y/screen.y*2.,0.,1.);
      uv=unit;
    }`,`
    varying vec2 uv;
    uniform sampler2D pic;
    uniform vec4 crop;
    uniform vec2 size;
    uniform vec3 effect;
    float rand(vec2 p){return fract(sin(dot(p,vec2(61.49,78.12))+effect.z)*4124.53);}
    void main(){
      vec2 q=abs(uv-.5)*size-size*.5;
      float r=min(size.x,size.y)*.041;
      float sd=length(max(q+r,0.))-r;
      float alpha=1.-smoothstep(-.95,.12,sd);
      vec2 coord=uv;
      if(effect.x<1.){
        vec2 cell=floor(uv*vec2(5.,7.));
        float start=rand(cell)*.78;
        float k=smoothstep(start,start+.2,effect.x);
        coord=mix((cell+.5)/vec2(5.,7.),uv,k);
        alpha*=smoothstep(start,start+.2,effect.x);
      }
      vec3 rgb=texture2D(pic,crop.xy+coord*crop.zw).rgb;
      gl_FragColor=vec4(rgb*effect.y,alpha);
    }`,'screen box curve crop size effect pic');
  const glass=program(`
    attribute vec2 unit;varying vec2 uv;
    void main(){uv=unit;gl_Position=vec4(unit*2.-1.,0.,1.);}`,`
    varying vec2 uv;
    uniform sampler2D field;
    uniform vec2 screen;
    uniform float time;
    float sdf(vec2 p,float m){
      float r=.19*m;
      vec2 a=abs(p-.5*screen)-.5*screen+r;
      return min(max(a.x,a.y),0.)+length(max(a,0.))-r;
    }
    void main(){
      vec2 p=uv*screen;
      float m=min(screen.x,screen.y);
      float rim=m*.165*(1.+.28*(1.-smoothstep(0.,.25,uv.y)));
      float g=clamp(1.+sdf(p,m)/rim,0.,1.);
      vec3 c;
      if(g>.001){
        vec2 h=vec2(1.,0.);
        vec2 n=normalize(vec2(sdf(p+h.xy,m)-sdf(p-h.xy,m),sdf(p+h.yx,m)-sdf(p-h.yx,m))+vec2(.00001));
        vec2 offset=n*g*g*rim*.36/screen;
        vec2 blur=vec2(-n.y,n.x)*g*g*g*.0017*m/screen;
        c=vec3(0.);
        for(int i=-2;i<=2;i++){
          vec2 v=uv+float(i)*blur;
          c+=vec3(texture2D(field,v-offset*1.065).r,texture2D(field,v-offset).g,texture2D(field,v-offset*.935).b);
        }
        c*=.2;
      }else c=texture2D(field,uv).rgb;
      vec2 edge=min(uv,1.-uv);
      float k=min(edge.x/.127,min(uv.y/.18,(1.-uv.y)/.115));
      float mask=pow(max(0.,1.-k),2.12);
      float a=atan(uv.y-.5,uv.x-.5+.000001);
      float t=time*.35;
      vec3 glow=.5+.5*vec3(.64*sin(2.*a+t)+.36*sin(3.*a-t*.7+1.7),
                          .6*sin(2.*a-t+2.3)+.4*sin(a-t*.59+4.1),
                          .62*sin(a+t*.7+4.6)+.38*sin(3.*a+t+.9));
      glow=smoothstep(vec3(.34),vec3(.9),glow);
      glow.g*=1.-.64*glow.r;
      vec3 hue=vec3(.07,.11,.21)+glow*vec3(.45,.8,1.);
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
      c+=hue*mask*.33+vec3(.015,.022,.026)*(1.-length(uv-.5)*1.38)+grain*.009;
      gl_FragColor=vec4(c,1.);
    }`,'field time screen');
  function strip(n){
    let data=[];for(let i=0;i<=n;i++)data.push(i/n,0,i/n,1);
    let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
    return b;
  }
  const mesh=strip(40),quad=strip(1);
  function use(p,buffer){
    gl.useProgram(p.p);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  }
  function texture(){
    let tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);
    for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    return tx;
  }
  const frame=gl.createFramebuffer(),layer=texture();
  const loaded=new WeakMap();
  function resize(w,h){
    const d=Math.min(devicePixelRatio||1,2,Math.sqrt(3600000/(w*h)));
    const x=canvas.width=Math.floor(w*d),y=canvas.height=Math.floor(h*d);
    gl.bindTexture(gl.TEXTURE_2D,layer);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,x,y,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    gl.bindFramebuffer(gl.FRAMEBUFFER,frame);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,layer,0);
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Framebuffer');
    gl.viewport(0,0,x,y);
  }
  function render(cards,w,h,t){
    gl.bindFramebuffer(gl.FRAMEBUFFER,frame);gl.clearColor(.052,.062,.078,1);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    use(plane,mesh);gl.uniform2f(plane.screen,w,h);
    for(const a of cards){
      const img=a.img;
      // A progressive image can have a natural size before its pixels are ready.
      if(!img.complete||!img.naturalWidth)continue;
      let tx=loaded.get(img);
      if(!tx){
        tx=texture();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);loaded.set(img,tx);
      }
      gl.bindTexture(gl.TEXTURE_2D,tx);
      const ratio=(a.width/a.height)/(img.naturalWidth/img.naturalHeight);
      const sx=Math.min(1,ratio),sy=Math.min(1,1/ratio);
      gl.uniform4f(plane.box,a.left,a.top,a.width,a.height);
      gl.uniform2f(plane.curve,a.slope,a.bend);
      gl.uniform2f(plane.size,a.width,a.height);
      gl.uniform4f(plane.crop,(1-sx)*a.focus,(1-sy)*.5,sx,sy);
      gl.uniform3f(plane.effect,a.progress,a.light,a.index*27.49);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,82);
    }
    gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,null);use(glass,quad);
    gl.bindTexture(gl.TEXTURE_2D,layer);gl.uniform2f(glass.screen,w,h);gl.uniform1f(glass.time,t);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  }
  return {resize,render};
}
