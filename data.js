const LINKS=[
['Linkedin','@akankshapal1268','https://www.linkedin.com/in/akankshapal1268/'],
['Github','@Akankshaa1268','https://github.com/Akankshaa1268'],
['Gmail','akankshapal1207@gmail.com','mailto:akankshapal1207@gmail.com'],
['Leetcode','@akankshaexl','https://leetcode.com/u/akankshaexl/'],
['Codeforces','@akankshapal','https://codeforces.com/profile/akankshapal'],
['Resume','/resume','https://drive.google.com/file/d/1KV_CjWmWB73osabR25mT8XuiadTf_OBj/view?usp=sharing']]

// name, image, link, stack, description, code link (optional)
const WORK=[
['Kohra Kavach','kohra','https://kohra-kavach.onrender.com/','Next.js,TypeScript,AWS,MQTT,Node.js','Fog crash warnings for Indian highways. When one vehicle brakes hard, every vehicle behind it gets a red screen and a voice alert in Hindi or English within milliseconds. Covers 8 expressways, with trucks and buses warned first.','https://github.com/Akankshaa1268/kohra-kavach'],
['Fire Fighting Robot','robot','https://www.linkedin.com/in/akankshapal1268/details/projects/','Arduino,IoT,Flame sensors,Servo,Motor control','An autonomous ground vehicle that senses which direction a fire is in, drives itself towards it, and puts it out with a pump and a servo that sweeps the spray.'],
['Mr. Bingo','mrbingo','https://mrbingo-two.vercel.app/','React,JavaScript,Node.js,Firebase,Vite','An AI-powered behavioral intelligence web platform that analyzes cognitive game data to predict emotional triggers and generate actionable insights for parents of neurodivergent children.'],
['Traffic Management Model','parking','https://parking.codexarena.app/','Python,Dockerfile,HTML','AI-driven parking intelligence that detects illegal-parking hotspots, scores their impact on traffic flow, forecasts where they will be next, and hands officers a mobile playbook for targeted deployment.'],
['Stash','stash','https://stash-igdtuw.vercel.app/','React,TypeScript,Tailwind','An academic resource portal with curated branch-wise and semester-wise notes, PYQs and books. 16,700+ weekly visits.'],
['3d Portfolio','threed','https://akankshapal.vercel.app/','Three.js,React,Framer Motion,Tailwind CSS,Vite','Smooth animations, dynamic sections and interactive 3D elements.'],
['NeuroLens','neuro','https://github.com/Akankshaa1268/neuro','Three.js,React.js,Tailwind,FastAPI,NumPy,Pydicom,TensorFlow','Surgical decision platform that turns 2D MRI slices into 3D digital twins using a 3D U-Net segmentation pipeline.'],
['Tarzan','tarzan','https://github.com/Akankshaa1268/tarzan','Node.js,JavaScript,FastAPI,Firebase,TypeScript','Manage orders with ease. Google authentication and Redux state management.'],
['Petora','petora','https://github.com/Akankshaa1268/petora-frontend','React,JavaScript,Three.js,CSS','A web tool for animals and humans: detects animal emotions and diseases, and gives people 3D assessments with nearby doctor recommendations.'],
['Mirror','mirror','https://github.com/Akankshaa1268/Mirror-web-app','Next.js,TypeScript,Tailwind CSS,Prisma,Chart.js','Scans files (PDF, CSV, DOCX) for threats, anomalies and risks, with explainable results and visual reports for non-technical users.'],
['Virtual Vakil','vakil','https://github.com/Akankshaa1268/virtual-vakil-full','React,FastAPI,Python,Gemini API,OCR,Vite','AI-powered legal assistant that helps people understand legal documents and ask about Indian law in simple terms.'],
['Campus Connect','campus','https://www.figma.com/proto/aZsXUIN228GNluWa7nRVFp/Campus-Connect?node-id=2-4&p=f&t=hScD3pJmwPLwwf00-1&scaling=contain&content-scaling=fixed&page-id=0%3A1','Figma','Prototype of a centralized platform to streamline information across campus and enhance engagement.'],
['Cardigan','cardigan','https://www.figma.com/design/iIFplEa9YyGkXNtMYkVWrk/Cardigan?node-id=0-1&m=dev&t=onCVzJGpwrab5o0s-1','Figma','Prototype of a platform that connects individuals with NGOs while offering unique benefits.']]

const PHOTOS=[['plane','Flower stall at night'],['sunset','Orange sunset behind branches'],['bng','Lamp beside a dark curtain'],['clouds','Yellow car under a street lamp'],['lotus','Lotus Temple behind leaves'],['bar','Corridor of light lines'],['planeout','Auto rickshaw in a wet car park'],['qutub','Carved stone at Qutub'],['redbrick','Long corridor in black and white'],['sft','View from inside a pink auto'],['vase','Small plant in a mustard pot']]

