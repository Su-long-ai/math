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

## 4. B04's fixed-\((\alpha,L)\) alternative branch has no lift for any anchor in this root set

This is a separate test of B04's actual correspondence, not the fixed-companion reflection above. Orient each undirected cycle edge along
\[
1\to8\to100\to158\to123\to181\to7\to21\to1.
\]
If this reverses a stored record, reverse both chord pairs; its exact scalar becomes \(-t\), but it remains \(0\bmod p\), which is all the modular correspondence uses in this test.

For an oriented edge \((X_i,X_{i+1},c_i,d_i)=(x,y,z,w)\), set
\[
r=y-x,\quad \alpha=(w-z)/r,\quad L=(z-x)/r.
\]
These are B04's fixed-shape coordinates. With \(P(X)=X^3\), put
\[
A_1=2\alpha L+\alpha^2-1,\quad
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1,
\]
\[
W=3x,\qquad \Delta=3r.
\]
All calculations are modulo \(p=51343\). The actual edge satisfies
\[
A_2\Delta^2+3A_1W\Delta+3(\alpha-1)W^2=0,
\]
and \(A_2\ne0\) in all eight cases. The other root is
\[
\Delta_*=-3A_1WA_2^{-1}-\Delta,\qquad r_*=\Delta_*/3.
\]
It yields the alternative next endpoint and companion roots
\[
X_{i+1,*}=x+r_*,\quad c_*=x+Lr_*,
\quad d_*=x+(\alpha+L)r_*.
\]
In the pure-cube split stratum these are fixed scalar multiples of the anchor \(x\). The table records those three multipliers:

| oriented edge | sign of exact level | \((\alpha,L)\) | \(A_2\) | alternative multipliers \((X_{i+1,*},c_*,d_*)/x\bmod p\) |
|---|---:|---:|---:|---:|
| \(1\to8\) | - | (36659,7359) | 11590 | (38234,48351,19341) |
| \(8\to100\) | + | (41856,17303) | 37843 | (12387,9277,27422) |
| \(100\to158\) | - | (13278,10624) | 8898 | (44178,10086,49860) |
| \(158\to123\) | + | (26402,39611) | 45212 | (189,2134,36782) |
| \(123\to181\) | + | (22134,35407) | 11894 | (19740,17858,43297) |
| \(181\to7\) | + | (3836,38064) | 49007 | (894,2087,38997) |
| \(7\to21\) | - | (47671,33019) | 42850 | (15118,42921,35080) |
| \(21\to1\) | + | (23099,35938) | 33141 | (5926,13230,45710) |

For the **original** branch, exhaust the same 300 anchors using the three multipliers
\[
(y/x,\ z/x,\ w/x)\pmod p.
\]
For each of the eight shapes, the only anchor for which all three images lie in \(A\bmod p\) is the actual cycle vertex \(x=300i\), with \(i\) equal to the left endpoint of the oriented edge in the table. Thus each original fixed-shape correspondence has exactly one physical anchor in \(A\).

For **each** of these eight shapes, exhaust all 300 possible anchors \(x=300i\in A\). For every anchor, at most one of the three alternative residues lies in \(A\bmod p\): no pair of the new endpoint/companion roots can simultaneously be physical. Thus no alternative fixed-\((\alpha,L)\) edge can be realized with all four roots in \(A\), for any anchor in this particular root set.

This is stronger than checking only the original anchor of each edge, but remains a finite incidence result for one root set. The cycle is undirected, and the chosen orientation has edge levels \(\pm t\); this is **not** a common exact-\(t\), common-\(T\) A05 cycle. It is a modular B04-correspondence negative control, not an asymptotic identity-component exclusion.

## 5. Regression and consequence

The standard-library B10 regression now checks:
- \(p\parallel t\) and the exact value of \(\kappa\);
- all eight exact B02 determinant identities;
- the cycle edge set, eight unique four-root supports, and 24 distinct physical roots;
- pairwise distinct \(\alpha,J,q\);
- absence of any reflected pair inside \(A\).
- for each of the eight B04 fixed-shape correspondences, the original branch has exactly one physical anchor in \(A\), while the alternate branch has no pair of its three new roots simultaneously in \(A\) for any anchor.

**Next:** B04 must continue on its own fixed-\((\alpha,L)\) correspondence and exact lift identity (9), preferably using an actual A05 same-\((p,t,T)\) cycle. B08 should continue searching for a superlinear family across different integral basepoints on one level; the present depth-one cycle is only a negative control.
