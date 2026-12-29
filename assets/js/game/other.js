// The letters in the other worlds (worlds.js). Most letters are the same in every world. Some would say things that do not happen there: they stand here, and a few others get one more sentence.
import {WID} from "./worlds.js";
// f(old text) gives the new text; a letter with a new question or new choices names them
const with0=(a,b)=>x=>x.replace(a,b),first=a=>x=>a+" "+x;
// the opening of letter 13 when nothing else has happened (story.js writes it; the worlds below ask for it by this name, not by its words)
export const SUNDAYS="Father has closed the filling station on Sundays, for old times' sake.";
export const OTHER={
 [WID.cheap]:{
  12:{text:()=>"My name is Lone and I am ten. On Sundays the whole country drives out to the sea, and in the evening it drives home again. Father has two more pumps now. Mother says that almost all our energy is oil from far away, and that one day somebody could close the tap. She says it at every dinner, and nobody has closed it yet. I am the only one in our street who rides a bicycle to school. I ring my bell so that the cars know that I am there.",
   open:()=>"At home it is warm, and nobody asks what it costs.",ask:"Oil is cheap. Do we change something all the same?"},
  13:{open:(s,old)=>old===SUNDAYS?"Father has opened a second filling station, and he is planning a third.":old},
  15:{text:first("Oil is as cheap as it was when I was a child.")},
  17:{text:first("Oil is cheap, and people ask me what my bottle is good for.")}},
 [WID.dear]:{
  13:{open:(s,old)=>old===SUNDAYS?"Father opens the filling station on three days a week. More is not worth his time.":old},
  14:{text:first("Oil is still as dear as when I was ten, and we have stopped waiting for it to change.")},
  16:{text:with0("Six of ten hectares of Denmark are fields like mine.","Diesel is so dear that I count the metres I plough.")}},
 [WID.fast]:{
  13:{text:first("Every year they show us something that could not be done the year before.")},
  14:{text:()=>"The first wind turbines in the sea were built off Vindeby when I was a student. Now every shipyard has a drawing of them on its wall. We sailed out with this chart to look for the next place, and I was sick all the way. Mother came with us, old as she is. She took her slide rule out of her pocket, held it against the horizon and closed one eye. Then she said: I did not think that I would see this."},
  17:{text:()=>"I am the chemist of the family. The bottle comes from the first plant that I built. Electrolysers part water with power from the wind, the hydrogen takes hold of CO₂, and what flows out is methanol. When I began, visitors came to see it as one goes to see a comet. Now the lorry comes for it every morning, and nobody looks up. Marie lit a classroom with wind and hydrogen in 1895. She would ask why we needed so long.",ask:"There is more green hydrogen every year. Who gets it first?"}},
 [WID.slow]:{
  14:{text:()=>"We want to put wind turbines into the sea off Vindeby. Nobody in the world has done it. We sailed out with this chart to measure the ground, and I was sick all the way. Mother came with us, old as she is. She took her slide rule out of her pocket, held it against the horizon and closed one eye. Then she said: not yet. The money went to something else that winter. I have put the chart into the chest for the one who tries again.",
   ask:"The sea has to wait. What do we do until then?",more:"walls straw"},
  17:{text:()=>"I am the chemist of the family. This is the first bottle that we have filled, and it took us a whole winter. A small electrolyser parts water with power from the wind. The hydrogen takes hold of CO₂, and what drips out is methanol. The museum has already asked for the bottle. Marie lit a classroom with wind and hydrogen in 1895. We needed a hundred and thirty years to find her lamp again, and we are still looking for the switch.",
   ask:"The new fuels are not ready. What do we do until they are?",more:"glass slurry"}},
 [WID.alone]:{
  15:{text:x=>x+" No cable leads to a neighbour whom we could ask."}},
 [WID.nostore]:{
  18:{text:()=>"This sandstone comes from 1,800 metres below the North Sea. It once held oil, and it could hold our smoke. The people on the coast said no, and the parliament followed them. I have held the core in my hands. One can see nothing at all, and that was what frightened them. My daughter Alma is seven. She asks why we make a thing that nobody wants to have near him. She does not let go of it, and I have promised her an answer."}},
 [WID.calm]:{
  0:{text:with0("The stream turns the stones, and in a dry summer it rests, and so do I.","The stream turns the stones. The windmill would do it too, but its sails stand still on many days.")},
  4:{text:with0("When the wind sleeps, the lamp still burns","The wind sleeps often here. The lamp still burns")},
  15:{text:x=>x+" There are many still nights."}},
 [WID.full]:{
  4:{text:with0("I teach at the school in Askov.","I teach at the school in Askov. Every year it has more children than chairs.")},
  16:{text:with0("Six of ten hectares of Denmark are fields like mine.","We are as many as the Dutch, and all want land.")}},
 [WID.learn]:{
  17:{text:first("Each solar module that we built made the next one cheaper, so nobody waits any more.")}},
 [WID.limit]:{
  17:{text:first("Ships with new wings wait in line before our harbour, and nobody can build them faster.")}},
 [WID.enough]:{
  17:{text:first("My brother has sold his car. He says that he has more time now.")},
  19:{text:with0("for the visitors.","for the visitors, who come by train and by bicycle.")}},
 [WID.amoc]:{
  18:{text:with0("My daughter Alma is seven.","My daughter Alma is seven. She has learnt to skate on the sea.")},
  19:{text:with0("the stream still turns the stones for the visitors.","the stream turns the stones for the visitors, if it is not frozen.")}}
};
