"""Read model70.mjs JSON from standard input. Write the period and unit tables."""
import csv
import json
import math
import sys
from pathlib import Path

if len(sys.argv) != 2:
    raise SystemExit("Usage: node model70.mjs | python3 expand70.py OUTPUT_DIRECTORY")
dest = Path(sys.argv[1])
results = json.load(sys.stdin)
rows = results["rows"]
assert len(rows) == 1470 and len(results["units"]) == 124
# Turconi, Boldrin & Astrup (2013), doi:10.1016/j.rser.2013.08.013, Table 2.
# JRC fuel factors in the game from doi:10.2760/014585, Table 4.
# Exchange columns adapted from Karl, Maslesa & Birkved (2019), Table 1,
# doi:10.1016/j.dib.2019.01.032 (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/).
# Use the same TWh for each alternative. Convert m² to km² and m²·years to km²·years.
# Turconi Table 2 upper section. Low and high g CO₂e, mg NOₓ, mg SO₂ per kWh.
sources = 'water nuclear wind sea sun wood gas oil coal'.split()
wind = (3,41,20,110,20,90)
factors = [(2,20,4,60,1,30),(3,35,10,40,3,38),wind,wind,(13,190,150,400,120,290),
           (8.5,130,80,1700,30,940),(380,1000,200,3800,10,320),
           (530,900,500,1500,850,8000),(660,1050,300,3900,30,6700)]
pollutants = [('co2e','Mt CO₂e','g CO₂e'),('nox','kt NOₓ','mg NOₓ'),('so2','kt SO₂','mg SO₂')]
# Karl Table 1 exchange factors in the same order as the published indicators.
keys = ('fossil marine acid radiation fresh_tox oxidants land_tox marine_tox climate_mt '
        'particles human metal transform urban water freshwater ozone agriculture').split()
exchange = {
 'continental':[.169,2.1e-4,9.6e-4,.129,.0139,7.1e-4,1.76e-5,.0132,.648,3.6e-4,.499,
                .0122,4.1e-5,.00271,2.22,8.5e-4,3.79e-8,.0604],
 'nordic':[.0073,3.99e-6,8.13e-5,.0104,2.9e-4,6.45e-5,1.38e-6,2.7e-4,.0278,5.21e-5,
           .0073,.00279,1.59e-5,.00027,1.32,7.17e-6,3.46e-9,.00968]}
extra_units = {}
def expand(r):
    added = {}
    def put(k,x,u):
        added[k] = x
        extra_units[k] = u
    for i,(name,unit,rate) in enumerate(pollutants):
        for j,side in enumerate(('low','high')):
            v = sum(r[k+'_twh']*f[2*i+j] for k,f in zip(sources,factors))
            p = 'turconi_'+name+'_'+side
            put(p,v/1000 if r['power_twh'] else None,unit)
            put(p+'_rate',v/r['power_twh'] if r['power_twh'] else None,rate+'/kWh')
    for oil in ('heating','diesel','petrol'):
        def total(field):
            return sum(r['jrc_'+k+'_'+field] for k in ('bituminous','gas','peat',oil))
        p = 'fossil_'+oil+'_'
        direct,full = total('direct_mt'),total('full_mt')
        put(p+'twh',total('twh'),'TWh')
        for k,v in [('direct',direct),('supply',full-direct),('full',full)]:
            put(p+k+'_mt',v,'Mt CO₂e')
    for origin,column in exchange.items():
        for k,f in zip(keys,column):
            scale = 1000 if k in ('transform','urban','agriculture') else 1
            v = r['net_imports_twh']*f*scale
            if k=='climate_mt': assert v==r[origin+'_imports_mt']
            put('imports_'+origin+'_'+k,v,results['units']['denmark_'+k])
    assert len(added)==60 and not added.keys() & r.keys()
    return {**r,**added}

expanded = [expand(r) for r in rows]
units = {**results["units"], **extra_units}
assert len(units) == 184
assert len({(r['id'],r['plan'],r['start'],r['end']) for r in expanded}) == 1470
assert all(list(r) == list(units) for r in expanded)
assert all(math.isfinite(x) for r in expanded for x in r.values() if isinstance(x,float))
assert sum(r['stress_total'] or 0 for r in expanded) == 70*256
for i in range(0,len(expanded),21):
    total,*decades = expanded[i:i+21]
    assert total['period']=='full' and total['years']==200
    assert [r['start'] for r in decades] == list(range(1850,2050,10))
    for k in units:
        if k.endswith(('_twh','_mt')) and k != 'annual_net_mt':
            assert math.isclose(total[k] or 0, sum(r[k] or 0 for r in decades), abs_tol=1e-8,rel_tol=1e-11), k
dest.mkdir(exist_ok=True,parents=True)
def write(name, data):
    with (dest/name).open('w',newline='',encoding='utf-8-sig') as file:
        writer=csv.DictWriter(file,fieldnames=list(data[0]))
        writer.writeheader()
        writer.writerows(data)
write('expanded70.csv',expanded)
write('units70.csv',[dict(field=k,unit=u) for k,u in units.items()])
print(f"{len(expanded)} rows, {len(units)} fields")
