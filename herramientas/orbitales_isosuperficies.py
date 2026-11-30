#!/usr/bin/env python3
"""Isosuperficies de orbitales del átomo de hidrógeno (funciones de onda exactas, unidades de a0).
Para cada orbital se calcula psi en una malla 3D, se halla el nivel |psi|² que encierra el 90 % de la probabilidad
y se extraen con «marching cubes» (scikit-image) las superficies psi = +c (fase +) y psi = −c (fase −).
Los nodos radiales aparecen solos (p. ej. 2s: esfera interior + y cáscara −).
Uso: python3 herramientas/orbitales_isosuperficies.py <carpeta_salida>      (escribe un .obj por orbital y fase)
Requiere: numpy, scikit-image."""
import sys, os, math
import numpy as np
from skimage import measure

def R(n, l, r):
    e = lambda k: np.exp(-r / k)
    if (n, l) == (1, 0): return 2 * e(1)
    if (n, l) == (2, 0): return (1 / (2 * math.sqrt(2))) * (2 - r) * e(2)
    if (n, l) == (2, 1): return (1 / (2 * math.sqrt(6))) * r * e(2)
    if (n, l) == (3, 0): return (2 / (81 * math.sqrt(3))) * (27 - 18 * r + 2 * r * r) * e(3)
    if (n, l) == (3, 1): return (8 / (27 * math.sqrt(6))) * r * (1 - r / 6) * e(3)
    if (n, l) == (3, 2): return (4 / (81 * math.sqrt(30))) * r * r * e(3)
    if (n, l) == (4, 3): return (1 / (768 * math.sqrt(35))) * r ** 3 * e(4)
    raise ValueError

def ang(nombre, x, y, z, r):
    r = np.maximum(r, 1e-9)
    if nombre == 's': return np.full_like(x, 1 / math.sqrt(4 * math.pi))
    if nombre == 'pz': return math.sqrt(3 / (4 * math.pi)) * z / r
    if nombre == 'dz2': return math.sqrt(5 / (16 * math.pi)) * (3 * z * z / r**2 - 1)
    if nombre == 'dxy': return math.sqrt(15 / (4 * math.pi)) * x * y / r**2
    if nombre == 'dx2y2': return math.sqrt(15 / (16 * math.pi)) * (x * x - y * y) / r**2
    if nombre == 'fz3': return math.sqrt(7 / (16 * math.pi)) * (5 * z**3 / r**3 - 3 * z / r)
    raise ValueError

# nombre -> (n, l, parte angular, semilado de la caja en a0, resolución)
ORB = {
  '1s': (1, 0, 's', 6, 90), '2s': (2, 0, 's', 16, 110), '2pz': (2, 1, 'pz', 16, 110),
  '3s': (3, 0, 's', 34, 130), '3pz': (3, 1, 'pz', 34, 130), '3dz2': (3, 2, 'dz2', 30, 120), '3dxy': (3, 2, 'dxy', 30, 120),
  '3dx2y2': (3, 2, 'dx2y2', 30, 120), '4fz3': (4, 3, 'fz3', 52, 130),
}

def calcular(nombre, carpeta, prob=0.90):
    n, l, a, L, N = ORB[nombre]
    g = np.linspace(-L, L, N)
    x, y, z = np.meshgrid(g, g, g, indexing='ij')
    r = np.sqrt(x * x + y * y + z * z)
    psi = R(n, l, r) * ang(a, x, y, z, r)
    dens = psi ** 2
    dv = (g[1] - g[0]) ** 3
    flat = np.sort(dens.ravel())[::-1]
    cum = np.cumsum(flat) * dv
    cum /= cum[-1]
    nivel = flat[np.searchsorted(cum, prob)]
    c = math.sqrt(nivel)
    esp = g[1] - g[0]
    for signo, tag in ((1, 'pos'), (-1, 'neg')):
        campo = signo * psi
        if campo.max() <= c: continue
        v, f, nrm, _ = measure.marching_cubes(campo, level=c, spacing=(esp, esp, esp))
        v -= L
        ruta = os.path.join(carpeta, '%s_%s.obj' % (nombre, tag))
        with open(ruta, 'w') as fh:
            for p in v: fh.write('v %.4f %.4f %.4f\n' % tuple(p))
            for t in f + 1: fh.write('f %d %d %d\n' % tuple(t))
        print(nombre, tag, len(v), 'vértices · nivel', round(c, 5), '· ±', L, 'a0')

if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else '.'
    os.makedirs(out, exist_ok=True)
    for k in ORB: calcular(k, out)
