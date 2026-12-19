import { ExtrudeGeometry, Group, Mesh, ShaderMaterial, Shape, Vector2, Vector3 } from "three";

const vertexShader = /* glsl */ `
  varying vec3 at, viewRay, localRay, localNormal, viewNormal;
  void main(){
    vec4 point = modelViewMatrix * vec4(position,1.);
    at = position;
    viewNormal = normalMatrix * normal;
    localNormal = normal;
    viewRay = point.xyz;
    localRay = (vec4(viewRay,0.) * modelViewMatrix).xyz;
    gl_Position = projectionMatrix * point;
  }
`;

// The studio lights and the exit face inside the acrylic are evaluated in one pass.
const fragmentShader = /* glsl */ `
  varying vec3 at, viewRay, localRay, localNormal, viewNormal;
  uniform vec3 planes[4];
  uniform float layer, depth;
  float band(float x, float width) { return exp(-x*x/(width*width)); }
  float edge(vec2 xy) {
    vec3 p = vec3(xy,1.);
    return min(min(dot(planes[0],p),dot(planes[1],p)),min(dot(planes[2],p),dot(planes[3],p)));
  }
  vec3 studio(vec3 r) {
    float h = r.y-.26*r.x+.19*r.z;
    float s = r.x + .57*r.z;
    float key = .48*band(h-.64,.16) + 2.4*band(h-.77,.027)+1.3*band(h-.84,.01);
    float strips = 1.4*band(s+.42,.056)+1.1*band(s-.94,.032)+.83*band(s-1.1,.17);
    float bounce = .32*band(h+.75,.25)+1.6*band(h+.57,.022);
    return vec3(.87,.97,1.)*(key+strips)+vec3(.69,.86,1.)*bounce;
  }
  float travel(vec3 p,vec3 dir,out vec3 wall){
    float s = sign(dir.z);
    wall = vec3(0.,0.,s);
    float best = (depth-s*p.z)/max(.0001,abs(dir.z));
    for (int i=0;i<4;i++) {
      vec3 plane = planes[i];
      float denom = -dot(dir.xy,plane.xy);
      if (denom > .00001){
        float hit=(dot(plane.xy,p.xy)+plane.z+.104)/denom;
        if(hit<best){
          wall=vec3(-plane.xy,0.);
          best=hit;
        }
      }
    }
    return max(0.,best);
  }
  void main(){
    vec3 N=normalize(localNormal);
    vec3 V=normalize(viewRay);
    vec3 n=normalize(viewNormal);
    vec3 ray=normalize(localRay);
    vec3 dir=refract(ray,N,.68);
    vec3 p=at;
    float d = edge(p.xy);
    vec3 wall;
    float t=travel(p,dir,wall);
    vec3 hit=p+dir*t;
    float pos = smoothstep(-2.7,2.2,p.x+.65*p.y);
    vec3 trans = mix(vec3(.025,.95,.63),vec3(.005,.62,.97),pos);
    trans = mix(trans,vec3(.02,.21,1.0),smoothstep(-1.70,1.95,p.x+.6*p.y));
    if(layer==1.) trans=mix(vec3(.03,.94,.69),vec3(.016,.24,.93),smoothstep(-2.68,-.52,p.x));
    if(layer==2.) trans=mix(vec3(.006,.67,.87),vec3(.016,.20,.96),smoothstep(.35,3.,p.x));
    float face=abs(wall.z);
    float along=dot(hit.xy,vec2(.78,.60));
    float across=dot(p.xy,vec2(.80,-.60));
    float u=along+.9*ray.x;
    float v=across-.7*ray.y;
    float edgeBack=edge(hit.xy);
    float glint = dot(dir.xy,vec2(-.65,.73));
    float light=band(v+1.65,.74)+.3*band(u+1.35,.65);
    float wave=v+.25*sin(.92*u-.45)+ray.x;
    float caustic=.21*band(wave+1.72,.34)+.13*band(wave+1.79,.062);
    caustic+=.46*band(edgeBack+.058,.017)+.1*band(edgeBack-.036,.092);
    vec3 col=trans*(.72+.26*light+.225*sin(1.6*u+v+glint*3.));
    col+=mix(trans,vec3(.96,.99,1.),.57)*(.32*light+caustic);
    col+=vec3(.46,.68,1.)*band(wave+.67,.2)*.18;
    float arc=v-.58*u+sin(.91*u-.5+ray.x)*.52+1.42;
    col+=vec3(.52,.91,1.)*(.17*band(arc,.14)+.08*band(arc+.12,.041)) * smoothstep(.0,1.2,d);
    col+=vec3(.025,.26,.49)*band(v+.42,.23);
    col+=vec3(.46,.62,.85)*band(u-.72,.08)*band(v+1.74,.65)*.38;
    if(layer==1.)col*=.97-.58*smoothstep(-2.1,-.45,p.x);
    if(layer==2.)col*=.58+.65*smoothstep(.35,2.3,p.x);
    vec3 bounce=reflect(dir,wall);
    float t2=travel(hit,bounce,wall);
    vec3 hit2 = hit+t2*bounce;
    float u2=hit2.z/depth;
    vec3 edgeColor=trans*(.15+.8*band(u2+.14,.62)+.28*band(u2-.82,.2));
    edgeColor+=trans*studio(bounce+vec3(.25,.45,0.))*.36;
    edgeColor+=vec3(.65,.9,1.)*band(hit.z+.21,.063)*.85;
    edgeColor+=vec3(.7,.88,1.)*(.55*band(hit.z-.18,.036)+.68*band(hit.z-.25,.007));
    col=mix(edgeColor,col,face);
    float side=1.-smoothstep(.12,1.,abs(N.z));
    float fresnel = pow(1. - max(0.,dot(-V,n)),3.);
    vec3 reflected=reflect(V,n);
    vec3 walls=trans*(.26+.55*(1.+sin(p.z*9.+dot(p.xy,vec2(.24))))*.5);
    walls+=vec3(.39,.75,1.)*(.43*band(p.z/depth-.46,.09)+.76*band(p.z/depth+.72,.05));
    col=mix(col,walls,side*.73);
    vec3 lightbox = studio(reflected+vec3(.025*sin(at.x*1.8),.08*sin(at.y*2.+at.x),0.));
    col+=lightbox*(.12+.49*side+.21*fresnel);
    col+=vec3(.74,.94,1.)*band(d-.01,.017)*.4;
    col+=vec3(.81,.96,1.)*band(n.z-.86,.072)*.36*side;
    col+=vec3(.68,.94,1.)*fresnel*.71;
    gl_FragColor=vec4(col,1.);
  }
`;