// shown only until /api/spotify answers. cover, title, time, artist
const TRACKS=[['redbrick','long corridor','1:12 am','sample artist'],['bng','lamp light','2:05 am','sample artist'],['clouds','yellow car','9:20 am','sample artist'],['lotus','lotus, out of focus','10:48 am','sample artist'],['planeout','wet parking lot','12:30 pm','sample artist'],['sft','pink auto','2:15 pm','sample artist'],['qutub','carved in stone','4:02 pm','sample artist'],['sunset','branches at six','5:55 pm','sample artist'],['plane','flower stall','7:40 pm','sample artist'],['bar','neon hallway','9:26 pm','sample artist'],['vase','mustard','11:34 pm','sample artist']]

// skill, x, y, where it got used
const NODES=[
['c / c++',4,10,'what i solve problems in, 1000+ so far.'],
['dsa',10,32,'codeforces pupil, leetcode knight, and i mentor others in it.'],
['oop',2,54,'cs core at igdtuw.'],
['operating systems',5,78,'cs core at igdtuw.'],
['networks',18,64,'first met it as a stem mentee at iit delhi, through cryptography.'],
['iot',14,96,'an autonomous fire fighting robot, and live vehicle data in kohra kavach.'],
['arduino',26,99,'the brain of my fire fighting robot: flame sensors, motors, pump and servo.'],
['aws',36,56,'the lambda, dynamodb and iot core stack i wrote for kohra kavach.'],
['web security',28,86,'secure coding and forensics labs at igdtuw.'],
['system design',26,46,'cs core, and the hld and lld library inside intervieweasy.'],
['r',22,4,'one of the seven languages i write.'],
['python',28,20,'neurolens, virtual vakil and the traffic model.'],
['tensorflow',44,3,'the 3d u-net inside neurolens.'],
['mediapipe',63,8,'reads engagement in real time in mr. bingo.'],
['fastapi',42,34,'turns segmentation masks into 3d meshes for neurolens.'],
['llm apis',56,22,'production gen ai features at 108 systems.'],
['rag',78,4,'ingestion, embeddings and vector search at 108 systems.'],
['mcp agents',80,20,'agent workflows that call external tools at 108 systems.'],
['xrpl / evm',95,12,'wallet connect and transaction signing at 108 systems.'],
['typescript',66,36,'kohra kavach, stash and features at 108 systems.'],
['javascript',48,54,'intervieweasy, mr. bingo and petora.'],
['react',70,54,'almost everything on my work page.'],
['next.js',86,44,'intervieweasy, kohra kavach and mirror.'],
['node.js',52,72,'mern apps at igdtuw, now 108 systems.'],
['three.js',94,62,'my 3d portfolio, neurolens and petora.'],
['tailwind',82,72,'stash, mirror and intervieweasy.'],
['supabase',68,82,'row level security for 20k+ intervieweasy users.'],
['sql',42,90,'postgres, mostly through supabase.'],
['dbms',38,70,'cs core at igdtuw.'],
['firebase',56,98,'mr. bingo and tarzan.'],
['cloudflare r2',84,92,'file storage behind intervieweasy.'],
['vercel',97,34,'where intervieweasy, stash and this site live.']]
const EDGES=[['iot','arduino'],['arduino','c / c++'],['aws','iot'],['aws','node.js'],['aws','system design'],['c / c++','dsa'],['c / c++','oop'],['c / c++','operating systems'],['dsa','python'],['dsa','system design'],['oop','system design'],['operating systems','networks'],['networks','iot'],['networks','web security'],['networks','system design'],['python','r'],['python','tensorflow'],['python','fastapi'],['python','rag'],['tensorflow','mediapipe'],['tensorflow','fastapi'],['fastapi','llm apis'],['llm apis','rag'],['llm apis','mcp agents'],['mcp agents','typescript'],['xrpl / evm','typescript'],['mediapipe','react'],['typescript','javascript'],['typescript','react'],['javascript','react'],['javascript','node.js'],['react','next.js'],['react','three.js'],['react','tailwind'],['next.js','vercel'],['next.js','supabase'],['next.js','cloudflare r2'],['node.js','firebase'],['node.js','web security'],['supabase','sql'],['sql','dbms'],['dbms','system design']]
const WHERE={'kohra kavach':'https://kohra-kavach.onrender.com/','fire robot':'https://www.linkedin.com/in/akankshapal1268/details/projects/','mr. bingo':'https://mrbingo-two.vercel.app/','stash':'https://stash-igdtuw.vercel.app/','neurolens':'https://github.com/Akankshaa1268/neuro','virtual vakil':'https://github.com/Akankshaa1268/virtual-vakil-full','mirror':'https://github.com/Akankshaa1268/Mirror-web-app','petora':'https://github.com/Akankshaa1268/petora-frontend','tarzan':'https://github.com/Akankshaa1268/tarzan','3d portfolio':'https://akankshapal.vercel.app/','intervieweasy':'https://intervieweasy.in/','traffic model':'https://parking.codexarena.app/','leetcode':'https://leetcode.com/u/akankshaexl/','codeforces':'https://codeforces.com/profile/akankshapal'}
const USED={iot:['fire robot','kohra kavach'],arduino:['fire robot'],aws:['kohra kavach'],'c / c++':['leetcode','codeforces'],dsa:['leetcode','codeforces'],'system design':['intervieweasy'],python:['neurolens','virtual vakil','traffic model'],tensorflow:['neurolens'],mediapipe:['mr. bingo'],fastapi:['neurolens','virtual vakil'],typescript:['kohra kavach','stash','mirror'],javascript:['intervieweasy','mr. bingo','petora'],react:['stash','mr. bingo','neurolens'],'next.js':['intervieweasy','kohra kavach','mirror'],'three.js':['3d portfolio','neurolens','petora'],tailwind:['stash','mirror','intervieweasy'],supabase:['intervieweasy'],sql:['intervieweasy'],firebase:['mr. bingo','tarzan'],'cloudflare r2':['intervieweasy'],vercel:['intervieweasy','stash']}

