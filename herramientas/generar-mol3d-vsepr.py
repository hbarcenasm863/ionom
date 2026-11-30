#!/usr/bin/env python3
"""Genera assets/mol3d-vsepr.js: moléculas de la teoría RPECV (VSEPR) con pares libres.
Uso: python3 herramientas/generar-mol3d-vsepr.py > assets/mol3d-vsepr.js"""
import json, math
def u(v):
    n=math.sqrt(sum(c*c for c in v));return [c/n for c in v]
def esc(v,k):return [c*k for c in v]
def rotz(v,deg):
    a=math.radians(deg);return [v[0]*math.cos(a)-v[1]*math.sin(a),v[0]*math.sin(a)+v[1]*math.cos(a),v[2]]
T=[u(v) for v in ([1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1])]
TP=[[math.cos(math.radians(a)),math.sin(math.radians(a)),0] for a in (90,210,330)]
BP_AX=[[0,0,1],[0,0,-1]]
OCT=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]
def mol(k,n,f,dom,c,ligs,lp,dirs,fam,dc=None):
    """c: átomo central; ligs: [(símbolo, distancia, orden)] en el orden de dirs; lp: nº de pares libres que ocupan dirs restantes."""
    A=[[c,0,0,0]];B=[]
    for i,(s,d,o) in enumerate(ligs):
        v=esc(dirs[i],d);A.append([s]+[round(x,2) for x in v]);B.append([0,len(A)-1,o])
    for j in range(lp):
        v=esc(dirs[len(ligs)+j],0.85);A.append(['LP']+[round(x,2) for x in v]);B.append([0,len(A)-1,1])
    return {"k":k,"n":n,"f":f,"dom":dom,"fam":fam,"A":A,"B":B}
def ang(a,d=1):  # dos direcciones en el plano xz separadas el ángulo a
    h=math.radians(a/2);return [[math.sin(h),0,math.cos(h)],[-math.sin(h),0,math.cos(h)]]
R=[]
R.append(mol("becl2","Cloruro de berilio","BeCl2",2,"Be",[("Cl",1.75,1),("Cl",1.75,1)],0,[[0,0,1],[0,0,-1]],"Lineal · 2 dominios"))
R.append(mol("co2","Dióxido de carbono","CO2",2,"C",[("O",1.16,2),("O",1.16,2)],0,[[0,0,1],[0,0,-1]],"Lineal · 2 dominios"))
R.append(mol("bf3","Trifluoruro de boro","BF3",3,"B",[("F",1.31,1)]*3,0,TP,"Trigonal plana · 3 dominios"))
d=ang(119)
R.append(mol("so2","Dióxido de azufre","SO2",3,"S",[("O",1.43,2),("O",1.43,2)],1,[d[0],d[1],[0,0,-1]],"Angular · 3 dominios"))
R.append(mol("ch4","Metano","CH4",4,"C",[("H",1.09,1)]*4,0,T,"Tetraédrica · 4 dominios"))
# NH3: piramidal 107°
def piramide(a):
    # tres vectores con el mismo ángulo a entre sí, simétricos alrededor de -z... elevación e: cos a = (3cos²e... ) resolver
    lo,hi=0,math.pi/2
    for _ in range(60):
        e=(lo+hi)/2
        v=[math.cos(e),0,-math.sin(e)];w=[math.cos(e)*math.cos(math.radians(120)),math.cos(e)*math.sin(math.radians(120)),-math.sin(e)]
        c=sum(x*y for x,y in zip(v,w))
        if math.degrees(math.acos(c))>a: lo=e
        else: hi=e
    e=(lo+hi)/2
    return [[math.cos(e)*math.cos(math.radians(t)),math.cos(e)*math.sin(math.radians(t)),-math.sin(e)] for t in (0,120,240)]
R.append(mol("nh3","Amoníaco","NH3",4,"N",[("H",1.01,1)]*3,1,piramide(107)+[[0,0,1]],"Piramidal trigonal · 4 dominios (1 par libre)"))
d=ang(104.5)
R.append(mol("h2o","Agua","H2O",4,"O",[("H",0.96,1),("H",0.96,1)],2,[[d[0][0],0,-d[0][2]],[d[1][0],0,-d[1][2]],[0,0.82,0.57],[0,-0.82,0.57]],"Angular · 4 dominios (2 pares libres)"))
R.append(mol("pcl5","Pentacloruro de fósforo","PCl5",5,"P",[("Cl",2.19,1),("Cl",2.19,1)]+[("Cl",2.04,1)]*3,0,BP_AX+[[math.cos(math.radians(a)),math.sin(math.radians(a)),0] for a in (0,120,240)],"Bipirámide trigonal · 5 dominios"))
EQ=[[math.cos(math.radians(a)),math.sin(math.radians(a)),0] for a in (0,120,240)]
R.append(mol("sf4","Tetrafluoruro de azufre","SF4",5,"S",[("F",1.65,1),("F",1.65,1),("F",1.55,1),("F",1.55,1)],1,BP_AX+[EQ[1],EQ[2],EQ[0]],"Balancín · 5 dominios (1 par libre)"))
R.append(mol("clf3","Trifluoruro de cloro","ClF3",5,"Cl",[("F",1.70,1),("F",1.70,1),("F",1.60,1)],2,BP_AX+[EQ[0],EQ[1],EQ[2]],"Forma de T · 5 dominios (2 pares libres)"))
R.append(mol("xef2","Difluoruro de xenón","XeF2",5,"Xe",[("F",2.00,1),("F",2.00,1)],3,BP_AX+EQ,"Lineal · 5 dominios (3 pares libres)"))
R.append(mol("sf6","Hexafluoruro de azufre","SF6",6,"S",[("F",1.56,1)]*6,0,OCT,"Octaédrica · 6 dominios"))
R.append(mol("brf5","Pentafluoruro de bromo","BrF5",6,"Br",[("F",1.77,1)]*5,1,[OCT[0],OCT[1],OCT[2],OCT[3],OCT[4],OCT[5]],"Pirámide cuadrada · 6 dominios (1 par libre)"))
R.append(mol("xef4","Tetrafluoruro de xenón","XeF4",6,"Xe",[("F",1.95,1)]*4,2,OCT,"Plana cuadrada · 6 dominios (2 pares libres)"))
print("/* GENERADO por herramientas/generar-mol3d-vsepr.py: no editar a mano.\n   Geometrías de la teoría RPECV (VSEPR) con sus pares libres (LP). Distancias de enlace aproximadas en Å. */")
print("window.MOL3D_VSEPR="+json.dumps(R,ensure_ascii=False,separators=(',',':'))+";")
