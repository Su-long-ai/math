# A05 — a critical full-length family has linear fixed-level matching number

**Status.** This extracts an A05 consequence from the already-proved family in
`nonlinear-fixed-h-counterexample.md`.  It shows that a linear fixed-level/matching bound is generically sharp even under critical density, large physical additive expansion, full-length cross-gaps, nonzero lower defects and removal of resonant affine lines.

For an odd prime (s), set
[
M=1000s^2.
]
For every integer
[
24sle jle25s,
]
define
[
a_j=j^2-s^2+sj,qquad
b_j=j^2-s^2-sj,
]
[
c_j=j^2-4s^2-2sj,qquad
d_j=j^2-4s^2+2sj.
]
The existing proof gives
[
a_j^3+b_j^3-c_j^3-d_j^3=126s^6=:t_0, 	ag{1}
]
[
h_j=a_j+b_j-c_j-d_j=6s^2
e0, 	ag{2}
]
[
q_j=6s^2(j^2-5s^2)
e0, 	ag{3}
]
and all four cross-distances are
[
3s^2+3sj,quad
3s^2-3sj,quad
3s^2-sj,quad
3s^2+sj. 	ag{4}
]
Hence every absolute cross-distance is at least
[
21s^2gg M.
]
The resultants
[
R_j=9s^4(j^2-s^2)(j^2-9s^2)
]
are pairwise distinct.  The same note proves that none of these blocks is on any of the three resonant affine lines of its simultaneous ((h,t)) level.

The ambient set constructed there has
[
sle N:=|A|le5s+4,qquad
|2A-2A|gg s^2asymp M. 	ag{5}
]
Thus (Nasymp M^{1/2}) and the physical additive expansion is maximal up to constants.

## 1. Extract a linear endpoint-disjoint matching

There are (s+1) records (r_j=(a_j,b_j,c_j,d_j)) on the same nonzero scalar level (t_0).

Fix one physical integer (u).  In any one of the four roles, the equation
[
a_j=u,quad b_j=u,quad c_j=u,quad	ext{or}quad d_j=u
]
is a quadratic equation in (j), hence has at most two integer solutions.  Therefore one physical integer belongs to at most
[
8
]
of the (s+1) records.

Build the conflict graph on the records, joining two records when they share a physical endpoint.  Each record has four endpoints, and each endpoint belongs to at most seven other records.  Hence the conflict graph has maximum degree at most
[
28.
]
A greedy independent-set selection therefore yields at least
[
oxed{
rac{s+1}{29}
}
	ag{6}
]
pairwise endpoint-disjoint records on the same scalar level.

Equivalently,
[
oxed{

u_{t_0}(A)gg sasymp N.
}
	ag{7}
]

## 2. Consequences for A05 and A07

This is a genuine critical-height, full-length obstruction to any generic theorem asserting
[

u_t(A)le N^{1-delta}
]
for a fixed (delta>0), even after imposing

* middle density (Nasymp M^{1/2});
* (|2A-2A|gg M);
* nonzero large ordinary defect;
* nonzero square defect;
* all four cross-gaps comparable to (M);
* removal of resonant affine-line blocks;
* pairwise distinct resultants.

The family is nevertheless globally harmless because
`nonlinear-fixed-h-counterexample.md` proves it lies in a bounded Vieta-complexity/polynomial-orbit class whose mixed collision contribution is already (M^{o(1)}N^5).

So large matching number itself is not a certificate of a main-theorem obstruction.

More importantly, this identifies the optimal **generic fixed-level scale**:
[
|mathcal H_t(A)|, 
u_t(A)
]
can genuinely be linear in (N).  Hence the A07 target
[
|mathcal H_t(A)|ll M^eta N
]
would be sharp in exponent.

Combined with the A05 matching selector
[
|C|gg N B^{-1/4},
]
a sharp linear fixed-level theorem yields
[
oxed{|C|gg N^{3/4-o(1)}}.
]
The separate padded-expansion obstruction shows that (N^{3/4+o(1)}) is also the largest hereditary core exponent one can force from generic critical-height/set-level information.

Thus the generic deterministic-core problem has a coherent endpoint:

[
oxed{	ext{generic optimal scale }=N^{3/4+o(1)}.}
]

Any near-linear core must use **extra hypotheses specific to a hypothetical spectral counterexample**, not merely the public residual conditions or a generic fixed-level theorem.
