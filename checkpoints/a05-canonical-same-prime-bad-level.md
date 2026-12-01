# A05 checkpoint — one canonical same-prime bad level

From
[
sum_{p,t}m_{p,t}^2=n^{5+delta/2-o(1)},
qquad
sum_{p,t}m_{p,t}le n^{4+o(1)},
]
there is one actual first-prime / exact-level cell with
[
oxed{mge n^{1+delta/2-o(1)}}.
]

Write (m=n^{	heta+o(1)}), (1+delta/2le	hetale2).  Import A07's one-level generic-pair bounds and choose
[
ho=rac{4(	heta-1)}{3	heta}+o(1).
]
Then the total pair-conflict graph formed by:

- endpoint overlap;
- equal ordinary defect;
- near-diagonal (A,B,C,R,Omega);
- reduced ratio (le n) in each of (A,B,C,R,Omega);
- cross-gap divisibility;
- A02 corrected tangent excess below (m^{4/3-ho});
- A03 (U=0) or (V=0);

has only (M^{o(1)}nm) ordered edges.

Hence one can extract an independent set
[
oxed{|mathcal M|ge m/ncdot M^{-o(1)}
      ge n^{delta/2-o(1)}}.
]

Every pair in (mathcal M) is endpoint-disjoint and satisfies
[
|Z-Z'|>n^{2/3-o(1)}
quad
(Z=A,B,C,R,Omega),
]
all five reduced ratios exceed (n), the tangent excess is large, cross-gap divisibility fails, and the A03 pair code has (UV
e0).

The (|mathcal M|^2) pairs therefore realize
[
n^{delta-o(1)}
]
distinct nonzero A03 code points.

**NEXT:** attack this single canonical ((p,t)) cell; do not return to average-level or rooted-degree arguments.
