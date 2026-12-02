# B10 checkpoint 04 — B08 depth-one cycle and fixed-companion lift audit

**Date:** 2026-12-02  
**Status:** exact finite physical control verified. This is a linear-size witness, not a superlinear A05 counterexample.

## 1. Exact depth-one data

B08's \(n=300\) length-eight witness uses
\[
A=\{300,600,\ldots,90000\},\quad p=51343,
\]
and base level
\[
t_0=4672213=91p.
\]
After scaling each root by \(300\), the actual exact scalar is
\[
t=300^3t_0=126149751000000.
\]
Thus
\[
p\parallel t,\qquad
\kappa=t/p=2457000000\equiv32078\pmod{51343}.
\]
The second digit is genuinely nonzero.

The eight base-unit records are
\[
\begin{aligned}
&(8,1,69,171),\quad(8,100,251,278),\\
&(158,100,155,176),\quad(158,123,34,138),\\
&(123,181,9,206),\quad(181,7,292,287),\\
&(21,7,121,186),\quad(21,1,63,170).
\end{aligned}
\]
Their first-pair supports form the simple undirected cycle
\[
1-8-100-158-123-181-7-21-1.
\]
The eight four-root supports are distinct; the eight graph vertices and sixteen companion roots are all mutually distinct, giving 24 physical roots. Each record is high-height in both switch ratios; the smallest displayed height is \(58>\sqrt{51343}/4\).

This is a depth-one countercontrol to any claim that \(p\parallel t\) alone forces a matching/forest. It does not give superlinear support: the complete B08 fixture has 76 unique supports, and no A05 maximal-band conclusion follows.

## 2. B02's exact second digit on all eight records

For each scaled record \((x,y,z,w)\), define
\[
j=x-y,\quad J=z-w,\quad
q=x^2+xy+y^2,\quad q'=z^2+zw+w^2.
\]
Let \(\alpha\) be the least residue of \(jJ^{-1}\pmod p\), and write
\[
j=\alpha J+pu,\qquad q'=\alpha q+pv.
\]
Then every one of the eight records satisfies the exact identity
\[
\boxed{\kappa=uq-Jv=2457000000.}
\]
The eight \(\alpha\)'s, \(J\)'s and \(q\)'s are separately pairwise distinct. The exact table is recorded in AGENT_LOG.md §11 and asserted by compatibility_checks.py.

This is a useful cross-check that B02's depth-one determinant digit remains exact on a genuinely cycle-bearing physical record family. It does not create an additional independent digit from the crossed pairing.

## 3. Exact positive-lift obstruction for the fixed-companion Vieta branch

For \(P(X)=X^3\), the fixed-companion alternate branch is
\[
(x,y)\mapsto(-y,-x)\pmod p.
\]
It cannot lift to another pair in this same root set \(A\). Indeed, if \(300i,300j\in A\) were reflected partners, then
\[
51343\mid300(i+j).
\]
But \(51343\nmid300\) and
\[
2\le i+j\le600<51343,
\]
a contradiction.

Thus the fixed-companion reflection branch has no positive physical lift on this fixture. This statement is deliberately narrower than B04's fixed-\((\alpha,L)\) correspondence: B04 varies the companion chord with its branch and is not classified by this reflection argument.

## 4. B04's fixed-\((\alpha,L)\) alternative branch is also absent from this root set

This is a separate test of B04's actual correspondence, not the fixed-companion reflection above. For each B08 record, orient
\[
(X_i,X_{i+1},c_i,d_i)=(x,y,z,w).
\]
Then
\[
r=y-x,\quad
\alpha=(w-z)/r,\quad L=(z-x)/r
\]
are exactly B04's fixed-shape coordinates. With \(P(X)=X^3\), set
\[
A_1=2\alpha L+\alpha^2-1,\quad
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1,
\]
\[
W=3x,\qquad \Delta=3r.
\]
All calculations below are modulo \(p=51343\). The actual edge satisfies
\[
A_2\Delta^2+3A_1W\Delta+3(\alpha-1)W^2=0,
\]
and \(A_2\ne0\) in all eight cases. The other root is
\[
\Delta_*=-3A_1WA_2^{-1}-\Delta,\qquad r_*=\Delta_*/3.
\]
It produces the same fixed-\((\alpha,L)\) shape at the same anchor, with alternative residues
\[
X_{i+1,*}=x+r_*,\quad c_*=x+Lr_*,
\quad d_*=x+(\alpha+L)r_*.
\]

| record \((x,y,z,w)\) | \((\alpha,L)\) | \(A_2\) | \((X_{i+1,*},c_*,d_*)\bmod p\) |
|---|---:|---:|---:|
| (8,1,69,171) | (36659,7326) | 27702 | (27894,36953,24870) |
| (8,100,251,278) | (41856,17303) | 37843 | (1203,33281,42417) |
| (158,100,155,176) | (13278,27442) | 13646 | (10133,16260,28868) |
| (158,123,34,138) | (26402,39611) | 45212 | (24918,5890,12549) |
| (123,181,9,206) | (22134,35407) | 11894 | (2859,24138,19169) |
| (181,7,292,287) | (3836,38064) | 49007 | (25065,10099,49094) |
| (21,7,121,186) | (47671,21997) | 35007 | (37949,29616,3697) |
| (21,1,63,170) | (23099,35938) | 33141 | (7439,19311,41456) |

None of the 24 alternative residues belongs to \(A\bmod p\). Therefore the second fixed-\((\alpha,L)\) branch has no physical root-set lift on any of these eight records. This is a direct B04-correspondence regression on actual integer records, and is stronger than merely testing the fixed-companion reflection.

It is still only an **edge-local finite control**. The B08 graph cycle is undirected, and this calculation does not produce a common directed A05 cycle or prove that all identity components are excluded in a superlinear maximal-band family. It is a negative control for future B04 exact-lift arguments, not a replacement for composing one actual A05 cycle.

## 5. Regression and consequence

The standard-library B10 regression now checks:
- \(p\parallel t\) and the exact value of \(\kappa\);
- all eight exact B02 determinant identities;
- the cycle edge set, eight unique four-root supports, and 24 distinct physical roots;
- pairwise distinct \(\alpha,J,q\);
- absence of any reflected pair inside \(A\).

**Next:** B04 must continue on its own fixed-\((\alpha,L)\) correspondence and exact lift identity (9), preferably using an actual A05 same-\((p,t,T)\) cycle. B08 should continue searching for a superlinear family across different integral basepoints on one level; the present depth-one cycle is only a negative control.