// backup of the real LeetCode calendar for @akankshaexl, saved 25 dec 2026. used only if /api/leetcode is down. day (base 36) : submissions
const LC=`fi5:5 fi6:1 fi7:3 fi8:4 fic:3 fii:1 fij:1 fik:4 fil:3 fim:5 fio:3 fiq:7 fis:1 fit:4 fiu:4 fiw:13 fix:2 fiy:5 fiz:4 fj0:3 fj1:5 fj2:2 fj3:2 fj4:5 fj5:1 fj6:4 fj7:1 fj8:1 fj9:1 fja:1 fjb:1 fjc:1 fjd:1 fje:1 fjf:4 fjg:1 fjj:3 fjv:3 fjy:2 fk3:2 fk4:1 fk5:1 fk6:2 fk7:1 fkc:1 fkd:4 fki:1 fkj:1 fkk:6 fkl:1 fkm:10 fkn:12 fko:4 fkp:4 fkq:1 fkr:1 fks:7 fkt:4 fku:9 fkv:3 fkw:1 fkx:1 fky:1 fkz:1 fl0:2 fl1:1 fl2:1 fl3:2 fl4:1 fl5:1 fl6:2 fl7:1 fl8:1 fl9:1 fla:3 flb:1 flc:1 fm4:4 fm5:1 fm9:1 fma:2 fmb:1 fmc:2 fml:1 fmm:1 fmn:1 fmo:6 fmp:5 fmq:1 fmr:1 fms:1 fmt:3 fmu:6 fmv:4 fmw:4 fmx:2 fmy:2 fmz:5 fn0:5 fn1:1 fn2:2 fn3:1 fn4:2 fn5:1 fn6:6 fn7:4 fn8:17 fn9:3 fna:4 fnb:8 fnc:14 fnd:2 fne:8 fnf:4 fng:3 fnh:5 fni:5 fnj:4 fnk:5 fnl:3 fnm:4 fnn:2 fno:1 fnp:4 fnq:5 fnr:1 fns:2 fnt:3 fnu:3 fnv:1 fnw:1 fnx:5 fny:7 fnz:1 fo0:1 fo1:7 fo2:1 fo3:1 fo4:1 fo5:4 fo6:2 fo7:1 fo8:1 fo9:1 foa:1 fob:2 foc:2 fod:3 foe:1 fof:1 fog:1 foh:2 foi:2 foj:1 fok:2 fol:3 fom:2 fon:1 foo:10 fop:1 foq:3 for:3 fos:9 fot:10 fou:6 fov:5 fow:1 fox:2 foy:2 foz:1 fp0:4 fp1:4 fp2:1 fp3:2 fp4:1 fp5:5 fp6:2 fp7:4 fp8:8 fp9:9 fpa:1 fpb:2 fpc:2 fpd:1 fpe:8 fpf:2 fpg:1 fph:1 fpi:8 fpj:1 fpk:1 fpl:3 fpm:5 fpn:1 fpo:4 fpp:1 fpq:2 fpr:1 fps:1 fpt:1 fpu:1 fpv:4 fpw:1 fpx:1 fpy:1 fpz:1 fq0:1 fq1:1 fq2:1 fq3:1 fq4:1 fq5:1 fq6:3 fq7:1 fq8:1 fq9:2 fqa:2 fqb:1 fqc:1 fqd:2 fqe:5 fqf:8 fqg:1 fqh:1 fqi:2 fqj:2 fqk:2 fql:6 fqm:6 fqn:1 fqo:1 fqp:1 fqq:3 fqr:8 fqs:4 fqt:1 fqu:1 fqv:2 fqw:1 fqx:1 fqy:1 fqz:1 fr0:10 fr1:1 fr2:5 fr3:1 fr4:1 fr5:2 fr6:2 fr7:1 fr8:1 fr9:2 fra:1 frb:1 frc:2 frd:1 fre:1 frf:3 frg:4 frh:1 fri:1 frj:1 frk:1 frl:1 frm:1 frn:1 fro:1 frp:1 frq:1 frr:2 frs:7 frt:4 fru:6 frv:1 frw:2 frx:1 fry:1 frz:1 fs0:1 fs1:1 fs2:10 fs3:4 fs4:2 fs5:4
fs6:6 fs7:12 fs8:7 fs9:10 fsa:8 fsb:11 fsc:6 fsd:7 fse:7 fsf:4 fsg:10 fsh:1 fsi:5 fsj:9 fsk:16 fsl:6 fsm:5 fsn:2 fso:1 fsp:1 fsq:9 fsr:8 fss:13 fst:1 fsu:3 fsv:4 fsw:1 fsx:3 fsy:4 fsz:1 ft0:4 ft1:1 ft2:1 ft3:1 ft4:1 ft5:1 ft6:1 ft7:2 ft8:1 ft9:1 fta:1 ftb:1 ftc:1 ftd:1 fte:1 ftf:1 ftg:1 fth:1 fti:1 ftj:1 ftk:1 ftl:1 ftm:2 ftn:1 fto:4 ftp:2 ftq:7 ftr:3 fts:7 ftt:1 ftu:1 ftv:2 ftw:1 ftx:1 fty:1 ftz:1 fu0:1 fu1:2 fu2:2 fu3:1 fu4:1 fu5:1 fu6:1 fu7:1 fu8:5 fu9:1 fua:2 fub:1 fuc:1 fud:4 fue:1 fuf:2 fug:1 fuh:1 fui:1 fuj:2 fuk:5 ful:2 fum:1 fun:2 fuo:1 fup:3 fuq:1 fur:1 fus:1 fut:3 fuu:3 fuv:1 fuw:1 fux:4 fuy:3 fuz:1 fv0:1 fv1:1 fv3:5 fv4:3 fv5:1 fv6:1 fv7:1 fv8:1 fv9:1 fva:1 fvb:1 fvc:1 fvd:3 fve:1 fvf:1 fvg:4 fvh:1 fvi:1 fvj:1 fvk:1 fvl:1 fvm:1 fvn:1 fvo:1 fvp:1 fvq:9 fvr:1 fvs:2 fvt:1 fvu:1 fvv:2 fvw:1 fvx:1 fvy:1 fvz:1 fw0:1 fw1:1 fw2:1 fw3:1 fw4:1 fw5:1 fw6:1 fw7:1 fw8:2 fw9:6 fwa:2 fwb:3 fwc:1 fwe:1 fwf:1 fwg:1 fwh:1 fwi:6 fwj:3 fwk:1 fwl:1 fwm:13 fwn:10 fwo:2 fwp:7 fwq:3 fwr:1 fws:1 fwt:1 fwu:3 fwv:1 fww:10 fwx:1 fwy:1 fwz:1 fx0:3 fx1:5 fx2:2 fx3:1 fx4:9 fx5:1 fx6:1 fx7:1 fx8:1 fx9:1 fxa:5 fxb:3 fxc:1 fxd:3 fxe:1 fxf:1 fxg:2 fxh:1 fxi:1 fxj:7 fxk:4 fxl:6 fxm:9 fxn:9 fxo:1 fxq:1 fxr:1 fxs:4 fxt:5 fxu:2 fxv:1 fxw:8 fxx:1 fxy:1 fxz:1 fy0:13 fy1:7 fy2:10 fy3:7 fy5:1 fy6:1 fy7:1 fy8:1 fy9:3 fya:8 fyb:1 fyd:1 fye:2 fyf:1 fyg:1 fyh:1 fyi:1 fyj:1 fyk:2 fyl:1 fym:2 fyn:2 fyo:1 fyp:1 fyq:1 fyr:1 fys:1 fyt:1 fyu:1 fyv:2 fyw:5 fyx:1 fyy:2 fyz:1 fz0:1 fz1:6 fz2:4 fz3:6 fz4:2 fz5:5 fz6:4 fz7:3 fz8:5 fz9:16 fza:1 fzb:1 fzc:1 fzd:10 fze:1 fzf:1 fzg:1 fzh:1 fzi:1 fzj:1 fzk:1 fzl:1 fzm:1 fzn:3 fzo:1 fzp:5 fzq:1 fzr:2 g09:3 g0v:2 g0x:1 g0y:2 g16:5 g17:3 g19:2 g1x:3`
