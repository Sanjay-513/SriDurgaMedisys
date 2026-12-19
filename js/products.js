/* Product data. Edit here when the catalogue changes. */
const C=[
{id:'litho',n:'Lithotripsy Equipment',d:'Pneumatic intracorporeal lithotripters for kidney, ureter and bladder stones.',i:[
['Litho Digital Plus (DMS-LT-22)','Direct-contact pneumatic lithotripsy under endoscopic vision, with digital pressure indication.','',
    ['ABS plastic control unit, compact and light','Digitally controlled pulse mechanism for single and continuous modes','Continuous mode runs from 1 to 12 pulses per second','Control unit, handpiece and probe balanced for safety to the endoscope and against stone migration','Digital pressure display for finer measurement than the Litho Digital'],
    [['Line voltage','85–265 VAC, 50–60 Hz, 100 mA'],['Power / temperature','20 W, 0–60 °C'],['Input gas','Oxygen or compressed dry air'],['Inlet pressure','0.7 – 5.0 kg/cm²'],['Outlet pressure','0–5 kg/cm², digital display'],['Modes','Single pulse, continuous pulse'],['Dimensions (w×h×d)','220 × 126 × 196 mm'],['Weight','1120 g'],['Ureteroscopy probes','0.8, 1, 1.2, 1.5 mm / 610 mm'],['PCNL miniperc probes','0.8, 1, 1.2, 1.5 mm / 450 mm'],['PCNL probes','2, 2.5 mm / 450 mm'],['Lithobridge probes','1, 1.2, 1.5 mm / 460 mm']],
    [['Litho Module','Foot switch to control the unit hands-free during the procedure.'],
    ['Foot Switch','Foot switch to control the unit hands-free during the procedure.'],
    ['Oxygen Regulator','Regulates the gas supply to the unit from an oxygen cylinder.'],
    ['Handpiece','Handpiece that holds the probe and connects to the control unit.'],
    ['Probe','Litho probes for ureteroscopy (0.8, 1, 1.2, 1.5 mm / 610 mm), PCNL miniperc (0.8, 1, 1.2, 1.5 mm / 450 mm), PCNL (2, 2.5 mm / 450 mm) and Lithobridge (1, 1.2, 1.5 mm / 460 mm).'],
    ['Air Compressor','Air compressor that supplies compressed dry air to the unit.'],
    ['Suction Set','Suction set for the lithotripsy setup.']]],
['Litho Digital (DMS-LT-21)','Reliable, economical pneumatic lithotripter for stone fragmentation in kidney, ureter and bladder.','',['Rust-proof, well-balanced ABS body','Single pulse and multiple pulse modes, 1 to 12 pulses per second','Pressure set by knob and monitored on a pressure dial','Design removes thermal obstacles to keep performance steady'],[['Line voltage','85–265 VAC, 50–60 Hz, 100 mA'],['Power / temperature','20 W, 0–60 °C'],['Input gas','Oxygen or compressed dry air'],['Inlet pressure (min)','0.8 kg/cm²'],['Modes','Single pulse, multiple pulse'],['Dimensions (w×h×d)','220 × 126 × 196 mm'],['Weight','1120 g'],['Probes','Ureteroscopy 0.8–1.5 mm / 610 mm; PCNL 0.8–2.5 mm / 450 mm; Lithobridge 1–1.5 mm / 460 mm']],[['Foot Switch','Foot switch to control the unit hands-free during the procedure.'],['Oxygen Regulator','Regulates the gas supply to the unit from an oxygen cylinder.'],['Handpiece','Handpiece that holds the probe and connects to the control unit.'],['Probe','Litho probes for ureteroscopy (0.8, 1, 1.2, 1.5 mm / 610 mm), PCNL miniperc (0.8, 1, 1.2, 1.5 mm / 450 mm), PCNL (2, 2.5 mm / 450 mm) and Lithobridge (1, 1.2, 1.5 mm / 460 mm).'],['Air Compressor','Air compressor that supplies compressed dry air to the unit.'],['Suction Set','Suction set for the lithotripsy setup.']]]]},

{id:'uro',n:'Uroflowmetry',d:'Auto-calibrated uroflowmetry system with printout and voiding chair.',i:[
['Uroflowmetry System (DMS-UR-24)','Compact LCD uroflow module with sensor beaker and dot matrix printout.','',['32-bit microcontroller with SMD technology and 24-bit ADC measurement','Corrosion-free sensor; repeat tests without emptying the beaker','Printouts at 5 ml/div and 10 ml/div','Beaker full alert on LCD and LED','Last graph saved through power failure','Auto-calibrated; funnel and beaker are reusable and easy to clean'],[['Line voltage','85–265 VAC, 50–60 Hz, 50 mA'],['Power / temperature','Below 10 W, 0–55 °C'],['Micturition time','60 s normal, 300 s extended'],['Capacity','1000 ml / 2000 ml'],['Sensor','Strain gauge'],['Dimensions (w×h×d)','151 × 116 × 196 mm'],['Accuracy','±5% voided volume in reading, ±2% full range'],['Printer','Epson LX-310 dot matrix']]],
['Uroflow module','Air compressor that supplies compressed dry air to the unit.',0,0],
['Sensor with beaker','Air compressor that supplies compressed dry air to the unit.',0,0],
['Chain with funnel','Air compressor that supplies compressed dry air to the unit.',0,0],
['Printer','Air compressor that supplies compressed dry air to the unit.',0,0],
]},

{id:'led',n:'LED Light Source',d:'Touch-control LED light source with fibre optic cable.',i:[
['LED Light Source','High-power LED engine with 20-step dimming and light cable detection.','',['Digital PWM control, capacitive touch, 20-step dimming','Remembers last setting; temperature warning with auto cut-off','Standby when no light cable is detected','Complies with IEC 60601-1:2005, IP54'],[['Light engine','High-power luminous LED, 50,000 hours'],['Colour temperature','6500 K'],['Brightness','3800 lm at source, equal to 180 W xenon and above'],['Electrical','100–240 VAC, 50/60 Hz, 150 VA'],['Size / weight','310 × 120 × 330 mm, 5.5 kg'],['Operating condition','5–40 °C, 30–95% RH']]],
['Fibre Optic Cable','Fibre optic light cable, Storz type by default.','2–6 mm diameter',['Custom fittings for Olympus, Wolf and Stryker'],0]]},

{id:'ur',n:'Urology Instruments & Accessories',d:'Cystoscopy, urethrotomy, TURP, nephroscopy, forceps, dilators and electrodes.',i:[
['Cystoscope Sheath','Sheath set for cystoscopy.','25, 23.5, 22, 21, 20, 19, 17, 15.5 Fr',0,0],
['Double Channel Cystoscope Bridge','Sheath set for cystoscopy.',0,0,0],
['Single Channel Cystoscope Bridge','Sheath set for cystoscopy.',0,0,0],
['Litho Bridge For Fragmentation','Sheath set for cystoscopy.',0,0,0],

['R Wolf Type Cystoscope Sheath','Sheath with obturator, R Wolf compatible.','16, 17.5, 19.5, 21, 23, 25 Fr',0,0],
['R Wolf Type Double Channel Cystoscope Bridge','Sheath set for cystoscopy.',0,0,0],
['R Wolf Type Single Channel Cystoscope Bridge','Sheath set for cystoscopy.',0,0,0],
['R Wolf Type Litho Bridge For Fragmentation','Sheath set for cystoscopy.',0,0,0],

['Optical Urethrotome Sheath (Storz Type), Half Moon','text venum da ','21 Fr',0,0],
['Optical Urethrotome Sheath (R Wolf Type), Half Moon','text venum da ','21 Fr',0,0],
['Urethrotome Bridge','Sheath set for cystoscopy.',0,0,0],
['Otis Urethrotomy','Supplied with 2 knife blades and 3 different tips.','',0,0],

['TURP Visual Obturator','For TURP procedures.','',0,0],
['TURP Loops and Electrodes','Single and double stem: cutting loop, Collins knife, cold knife, ball electrode (3, 5 mm), plain ball electrode, roller groove.','3 mm, 5 mm',0,0],
['TURP Irrigation Tubing Set','Y connector, luer lock and spike.','',0,0],
['Tommy Syringe','Tommy syringe.','50 ml, 100 ml',0,0],
['Ellik Evacuator','content Venum da namba','',0,0],

['Resectoscope Working Element','Active (electrode outside sheath) and passive (electrode inside sheath), spring action, for 4 mm / 30° telescope.','',0,0],
['Resectoscope Sheath, Continuous Irrigation','Continuous-flow system, 2 stopcocks, ceramic tip inner sheath rotatable 30°.','26 / 24 Fr',['Fast, controlled cutting with reusable electrodes','New click mechanism'],0],

['Nephroscope Rotative Sheath, R Wolf Type','With hollow obturator.','15, 18, 20.8, 24 Fr',0,0],
['Stone Crushing Forceps','Compatible with 25 Fr cystoscopy sheath.','',0,0],
['Mauermayer Stone Punch','With handle and obturator, 23 Fr punch sheath.','23 Fr',0,0],
['Optical Biopsy Forceps','For endoscopic biopsy.','',0,0],

['Male Urethral Dilator Set ','content Venum da namba','',0,0],
['Female Urthral Dilator Set ','content Venum da namba','',0,0],
['Heygroove Dilator Set','content Venum da namba','',0,0],
['Alkyne Metal Dilator Set ','content Venum da namba','',0,0],
['Alkyne Needle','content Venum da namba','',0,0],
['Suprapubic Trocar','content Venum da namba','',0,0],

['Bug Bee Electrode Cystoscope','content Venum da namba','',0,0],
['Bug Bee Electrode','content Venum da namba','',0,0],
['Bug Bee Hook Electrode','content Venum da namba','',0,0],
['Ring Retractor','content Venum da namba','',0,0],
['Male Meatal Dilator Metal','content Venum da namba','',0,0],
['Male Meatal Dilator With Hole ','content Venum da namba','',0,0],
['Single Stem Monopolar Cable','content Venum da namba','',0,0],
['Single Stem Bipolar Cable','content Venum da namba','',0,0],
['Double Stem Monopolar Cable','content Venum da namba','',0,0],
['Double Stem Bipolar Cable','content Venum da namba','',0,0],

['URS Alligator Forceps','Ureteroscopy forceps, 360 mm.','3, 4, 5 Fr',0,0],
['URS Bipronge Forceps','Ureteroscopy forceps, 610 mm.','2.5 , 3 , 4 , 5 Fr',0,0],
['URS Tripronge Forceps','Ureteroscopy forceps, 610 mm.','2.5 , 3 , 4 , 5 Fr',0,0],

['PCNL Alligator Forceps','PCNL Forceps 360 mm.','6, 7, 8, 9, 12 Fr',0,0],
['PCNL Peanut Forceps','PCNL Forceps 360 mm.','6, 7, 8, 9, 12 Fr',0,0],
['PCNL Biprong Forceps','PCNL Forceps 360 mm.','6, 7, 8, 9, 12 Fr',0,0],
['PCNL Triprong Forceps','PCNL Forceps 360 mm.','6, 7, 8, 9, 12 Fr',0,0],

['PCNL Miniperc Alligator Forceps','PCNL Miniperc Forceps 360 mm.','3, 4, 5 Fr',0,0],
['PCNL Miniperc Biprong Forceps','PCNL Miniperc Forceps 360 mm.','3, 4, 5 Fr',0,0],
['PCNL Miniperc Triprong Forceps','PCNL Miniperc Forceps 360 mm.','3, 4, 5 Fr',0,0],


['Stent Removing','Flexible, 450 mm.','5, 7 Fr',0,0],
['Cup Biopsy Forceps','Flexible, 450 mm.','5, 7 Fr',0,0],
['Hysteroscopy Grasper','450 mm.','4, 5 Fr',0,0],
['Hysteroscopy Scissor','450 mm.','4, 5 Fr',0,0],

]},
{id:'lap',n:'Laparoscopy Products',d:'Trocars, graspers, scissors, needle holders, applicators and accessories.',i:[
['Trocars','Sharp trocars with cannula and valve; 10 mm safety trocar also available.','3, 5, 7, 10, 12, 15 mm',0,0],
['Reducers','10 mm to 5 mm, flap-on and sleeve types.','',0,0],
['Clip Applicator 3 in 1','Clip applicator for laparoscopic surgery.','',0,0],
['Needle Holders','Straight handle: straight, right curved, left curved, parrot, tooth and self-aligning jaws.','',0,0],
['Autoclavable Scissors','Curved, hook and straight scissors.','',0,0],
['Autoclavable Graspers','Maryland, Babcock, tooth, long bowel, small bowel, mixer and Allis.','',0,0],
['Graspers and Forceps','Fenestrated, alligator, Crocie Olmi, Endoclinch, tinaculum, Maxigrip, standard, 10 mm spoon and 10 mm claw.','',0,0],
['Suction Irrigation Sets','Thumb control and trumpet types.','',0,0],
['Bipolar Maryland Grasper','Bipolar dissecting grasper.','',0,0],
['Veress Needle','Pneumoperitoneum needle.','120 mm',0,0],
['Knot Pushers and Knot Tier','Knot pusher with cutter, knot tier with reducer, 5 mm rod type.','',0,0],
['Needles and Applicators','Port closure needle, ring applicator (double puncture), PCOD needle, aspiration needle.','',0,0],
['Monopolar Hook, Spatula and Mayoma Screw','Autoclavable hook and spatula; Mayoma screw.','',0,0],
['Sukhdiya Type Uterine Manipulator','Uterine manipulator.','',0,0],
['Bipolar and Monopolar Cables','Laparoscopy electrosurgical cables.','',0,0]]}];
const P=[];C.forEach(c=>c.i.forEach(x=>P.push({id:P.length,c:c.id,cn:c.n,n:x[0],d:x[1],s:x[2],f:x[3],t:x[4],k:x[5]})));
const cn=id=>C.find(c=>c.id==id);
