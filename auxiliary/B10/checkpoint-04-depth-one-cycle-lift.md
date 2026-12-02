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

## 4. Regression and consequence

The standard-library B10 regression now checks:
- \(p\parallel t\) and the exact value of \(\kappa\);
- all eight exact B02 determinant identities;
- the cycle edge set, eight unique four-root supports, and 24 distinct physical roots;
- pairwise distinct \(\alpha,J,q\);
- absence of any reflected pair inside \(A\).

**Next:** B04 must continue on its own fixed-\((\alpha,L)\) correspondence and exact lift identity (9), preferably using an actual A05 same-\((p,t,T)\) cycle. B08 should continue searching for a superlinear family across different integral basepoints on one level; the present depth-one cycle is only a negative control.
