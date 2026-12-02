# B10 checkpoint 05 — high-height subgroup identity cycles and the exact-\(t,T\) barrier

**Date:** 2026-12-02  
**Status:** exact modular root-set countercontrol verified. It is not a common-exact-\(t,T\) A05 witness.

## 1. Sparse positive root set and one fixed shape

Take
\[
p=1009,\qquad H=\langle670\rangle\subset\mathbf F_p^\times,
\qquad |H|=28,
\]
and use the positive integer root set
\[
A=H\cap\{1,\ldots,1008\},\qquad n=28,\quad M=1008.
\]
Thus \(M=36n\) and \(M/n^2=36/28\); both \(M\) and \(p\) are on the \(n^2\) scale.

For \(P(X)=X^3\), fix B04's shape
\[
\alpha=836,\qquad L=395.
\]
Its coefficients are
\[
A_1=2\alpha L+\alpha^2-1=212,\qquad
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1=305
\pmod{1009}.
\]
One branch multiplier is
\[
\mu=431,\qquad
\lambda_c=1+L(\mu-1)=339,\qquad
\lambda_d=1+(L+\alpha)(\mu-1)=615.
\]
The exact branch equation holds:
\[
A_2(\mu-1)^2+3A_1(\mu-1)+3(\alpha-1)\equiv0\pmod p.
\]
All four ratios \(1,\mu,\lambda_c,\lambda_d\) lie in \(H\) and are distinct. The multiplier \(\mu\) has order \(7\), so \(\mu^7=1\). The other fixed-shape branch multiplier is \(128\notin H\).

The two high-height switch ratios are
\[
\alpha=836,\qquad
\beta=\frac{\lambda_d-\mu}{\lambda_c-1}=514\pmod p.
\]
Their projective heights are \(29\) and \(19\), respectively, both greater than
\[
\sqrt{1009}/4<8.
\]

## 2. A root-disjoint rainbow \(C_7\) in the identity component

Let
\[
K=\langle\mu\rangle=\{1,431,1008,540,105,859,935\},
\]
\[
\lambda_cK=\{139,280,339,378,469,609,813\},
\]
\[
\lambda_dK=\{74,150,578,615,707,904,1008\}.
\]
These three seven-element sets are pairwise disjoint. For every \(x\in K\), define
\[
z=\mu x,\qquad c=\lambda_cx,\qquad d=\lambda_dx.
\]
Then \(x,z,c,d\in A\), are pairwise distinct, and
\[
\frac{d-c}{z-x}=\alpha,\qquad
\frac{c-x}{z-x}=L\pmod p,
\]
so
\[
x^3-z^3-c^3+d^3\equiv0\pmod p.
\]

The directed graph cycle is
\[
1\to431\to105\to859\to935\to394\to302\to1.
\]
Its seven records are:

| \(x\to z\) | \(c\) | \(d\) | \(g_1=x^3-z^3\) | \(g_2=x^3-c^3\) | \(\Omega\pmod p\) |
|---|---:|---:|---:|---:|---:|
| \(1\to431\) | 339 | 615 | 151 | 281 | 658 |
| \(431\to105\) | 813 | 707 | 557 | 228 | 182 |
| \(105\to859\) | 280 | 1008 | 197 | 106 | 952 |
| \(859\to935\) | 609 | 578 | 720 | 244 | 478 |
| \(935\to394\) | 139 | 904 | 972 | 733 | 948 |
| \(394\to302\) | 378 | 150 | 505 | 31 | 69 |
| \(302\to1\) | 469 | 74 | 934 | 395 | 749 |

The cycle has 21 distinct physical roots. Both row-color lists and the cofactor determinant \(\Omega\) are separately rainbow. The 28-element group \(H\) splits into four cosets of \(K\); each coset gives another edge-disjoint root-disjoint \(C_7\) with the same shape. Thus the modular identity component can support four high-height, root-disjoint cycles on a sparse positive root set.

## 3. Why this does not satisfy A05's common exact selectors

For the displayed cycle, the exact integer values
\[
t_i=x_i^3-z_i^3-c_i^3+d_i^3
\]
are all nonzero and satisfy \(p\parallel t_i\), but they are pairwise distinct. The A05 pair-sum normalization
\[
s_i=x_i+d_i,\quad r_i=z_i+c_i,\quad
a_i=x_i^2-x_id_i+d_i^2,\quad
b_i=z_i^2-z_ic_i+c_i^2
\]
has \(p\nmid s_ir_ia_ib_i\) on every edge. With
\[
g_i=\gcd(s_i,r_i),\quad h_i=\gcd(a_i,b_i),\quad T_i=t_i/(g_ih_i),
\]
the primitive determinants \(T_i\) are also pairwise distinct:

| edge \(x\to z\) | \(t_i\) | \(t_i/p\) | \(g_i\) | \(h_i\) | \(T_i\) |
|---|---:|---:|---:|---:|---:|
| \(1\to431\) | 113587166 | 112574 | 154 | 1 | 737579 |
| \(431\to105\) | -105069188 | -104132 | 2 | 1 | -52534594 |
| \(105\to859\) | 369558358 | 366262 | 1 | 1 | 369558358 |
| \(859\to935\) | -216326573 | -214397 | 1 | 1 | -216326573 |
| \(935\to394\) | 1492315036 | 1479004 | 1 | 1 | 1492315036 |
| \(394\to302\) | -17015776 | -16864 | 136 | 4 | -31279 |
| \(302\to1\) | -75212878 | -74542 | 94 | 1 | -800137 |

The failure is not an artifact of choosing the least positive residue representatives. Exhaust all \(2^{21}=2,097,152\) assignments that independently lift each of the 21 used residues \(r\) to either \(r\) or \(r+p\). No assignment makes the seven second digits
\[
\kappa_i=(t_i/p)\bmod p
\]
equal. Since equality of the exact edge levels would force equality of these second digits, no assignment produces a common exact \(t\) on this cycle. Thus even allowing one extra \(p\)-lift per used root (all roots below \(2p\), still \(M=O(n^2)\)) cannot pass the common-\(t\) selector. The seven unused elements of \(H\) can be lifted arbitrarily.

Hence this is **not** a common exact-\((p,t,T)\) cycle. It does not refute A05. Rather, it shows that high projective height, sparse positive roots, root-disjointness, rainbow row colors, rainbow \(\Omega\), and even \(p\parallel t_i\) edge by edge do not by themselves remove the pure-cube group-like identity component. The common exact \(t\) and common primitive determinant \(T\) are doing essential work; a proof must use them before claiming any fixed-shape fibre saving.

## 4. Regression and next step

The B10 standard-library regression verifies the subgroup order, the B04 branch equation, both projective heights, the seven-cycle, the 21-root support, the three rainbow label lists, the four coset cycles, the pairwise failure of common exact \(t_i,T_i\), and the exhaustive (2^{21}) one-carry lift search.

**Next:** transfer the common exact-\(t,T\) and lifted-root-shift selectors into the B04 fixed-shape identity component on an actual A05 cycle. The subgroup construction is now a mandatory modular negative control; do not infer a physical A05 obstruction from it.
