(function () {
  'use strict';
  const data = window.SMDP_FIXTURE;
  const labels = {'ST-01': 'Assembly', 'ST-02': 'Functional test', 'ST-03': 'Quality control'};
  const station = document.getElementById('station');
  const result = document.getElementById('result');
  const average = rows => rows.length ? rows.reduce((sum, e) => sum + e.cycle_time_seconds, 0) / rows.length : null;
  const element = (tag, text, cls) => {const e=document.createElement(tag); if(text!==undefined)e.textContent=text; if(cls)e.className=cls; return e;};
  function render() {
    const rows=data.filter(e => (station.value==='all'||e.station_id===station.value)&&(result.value==='all'||e.result===result.value));
    const avg=average(rows);
    document.getElementById('event-count').textContent=rows.length;
    document.getElementById('failed-count').textContent=rows.filter(e=>e.result==='FAIL').length;
    document.getElementById('mean-cycle').textContent=avg===null?'—':avg.toFixed(2)+' s';
    const chart=document.getElementById('chart'); chart.replaceChildren();
    Object.entries(labels).forEach(([id,label])=>{
      const val=average(rows.filter(e=>e.station_id===id));
      const row=element('div',undefined,'chart-row'); row.append(element('span',label));
      const track=element('div',undefined,'track');track.setAttribute('aria-hidden','true');
      const bar=element('div',undefined,'bar');bar.style.width=val===null?'0%': Math.min(val/25*100,100)+'%';track.append(bar);row.append(track);
      row.append(element('span',val===null?'—':val.toFixed(2),'chart-val'));chart.append(row);
    });
    const body=document.getElementById('events');body.replaceChildren();
    document.getElementById('table-caption').textContent='First '+Math.min(rows.length,12)+' of '+rows.length+' station events';
    for (const e of rows.slice(0,12)) {
      const row=element('tr');row.append(element('td',e.device_id),element('td',labels[e.station_id]),element('td',e.result,'outcome outcome-'+e.result.toLowerCase()),element('td',e.cycle_time_seconds.toFixed(2)));body.append(row);
    }
    if(!rows.length){const row=element('tr');const cell=element('td','No matching events');cell.colSpan=4;row.append(cell);body.append(row);}
  }
  station.addEventListener('change',render);result.addEventListener('change',render);render();
})();
