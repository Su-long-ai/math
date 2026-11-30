"""Finite matrix and walk checks for degree-normalized CRT magnetic traces."""

import math
from random import Random

import numpy as np


def matrices(nv, edges):
    """Each input edge is (u,v,amplitude,phase), allowing parallel edges."""
    oriented = [(u,v,w,z) for u,v,w,z in edges] + [(v,u,w,z.conjugate()) for u,v,w,z in edges]
    m = len(edges)
    reverse = [(j+m) % (2*m) for j in range(2*m)]
    b = np.asarray([w for _,_,w,_ in oriented])
    rot = np.zeros((2*m,2*m), dtype=complex)
    s = np.zeros((2*m,nv))
    direct = np.zeros_like(rot)
    for i,(_,v,w,_) in enumerate(oriented):
        s[i,v] = math.sqrt(w)
        rot[i,reverse[i]] = oriented[reverse[i]][3]
        for j,(u,_,w_j,z_j) in enumerate(oriented):
            if u == v and j != reverse[i]:
                direct[i,j] = w_j*z_j
    h = s.T @ rot @ s
    b_nb = (s @ s.T - np.diag(b)) @ rot
    assert np.allclose(rot,rot.conj().T)
    assert np.allclose(rot @ rot,np.eye(2*m))
    assert np.allclose(h,h.conj().T)
    assert np.allclose(b_nb,direct*np.sqrt(b[:,None]/b[None,:]))
    return h, b_nb, direct, s, rot, b


def bound_checks(nv, edges, walk_powers):
    h, b_nb, direct, s, rot, b = matrices(nv,edges)
    ev = np.linalg.eigvals(b_nb)
    row_l1 = np.max(np.diag(s.T@s))
    amplitude = max(b)
    tau = math.sqrt(row_l1*amplitude)
    nonreal = [z for z in ev if abs(z.imag) > 1e-8]
    assert all(abs(z) <= tau+1e-8 for z in nonreal)
    assert len(nonreal) <= 2*nv
    for power in walk_powers:
        assert abs(np.trace(np.linalg.matrix_power(b_nb,power))
                   - np.trace(np.linalg.matrix_power(direct,power))) < 1e-9
        assert np.trace(np.linalg.matrix_power(b_nb,power)).real >= -len(ev)*tau**power-1e-9
    # The determinant test is a small matrix check of the exact pencil, not a
    # numerical test for an analytic exponent.
    xi = 2.1 * row_l1
    diag = (1-b*b/(xi*xi))**-1
    h_xi = s.T @ rot @ (diag[:,None]*s)
    d_xi = s.T @ ((b*diag)[:,None]*s)
    pencil = xi*np.eye(nv)-h_xi+d_xi/xi
    lhs = np.linalg.det(np.eye(len(ev))-b_nb/xi)
    rhs = np.prod(1-b[:len(edges)]**2/(xi*xi))*np.linalg.det(pencil/xi)
    assert abs(lhs-rhs) < 1e-8
    return h, ev, tau


def phase(angle):
    return complex(math.cos(angle),math.sin(angle))


def crt_gauge():
    p, q = 5, 7
    alpha = 0.012345
    xs = [1,2,4,6,8,11,12,13,17,19,20,21,24,29,32,36]
    def edge_data(frequency):
        return [(x%p,p+x%q,1/(2+x%p)/(3+x%q),
                 phase(2*math.pi*frequency*(x**3+2*x))) for x in xs]
    h, _, _ = bound_checks(p+q,edge_data(alpha),(2,4,8))
    for j in range(1,5):
        h_shift, _, _, _, _, _ = matrices(p+q,edge_data(alpha+j/(p*q)))
        assert np.allclose(np.linalg.eigvalsh(h),np.linalg.eigvalsh(h_shift),atol=1e-10)


def main():
    rng = Random(181701)
    for _ in range(36):
        edges=[]
        for i in range(4):
            for j in range(4,9):
                for _ in range(rng.randrange(3)):
                    edges.append((i,j,rng.uniform(.03,.09),phase(rng.uniform(-2,2))))
        bound_checks(9,edges,(4,6,8))
    ed = [(i,9+j,1/100,complex(1)) for i in range(9) for j in range(10)]
    h, ev, tau = bound_checks(19,ed,(8,))
    largest = max(np.linalg.eigvalsh(h))
    assert largest/2 > tau
    assert max(z.real for z in ev if abs(z.imag)<1e-8) >= largest/2
    crt_gauge()
    print("36 irregular multigraphs, full bipartite positive root, and 4 CRT gauge shifts passed")


if __name__ == "__main__":
    main()