// Three folds of the original logomark, measured in hundredths of an artboard.
const pieces = [
  [
    [-3.65, -2.62],
    [-1.29, -2.62],
    [1.16, 0.57],
    [-0.3, 2.54],
  ],
  [
    [-2.57, 2.68],
    [-1.36, 0.92],
    [-0.25, 2.46],
    [-0.38, 2.68],
  ],
  [
    [-0.24, -1.16],
    [1.12, -2.68],
    [3.64, -2.68],
    [2.42, -1.16],
  ],
];

function piece(index: number) {
  const points = pieces[index].map(([x, y]) => new Vector2(x, y));
  const outline = new Shape();
  const planes = points.map((p, i) => {
    const prev = points[(i + 3) % 4],
      next = points[(i + 1) % 4];
    const radius = index === 0 && i === 2 ? 0.3 : 0.12;
    const a = p.clone().addScaledVector(prev.clone().sub(p).normalize(), radius);
    const b = p.clone().addScaledVector(next.clone().sub(p).normalize(), radius);
    if (i === 0) outline.moveTo(a.x, a.y);
    else outline.lineTo(a.x, a.y);
    outline.quadraticCurveTo(p.x, p.y, b.x, b.y);
    const dir = next.clone().sub(p).normalize();
    return new Vector3(-dir.y, dir.x, p.x * dir.y - p.y * dir.x);
  });
  outline.closePath();
  const depth = index === 0 ? 1.02 : 0.88;
  const geometry = new ExtrudeGeometry(outline, {
    depth,
    curveSegments: 10,
    bevelEnabled: true,
    bevelThickness: 0.15,
    bevelSize: 0.105,
    bevelSegments: 20,
  });
  geometry.translate(0, 0, -depth / 2);
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      planes: { value: planes },
      layer: { value: index },
      depth: { value: depth / 2 + 0.15 },
    },
  });
  const mesh = new Mesh(geometry, material);
  mesh.position.z = index === 0 ? 0.12 : -0.22;
  return mesh;
}

export function makeMark() {
  const mark = new Group();
  mark.add(piece(0), piece(1), piece(2));
  return mark;
}
