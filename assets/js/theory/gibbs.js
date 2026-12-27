// What nature allows: the most work that a change can give, or the least that it needs, is its Gibbs energy. This file has the data of eleven substances and the few laws that the page of the theory needs.
// Data: NASA polynomials of the gases from GRI-Mech 3.0 (http://combustion.berkeley.edu/gri-mech/), graphite from the NASA database, both as they come with Cantera; pressure 1 atm.
// Liquid water at 25 °C: heat of formation -285.83 kJ/mol, entropy 69.95 J/(mol K) (CODATA 1984, NIST Chemistry WebBook). tests/theory.test.mjs checks the results against printed values.
// Each line: temperature in the middle (K), seven numbers below it, seven numbers above it.
const SP={
  H2:[1000,[2.34433112,0.00798052075,-0.000019478151,2.01572094e-8,-7.37611761e-12,-917.935173,0.683010238],[3.3372792,-0.0000494024731,4.99456778e-7,-1.79566394e-10,2.00255376e-14,-950.158922,-3.20502331]],
  O2:[1000,[3.78245636,-0.00299673416,0.00000984730201,-9.68129509e-9,3.24372837e-12,-1063.94356,3.65767573],[3.28253784,0.00148308754,-7.57966669e-7,2.09470555e-10,-2.16717794e-14,-1088.45772,5.45323129]],
  N2:[1000,[3.298677,0.0014082404,-0.000003963222,5.641515e-9,-2.444854e-12,-1020.8999,3.950372],[2.92664,0.0014879768,-5.68476e-7,1.0097038e-10,-6.753351e-15,-922.7977,5.980528]],
  H2O:[1000,[4.19864056,-0.0020364341,0.00000652040211,-5.48797062e-9,1.77197817e-12,-30293.7267,-0.849032208],[3.03399249,0.00217691804,-1.64072518e-7,-9.7041987e-11,1.68200992e-14,-30004.2971,4.9667701]],
  CO:[1000,[3.57953347,-0.00061035368,0.00000101681433,9.07005884e-10,-9.04424499e-13,-14344.086,3.50840928],[2.71518561,0.00206252743,-9.98825771e-7,2.30053008e-10,-2.03647716e-14,-14151.8724,7.81868772]],
  CO2:[1000,[2.35677352,0.00898459677,-0.00000712356269,2.45919022e-9,-1.43699548e-13,-48371.9697,9.90105222],[3.85746029,0.00441437026,-0.00000221481404,5.23490188e-10,-4.72084164e-14,-48759.166,2.27163806]],
  CH4:[1000,[5.14987613,-0.0136709788,0.0000491800599,-4.84743026e-8,1.66693956e-11,-10246.6476,-4.64130376],[0.074851495,0.0133909467,-0.00000573285809,1.22292535e-9,-1.0181523e-13,-9468.34459,18.437318]],
  CH3OH:[1000,[5.71539582,-0.0152309129,0.0000652441155,-7.10806889e-8,2.61352698e-11,-25642.7656,-1.50409823],[1.78970791,0.0140938292,-0.00000636500835,1.38171085e-9,-1.1706022e-13,-25374.8747,14.5023623]],
  NH3:[1000,[4.2860274,-0.004660523,0.000021718513,-2.2808887e-8,8.2638046e-12,-6741.7285,-0.62537277],[2.6344521,0.005666256,-0.0000017278676,2.3867161e-10,-1.2578786e-14,-6544.6958,6.5662928]],
  C:[1000,[-0.310872072,0.00440353686,0.00000190394118,-6.38546966e-9,2.98964248e-12,-108.650794,1.11382953],[1.45571829,0.00171702216,-6.97562786e-7,1.35277032e-10,-9.67590652e-15,-695.138814,-8.52583033]],
  NO:[1000,[4.2184763,-0.004638976,0.000011041022,-9.3361354e-9,2.803577e-12,9844.623,2.2808464],[3.2606056,0.0011911043,-4.2917048e-7,6.9457669e-11,-4.0336099e-15,9920.9746,6.3693027]]};
export const R=8.314462618,T0=298.15;                                                      // J/(mol K), K
const pick=(s,T)=>{const[m,a,b]=SP[s];return T<m?a:b};
export const H=(s,T)=>{if(s==="water")return-285830;const a=pick(s,T);return R*T*(a[0]+T*(a[1]/2+T*(a[2]/3+T*(a[3]/4+T*a[4]/5)))+a[5]/T)};   // J/mol
export const S=(s,T)=>{if(s==="water")return 69.95;const a=pick(s,T);return R*(a[0]*Math.log(T)+T*(a[1]+T*(a[2]/2+T*(a[3]/3+T*a[4]/4)))+a[6])};           // J/(mol K)
// A reaction: {substance: how many, below zero for what goes in}. In kJ
export const dH=(r,T=T0)=>{let s=0;for(const k in r)s+=r[k]*H(k,T);return s/1e3},dS=(r,T=T0)=>{let s=0;for(const k in r)s+=r[k]*S(k,T);return s/1e3},dG=(r,T=T0)=>dH(r,T)-T*dS(r,T);

export const FORM={
  water:{water:-1,H2:1,O2:.5},                 // split water
  steam:{H2O:-1,H2:1,O2:.5},                   // split steam
  co2:{CO2:-1,CO:1,O2:.5},                     // split CO2
  ch4:{CH4:-1,C:1,H2:2},                       // split methane
  no:{N2:-.5,O2:-.5,NO:1},                     // burn nitrogen
  nh3:{N2:-.5,water:-1.5,NH3:1,O2:.75},        // ammonia from air and water
  meoh:{CO2:-1,water:-2,CH3OH:1,O2:1.5},       // methanol from CO2 and water
  coal:{C:-1,O2:-1,CO2:1},                     // burn carbon
  gas:{CH4:-1,O2:-2,CO2:1,H2O:2},              // burn methane, the water stays vapour
};
// Heat of one unit that a perfect heat pump brings from the cold side to the warm side with one unit of work (Carnot). Temperatures in °C
export const pump=(warm,cold)=>(warm+273.15)/(warm-cold);
// Work that a kilogram of fuel can still give after it has burnt in cold air, as a share of its heat (lower heating value): the flame gas cools down to 25 °C and gives work on the way. air: how much more air than needed
export function flame(r,air=1){
  const fuel=Object.keys(r).find(k=>r[k]<0&&k!=="O2"),o=-r.O2,n=o*air*3.76,out={CO2:r.CO2||0,H2O:r.H2O||0,N2:n,O2:o*(air-1)},heat=-dH(r)*1e3,h=T=>{let s=0;for(const k in out)s+=out[k]*(H(k,T)-H(k,T0));return s};
  let a=T0,b=3500;for(let i=0;i<50;i++){const m=(a+b)/2;h(m)<heat?a=m:b=m}let ds=0;for(const k in out)ds+=out[k]*(S(k,a)-S(k,T0));return{T:a,share:1-T0*ds/heat,fuel};
}
// Least work to take one mol of a gas with the share x out of a big mixture (J/mol)
export const lift=(x,T=T0)=>R*T*Math.log(1/x);
export const BETZ=16/27;
