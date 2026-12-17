"""Numerical targets transcribed solely from the 40 pilot-7 public prompts."""

import hashlib
import json
import math
import sys
from collections import defaultdict
from itertools import combinations, permutations, product
from pathlib import Path

import numpy as np


def word(bits):
    return "".join(str(int(bit)) for bit in bits)


def digits(x, width):
    return [int(b) for b in f"{x:0{width}b}"]


def one(j, width):
    return [int(k == j) for k in range(width)]


def occupation(j, k, width):
    return [int(r in (j, k)) for r in range(width)]


def phase(turns):
    return np.exp(1j * np.pi * turns)


def normalized(rows):
    norm = math.sqrt(sum(abs(v) ** 2 for _, v in rows))
    return [(b, v / norm) for b, v in rows]


def state(a, row, width):
    """State-preparation problems A01 to A04."""
    out = []
    if (a, row) == (1, 1):
        labels = ["1010010010", "0011100100", "0000001111", "1001111001",
                  "1101000001", "0100110011", "0111011100", "1110101110"]
        p = np.polynomial.Polynomial([1, 1 + 2j]) ** 3
        q = np.polynomial.Polynomial([2, -1j]) ** 4
        out = normalized(list(zip(labels, phase(1 / 13) * (p * q).coef)))
    elif (a, row) == (1, 2):
        x = [2 + 1j, -1 + 2j, 3 - 1j, 2 - 3j]
        y = [1 - 2j, 3 + 1j, -2 + 2j, 1 + 3j]
        labels = [0xACD, 0x4A0, 0x797, 0xF63]
        out = normalized([(f"{labels[j] ^ labels[k]:012b}", x[j] * y[k] - x[k] * y[j])
                          for j, k in combinations(range(4), 2)])
    elif (a, row) == (1, 3):
        poly = sum(1 << j for j in (0, 3, 4, 5, 8, 10, 11))
        for k in range(8):
            label = (poly if k & 1 else 0) ^ (poly << 1 if k & 2 else 0) ^ (poly << 2 if k & 4 else 0)
            v = (2 - 3j) * phase(k / 4) + (-4 + 1j) * phase(k) + (1 + 5j) * phase(6 * k / 4)
            out.append((f"{label:014b}"[::-1], v * phase((k * k + 3 * k + 1) / 19) / math.sqrt(448)))
    elif (a, row) == (1, 4):
        eye = np.eye(4)
        shift = np.roll(eye, 1, axis=0)
        matrix = np.linalg.solve((3 + 1j) * eye - shift + (1 - 1j) * (shift @ shift),
                                 np.diag([2 - 1j, -1 + 3j, 3 + 2j, 1 - 2j]))
        for u, v in product(range(4), repeat=2):
            label = 0x9696
            for bit, mask in zip(digits(u, 2) + digits(v, 2), [0x5567, 0x4CBD, 0x8F33, 0xB497]):
                label ^= bit * mask
            out.append((f"{label:016b}", phase((2 * u + 1) * (v + 1) / 17) * matrix[v, u] / np.linalg.norm(matrix)))
    elif (a, row) == (2, 1):
        for k in range(8):
            x, y, z = digits(k, 3)
            label = word([x, y, z, x ^ y, y ^ z, x ^ z, x*y, y*z, x*z, x ^ y ^ z])
            out.append((label, phase(-1 / 19) * (2 * phase(2*k/4) + math.sqrt(5)*phase(1/7+5*k/4)) / math.sqrt(72)))
    elif (a, row) == (2, 2):
        for x in product(range(2), repeat=4):
            y = x[1:] + x[:1]
            w = sum(x)
            label = word(x + tuple(i ^ j for i, j in zip(x, y)) + tuple(i*j for i, j in zip(x, y)))
            v = 3**(5-w) * 2**w + 2*phase(-2/9)*(-2)**(4-w)*3**w
            out.append((label, phase(w/13)*1j**(w*(w-1)//2)*v / 13**2.5))
    elif (a, row) == (2, 3):
        f = []
        for k in range(8):
            x, y, z = digits(k, 3)
            f.append(2**x * 3**((1-y)/2) * 2**(z/2) * phase(k*(k+3)/17) / math.sqrt(60))
        for d, k in product(range(2), range(8)):
            x, y, z = digits(k, 3)
            g = phase((k == 0)/7-1/8)*f[(k-1) % 8]
            v = (6*f[k]-2*math.sqrt(3)*g) if d == 0 else phase(1/10)*(4*f[k]+3*math.sqrt(3)*g)
            label = word([d,x,y,z,d^x,d^y,d^z,x^y,y^z,x*z,d*y,x*y*z,d^(x*y),x^y^z])
            out.append((label, v / math.sqrt(91)))
    elif (a, row) == (2, 4):
        s, t, h, k = phase(np.array([1/7,-1/5,1/11,-1/6]))
        u = [6/math.sqrt(50), 2*s/math.sqrt(50), 2*h/math.sqrt(65), 3*h*t/math.sqrt(65)]
        v = [-1/10, 3*s/10, -9*k/math.sqrt(130), 6*k*t/math.sqrt(130)]
        for x, y in product(range(4), repeat=2):
            label = word(one(x,4)+one(y,4)+one((x+y)%4,4)+one((2*x+y)%4,4))
            out.append((label, (u[x]*v[y]-u[y]*v[x])/math.sqrt(2)))
    elif (a, row) == (3, 1):
        out = normalized([("1"*j+"0"*(width-j), 1/(2*j-9+1j*(2+(j*j+3*j)%7))) for j in range(width+1)])
    elif (a, row) == (3, 2):
        u = [(1+(3*j+1)%4)*phase(((3*j*j+2*j+1)%29)/29) for j in range(width)]
        v = [((7*j+3)%13-6)*u[j] for j in range(width)]
        out = normalized([(word(occupation(j,k,width)), u[j]*v[k]-u[k]*v[j])
                          for j,k in combinations(range(width),2)])
    elif (a, row) == (3, 3):
        z = (8+3j)/9
        norm = 4*math.sqrt(sum(abs(z)**(2*j) for j in range(16)))
        for k in range(16):
            x = z*phase(k/8)
            label = word((k & m).bit_count()%2 for m in [8,4,2,1,3,5,6,7,9,10,11,12,13,14])
            out.append((label, sum(x**j for j in range(4))*sum(phase(h*h/7)*x**(4*h) for h in range(4))/norm))
    elif (a, row) == (3, 4):
        def g(j, p):
            return j+2-2*p+1j*(1+j*p)
        for sigma in permutations(range(4)):
            v = phase(sum(s-r for r,s in combinations(range(4),2) if sigma[r]==s and sigma[s]==r)/13)
            for j in range(4):
                p = sigma[j]
                while p > j:
                    p = sigma[p]
                v *= g(j,p)/math.sqrt(sum(abs(g(j,k))**2 for k in range(j+1)))
            out.append((word(bit for j in sigma for bit in one(j,4)), v))
    elif (a, row) == (4, 1):
        for k in range(16):
            x,y,z,d = digits(k,4)
            label = word([x,x*y,x*z,z,y*z,x*y*z,x^z^d,y^d,y,d])
            out.append((label, 2*k-11+1j*((k*k+3*k+1)%17-8)))
        out = normalized(out)
    elif (a, row) == (4, 2):
        def pos(j):
            return j//2+6*(j%2)
        for j,k in combinations(range(12),2):
            v = ((j+1)*((k+1)**2+6)-(k+1)*((j+1)**2+6))/16
            v *= phase(1/17+(((-1)**j)*(2*j+1)+((-1)**k)*(2*k+1))/31)
            out.append((word(occupation(pos(j),pos(k),12)), v))
        out = normalized(out)
    elif (a, row) == (4, 3):
        for s,k in product(range(2),range(16)):
            x,y,z,d = digits(k,4)
            label = word([s,x^z,z,s*d,y^d,x*z,s^y,z^d,d,s*x,x,y*z,x^d,y])
            v = ((3+2j)*phase(2*k/8)+(1-4j)*phase(7*k/8) if s==0
                 else (-2+5j)*phase(9*k/8)+(4+3j)*phase(12*k/8))
            out.append((label, v/(4*math.sqrt(84))))
    else:
        assert (a, row) == (4, 4)
        matrices = [(a,b,c,d) for a,b,c,d in product(range(2),repeat=4) if (a*d)^(b*c)]
        weights = [1+2*a+3*b+4*c+5*d+2*a*d for a,b,c,d in matrices]
        norm = np.linalg.norm(weights)
        tables = [[2, 1+3j, -3+2j, 4-1j], [1-4j, 3+2j, 2+1j, -2-3j]]
        for (a,b,c,d), weight in zip(matrices,weights):
            table = tables[b^c]
            for r,s in product(range(2),repeat=2):
                f = [2*((a*x)^(b*y)^r)+((c*x)^(d*y)^s) for x,y in product(range(2),repeat=2)]
                inv = [f.index(j) for j in range(4)]
                label = "".join(f"{j:02b}" for j in f+inv)
                v = weight/norm*table[2*r+s]/np.linalg.norm(table)*phase((1+3*f[0]*inv[0]-2*f[3])/41)
                out.append((label, v))
    return [("0"*width, out)]


def hamiltonian_exp(h, angle):
    eigenvalues, vectors = np.linalg.eigh(h)
    return (vectors * phase(angle * eigenvalues)) @ vectors.conj().T


def cayley(h, scale, sign):
    base = scale * np.eye(len(h))
    return np.linalg.solve(base - sign * 1j * h, base + sign * 1j * h)


def projection(v):
    return np.outer(v, np.conj(v)) / np.vdot(v, v).real


def columns(inputs, outputs, matrix):
    return [(key, list(zip(outputs, matrix[:, j]))) for j, key in enumerate(inputs[:4])]


def conditional(a, row):
    """A05 and A06 use up to four stated input basis vectors."""
    bits = list(product(range(2), repeat=2))
    pairs = list(combinations(range(4), 2))
    probes = []
    if (a, row) == (5, 1):
        z = [1, (4+3j)/5, (5-12j)/13, (-8+15j)/17]
        for x,y in bits:
            out = []
            for u,v in bits:
                label = word([u,v,u^v,u*v,u*(1-v),(1-u)*v,1-u,1-v,1-(u^v),1-u*v])
                val = sum(z[2*s+t]*(-1)**(s*(x^u)+t*(y^v)) for s,t in bits)/4
                out.append((label, val*((3+4j)/5)**u*phase((2*x-3*y+5*x*y)/13-u*v/9)))
            probes.append((word([x,y]+[0]*8), out))
    elif (a, row) == (5, 2):
        m = np.array([[1,-2,-3,-4],[2,1,-4,3],[3,4,1,-2],[4,-3,2,1]])/math.sqrt(30)
        for x,y in bits:
            out = []
            for r,s in pairs:
                p,q,u,v = occupation(r,s,4)
                label = word([x,p,q,u,v,p^q,q^u,p*u,q*v,x^p,x^u,x^v])
                val = phase((2*x-1)*(1+2*y)/13)*((9+7j)/math.sqrt(130))**((x+1)*(r+s))
                out.append((label, val*(m[r,0]*m[s,1+y]-m[s,0]*m[r,1+y])))
            probes.append((word([x]+occupation(0,1+y,4)+[0]*7), out))
    elif (a, row) == (5, 3):
        labels = [word((m>>j)&1 for m in range(1,15)) for j in range(4)]
        probes = columns(labels, labels, np.eye(4)+((-7+24j)/25-1)*projection([2+1j,-3+2j,1-4j,4+3j]))
    elif (a, row) == (5, 4):
        for x,y in bits:
            p,r,z = [(3,5,(4+3j)/5),(7,4,(-5+12j)/13)][x]
            coin = np.array([[p,-r*z.conjugate()],[r*z,p]])/math.hypot(p,r)
            out = []
            for position,d in product(range(4),range(2)):
                k = (position-3*x)%4
                wraps = (3*x+k)//4
                h,l = digits(position,2)
                label = word([x,h,l,d]+one(position,4)+one(2*x+d,4)+[h^x,l^d,h^d,l^x])
                val = sum(coin[d,v]*coin[v,u]*coin[u,y] for u,v in bits if u+v+d==k)
                out.append((label, val*((8+5j)/math.sqrt(89))**(x*(2*y-1))*phase(3*wraps/11)))
            probes.append((word([x,x,x,y]+[0]*12), out))
    elif (a, row) == (6, 1):
        labels = [word([x,y,x,y,x^y,1-x,y,x^y,1-y,x]) for x,y in bits]
        v = [2,3*phase(1/5),math.sqrt(7)*phase(-1/8),math.sqrt(11)*phase(7/18)]
        probes = columns(labels, labels, phase(-1/13)*(np.eye(4)+((5+12j)/13-1)*projection(v)))
    elif (a, row) == (6, 2):
        labels = [word((q-j)%4 in (0,1) for q in range(12)) for j in range(4)]
        eye = np.eye(4)
        shift = np.roll(eye,1,axis=0)
        h = eye/6+(3+4j)/10*shift+(3-4j)/10*shift.T+2/7*(shift@shift)
        factors = phase(np.array([j*(j+1)/17 for j in range(4)]))
        m = factors[:,None]*hamiltonian_exp(h,-11/23)*factors.conjugate()[None,:]
        probes = columns(labels, labels, m)
    elif (a, row) == (6, 3):
        labels = []
        for p,q in pairs:
            n = occupation(p,q,4)
            labels.append(word(n+[n[j]^n[(j+1)%4] for j in range(4)]+n+[n[0]^n[2],n[1]^n[3]]))
        q = np.array([[1,-2,-3,-5],[2,1,-5,3],[3,5,1,-2],[5,-3,2,1]])
        s = phase(np.array([2,-3,5,7])/19)[:,None]*q*phase(np.array([-1,4,6,-5])/23)[None,:]/math.sqrt(39)
        m = np.array([[s[u,p]*s[v,q]-s[v,p]*s[u,q] for p,q in pairs] for u,v in pairs])
        probes = columns(labels, labels, m)
    else:
        assert (a,row)==(6,4)
        m = np.array([[2,1+2j,0,-1j,2],[1-2j,-3,-2+1j,0,1],[0,-2-1j,1,3+1j,-1j],
                      [1j,0,3-1j,-2,1-2j],[2,1,1j,1+2j,4]])
        inputs, outputs = [], []
        for j in range(5):
            u = one(j,5)
            v = [u[k]^u[(k+1)%5] for k in range(5)]
            inputs.append(word(u)+"0"*11)
            outputs.append(word(u+v+u+[u[1]^u[3]]))
        probes = columns(inputs, outputs, cayley(m,7,-1))
    return probes


def observable(column, axes):
    """Apply a product of Pauli operators to a sparse computational-basis vector."""
    for pos, axis in axes.items():
        result = defaultdict(complex)
        for bits, v in column.items():
            sign = (-1)**int(bits[pos])
            flipped = bits[:pos]+str(1-int(bits[pos]))+bits[pos+1:]
            if axis == "XZ":
                result[bits] += 4*sign*v/5
                result[flipped] += 3*v/5
            elif axis == "Z":
                result[bits] += sign*v
            else:
                result[flipped] += v*(1j*sign if axis=="Y" else 1)
        column = result
    return column


def eigenspace(column, axes, bit):
    scaled = defaultdict(complex, {key: v/2 for key,v in column.items()})
    for key,v in observable(column,axes).items():
        scaled[key] += (-1)**bit*v/2
    return scaled


def blocks(a, row, width):
    """A07 and A08 apply small public matrices in an input-dependent block."""
    patterns = ["01"*width, "1001"*width, "1"*width, "0"*width]
    probes = []
    for pattern in patterns:
        label = pattern[:width]
        out = defaultdict(complex)
        if a==7:
            if row in (1,3):
                if row==1:
                    axes = [{0:"XZ",1:"Z",2:"Z",3:"Z"}, {4:"Y", **dict.fromkeys(range(5,9),"Z")}]
                    tail = 1
                else:
                    axes = [{0:"Z",1:"Z",2:"XZ",3:"Z",4:"Z"}, {**dict.fromkeys(range(5,11),"Z"),8:"Y"}]
                    tail = 3
                    label = label[:-3]+["100","010","001","010"][len(probes)]
                states = []
                for x,y in product(range(2),repeat=2):
                    subspace = eigenspace(eigenspace({label[:-tail]:1},axes[0],x),axes[1],y)
                    if row==1:
                        u,v,d = [(5+2j,3-4j,0),(2-3j,6+1j,math.atan(3/5)),
                                 (4-1j,2+5j,-math.atan(2/7)),(3+4j,5-2j,math.atan(5/4))][2*x+y]
                        matrix = np.exp(1j*d)*np.array([[u,-v.conjugate()],[v,u.conjugate()]])/math.hypot(abs(u),abs(v))
                    else:
                        sign = (-1)**(x*y)
                        h,k = ((15+8j)/17)**sign, ((24-7j)/25)**sign
                        v,w = np.zeros(8,complex),np.zeros(8,complex)
                        v[[4,2,1]] = [39,20*h,48*k]
                        w[[4,2,1]] = [-52,15*h,36*k]
                        lam = (7+24j)/25
                        matrix = np.eye(8)+(lam-1)*projection(v)+(lam.conjugate()-1)*projection(w)
                    states.append((subspace,matrix))
            elif row==2:
                tail = 2
                axes = {**dict.fromkeys(range(10),"Z"),1:"X",6:"Y"}
                states = []
                for s,(xi,x,y,z,d) in enumerate([((4+3j)/5,2,3,-1,5),((12-5j)/13,-1,2,4,7)]):
                    t = np.roll(np.eye(4,dtype=complex),1,axis=0)
                    t[0,3] = xi**-4
                    h = x*np.eye(4) + y*(t+t.conj().T) + 1j*z*(t-t.conj().T)
                    states.append((eigenspace({label[:-tail]:1},axes,s),cayley(h,d,1)))
            else:
                tail = 2
                p = np.array([4/5,0,0,3*(3+4j)/25])
                z = 12*(5-12j)/169
                r = np.array([5/13,5/13,z,-z])/math.sqrt(2)
                inner = np.vdot(p,r)
                c = abs(inner)
                t = (inner.conjugate()/c*r-c*p)/math.sqrt(1-c*c)
                angle = 2*math.acos(c)
                rotation = (np.eye(4)+(math.cos(angle)-1)*(projection(p)+projection(t))
                            +math.sin(angle)*(np.outer(t,p.conj())-np.outer(p,t.conj())))
                states = []
                for x,y in product(range(2),repeat=2):
                    subspace = eigenspace(eigenspace({label[:-tail]:1},{0:"X"},x),{9:"Y"},y)
                    x *= math.prod(int(label[j]) for j in range(2,14,2))
                    y *= math.prod(int(label[j]) for j in (1,3,5,7,11,13))
                    matrix = [np.eye(4),np.eye(4)-2*projection(r),np.eye(4)-2*projection(p),rotation][2*x+y]
                    states.append((subspace,matrix))
            for prefix,matrix in states:
                for key,v in prefix.items():
                    for j,value in enumerate(matrix[:,int(label[-tail:],2)]):
                        out[key+f"{j:0{tail}b}"] += v*value
        else:
            x = list(map(int,label))
            tail = 2
            if row==1:
                s = x[0]^(x[1]*x[2])^x[3]
                t = x[4]^x[5]^x[6]
                l,m,p,q,k = [(3,4,2,5,0),(5,-2,4,1,5),(1,6,3,-4,-7),(4,-3,2,-7,9)][2*s+t]
                matrix = phase(k/31)*np.array([[l+1j*m,-p+1j*q],[p+1j*q,l-1j*m]])/math.sqrt(l*l+m*m+p*p+q*q)
                complement = word(x[:-3]+[1-bit for bit in x[-3:]])
                labels = [label,complement] if x[-1]==0 else [complement,label]
                out.update(zip(labels,matrix[:,x[-1]]))
                probes.append((label,list(out.items())))
                continue
            if row==2:
                A = 3+sum((-1)**j*(j+1)*x[j] for j in range(10))
                B = -4+sum((2*j+1)*x[j] for j in range(10))
                h = np.zeros((4,4),complex)
                entries = [(0,0,100,117,396,0),(0,1,0,-156,-528,3),(0,2,-150,0,-594,-2),
                           (0,3,0,0,792,-4),(1,1,100,208,704,0),(1,2,0,0,792,-5),
                           (1,3,-150,0,-1056,-7),(2,2,225,117,891,0),(2,3,0,-156,-1188,-2),
                           (3,3,225,208,1584,0)]
                for m,n,s,t,c,k in entries:
                    h[m,n] = (s*A+t*B+c)*phase(k/17)
                    h[n,m] = h[m,n].conjugate()
                matrix = hamiltonian_exp(h,1/12025)
            elif row==3:
                c,d = x[0]^(x[1]*x[2]), x[3]^x[4]^x[5]
                e,f = x[6]^(x[7]*x[8]), x[9]^x[10]^x[11]
                beta,delta = math.atan(2/3)+c*math.atan(1/4), math.atan(3/5)-d*math.pi/7
                h,w = math.cos(beta), np.exp(1j*delta)*math.sin(beta)
                m = np.kron([[h,-w.conjugate()],[w,h]],[[h,-w.conjugate()],[w,h]])
                matrix = np.diag([1,1,1,phase((4+7*f)/19)]) @ m
                matrix += (phase((3-5*e)/13)-1)*projection([0,1,-1,0])
            else:
                def g(j):
                    return x[j]^(x[j+1]*x[j+2])^(x[j+3]*x[j+4])^(x[j+5]*x[j+6])
                c,d = g(0), g(7)
                X = np.array([[0,1],[1,0]])
                Y = np.array([[0,-1j],[1j,0]])
                Z = np.diag([1,-1])
                h = np.kron(3*X+4*Y,np.eye(2))/13 + 12*np.kron(Z,5*X+12*Z)/169
                F = (-1+2*c-d+3*c*d)*np.eye(4)+(1+c+2*d)*h
                matrix = np.diag([phase(c*u/7-d*v/9) for u,v in product(range(2),repeat=2)]) @ cayley(F,1,-1)
            for j,v in enumerate(matrix[:,int(label[-tail:],2)]):
                out[label[:-tail]+f"{j:0{tail}b}"] = v
        probes.append((label,list(out.items())))
    return probes


def fourier(a,row,width):
    """A09 and A10 evaluate the public matrix kernel at two fixed basis inputs."""
    labels = np.arange(2**width)
    y = (labels[None,:] >> np.arange(width-1,-1,-1)[:,None]) & 1
    probes = []
    for pattern in ("01","1001"):
        key = (pattern*width)[:width]
        x = np.array(list(map(int,key)))

        def register(bits, wires):
            return np.tensordot(2**np.arange(len(wires)-1,-1,-1),bits[list(wires)],axes=1)

        def same(wires):
            return np.all(y[list(wires)]==x[list(wires),None],axis=0)

        if (a,row)==(9,1):
            u = x.copy()
            u[3] ^= x[0]*x[9]
            u[7] ^= x[2]
            values = phase(2*(register(u,range(width))+(math.sqrt(5)-1)/2)*(labels-87)/1024)/32
        elif (a,row)==(9,2):
            p,q = register(x,range(0,12,2)), register(x,range(1,12,2))
            c,d = register(y,range(0,12,2)), register(y,range(1,12,2))
            angles = 2*((p+5)*c-(q-12*p-3)*d)/64
            values = phase(angles)*np.exp(1j*(math.asin(3/7)*((p+q)%2)+math.atan(math.sqrt(2)/3)*((c-d)%2)))/64
        elif (a,row)==(9,3):
            p,q = 2*x[::2]+x[1::2], 2*y[::2]+y[1::2]
            u = (p+2*np.roll(p%2,1))%4
            v = (q+2*np.roll(q%2,1,axis=0)*np.roll(q%2,-2,axis=0))%4
            alternation = (-1)**np.arange(7)
            angle = math.acos(5/8)*np.sum(alternation*(p==3))+math.asin(2/9)*np.sum(q==2,axis=0)
            values = phase((u*alternation)@v/2)*np.exp(1j*angle)/128
        elif (a,row)==(9,4):
            p = register(x,range(7))
            b = x[7:].copy()
            b[2] ^= p%2
            k = register(y,range(7))
            s = y[7:]
            mask = np.array([1,0,0,0,1,0,0,0,1])[:,None]
            chi = (-1)**(b@s%2)*phase(2*(p+11)*k/128)
            reflected = (-1)**(b@(s^mask)%2)*phase(2*(p+11)*(127-k)/128)
            g = math.atan(2/5)
            v = math.asin(4/9)*x[7]*x[15]+math.acos(7/11)*s[3]*(k%2)
            values = np.exp(1j*v)*(math.cos(g)*chi+1j*math.sin(g)*reflected)/256
        elif (a,row)==(10,1):
            wires = (2,7,4,5)
            p,q = register(x,(6,0,8)),register(x,(3,9,1))
            k,l = register(y,(6,0,8)),register(y,(3,9,1))
            c,d,e,f = x[list(wires)]
            v = math.atan(2/7)/8*(k-2*l)**2+math.asin(3/7)*k*(c^d)-math.acos(5/8)*l*(e^f)
            values = same(wires)*phase(2*(p*k-q*l)/8+c*f/9)*np.exp(1j*v)/8
        elif (a,row)==(10,2):
            p,k = register(x,(4,10,1)),register(y,(4,10,1))
            wires = (7,0,9,3,11,5,2)
            v,w = register(x,wires),register(y,wires)
            masks = (0b1011000,0b0110101,0b1001110)
            u,b = x[[6,8]]
            # Expand the product of three Walsh-character exponentials.
            values = np.zeros(len(labels),complex)
            angles = [(1+u)*math.atan(2/5),(1-2*b)*math.acos(3/5),(1+k%2)*math.asin(1/3)]
            for flags in product(range(2),repeat=3):
                mask = 0
                amp = np.ones(len(labels),complex)
                for flag,m,theta in zip(flags,masks,angles):
                    mask ^= flag*m
                    amp *= 1j*np.sin(theta) if flag else np.cos(theta)
                values += (w==(v^mask))*amp
            values *= same((6,8))*phase(2*p*k/8)/math.sqrt(8)
        elif (a,row)==(10,3):
            wires = (2,3,6,8,10)
            P,R,S = (9,1,12),(4,7),(0,11,5,13)
            p,r,s = [register(x,g) for g in (P,R,S)]
            h,w = register(y,P),register(y,R+S)
            a0,b,c,d,e = x[list(wires)]
            values = np.zeros(len(labels),complex)
            for t in range(4):
                j,k = digits(t,2)
                v = (j*(a0*math.atan(5/9)-b*math.pi/7)+k*(c*math.acos(4/7)+d*math.asin(2/5))
                     +j*k*math.atan(3/4)-e*(j^k)*math.acos(7/11))
                values += phase(2*((4*p+r)*(4*h+t)/32-(16*t+s)*w/64))*np.exp(1j*v)
            values *= same(wires)/math.sqrt(32*64)
        else:
            assert (a,row)==(10,4)
            first,second = (13,1,8,4),(0,11,5,15)
            A,B = (2,7,9,14),(3,6,10,12)
            p,b = register(x,first),register(x,second)
            z,k = register(y,first),register(y,second)
            u,v = sum(x[list(A)])%2,sum(x[list(B)])%2
            d = math.atan(2/9)+(k%2)*math.asin(3/8)-(k//8)*math.acos(7/9)+u*math.pi/11-v*math.atan(4/7)
            t = 2*math.pi*(p-z)/16+d
            kernel = sum(np.exp(1j*j*t) for j in range(16))/16
            values = same(A+B)*phase(2*b*k/16)*kernel/4
        probes.append((key,[(f"{j:0{width}b}",values[j]) for j in np.flatnonzero(np.abs(values)>1e-15)]))
    return probes


def main(plan_dir, destination):
    plan = json.loads((plan_dir/"plan.json").read_text())
    assert len(plan["tasks"]) == 40
    for task in plan["tasks"]:
        name = task["taskId"]
        namespace, family, group, row = name.split("/")
        assert namespace == "harder-pilot7"
        a, row = int(group[1:]), int(row)
        width = task["qubits"]
        prompt = plan_dir/task["armUserFiles"]["no-tools"]
        digest = hashlib.sha256(prompt.read_bytes()).hexdigest()
        assert digest == task["userSha256ByArm"]["no-tools"]
        if family in ("mixed-state","sparse-state"):
            probes = state(a,row,width)
        elif family == "conditional-action":
            probes = conditional(a,row)
        elif family == "block-unitary":
            probes = blocks(a,row,width)
        else:
            assert family == "fourier-action"
            probes = fourier(a,row,width)
        assert len(set(key for key,_ in probes)) == len(probes)
        for key, out in probes:
            assert len(key)==width and all(len(label)==width for label,_ in out)
            assert abs(sum(abs(v)**2 for _,v in out)-1) < 1e-12, name
        payload = {
            "promptSha256": digest,
            "phase": "global" if a in (7,9,10) else "exact",
            "probes": [{"input": key,"target": [[label,float(v.real),float(v.imag)] for label,v in out if abs(v)>1e-15]}
                       for key,out in probes],
        }
        file = destination/(name+".json")
        file.parent.mkdir(parents=True,exist_ok=True)
        with file.open("x") as handle:
            json.dump(payload,handle,separators=(",",":"),allow_nan=False)


if __name__ == "__main__":
    main(*map(Path,sys.argv[1:]))
