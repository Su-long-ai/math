# A p-adic separation lemma for the three cubic branches

This is the local ingredient for the
[complete mixed affine reciprocal cut](even-degree-nine-affine-reciprocal-complete-cut.md).
It does not assume a p-adic root of either cubic over the base
field, or that real critical points or apparent branches over
the residue field are already genuine square contacts.

Let \(E\) be a finite extension of \(\mathbb Q_p\), \(p>3\),
with valuation \(\nu\) and valuation ring \(\mathcal O\).
All arguments may extend \(E\) finitely. Suppose that \(P,V,W,R,Z\)
are actual integral polynomials, that \(V,W\) are monic, squarefree
and coprime over the characteristic-zero field, and that
\[
 RP=Z^3+KR^3-C,\qquad P=V^2W,\qquad
           0<\nu(C),\nu(K),\quad \nu(C)\ne \nu(K).
\]
On a residue disk centered at \(\bar x_0\), suppose
\(R\) is a unit and \(Y=Z/R\) has a zero of order \(m\) in
the residue series expanded about a lift of \(\bar x_0\).
When the reductions of both \(V,W\) have that same root
with multiplicity \(m=1,2,3\), this is impossible.

Here is a slightly stronger formulation of the same proof:
for \(m=1,2,3\), **at most \(m-1\) actual \(V\)-roots**
can lie in this disk, regardless of the reductions of \(V,W\).
The point is that exact repeated roots cannot fill all \(m\)
degrees of any such residue cluster simultaneously.

## 1. Exact branches and multiplicities

Choose an integral lift \(x_0\) of the residue center (extend
the residue field first if needed), and work on its open unit
disk, with variable \(u=x-x_0\). There \(R^{-1}\) is an
integral formal series with unit constant coefficient.
Set
\[
 A(x)=C/R(x)^3-K,\qquad t=\tfrac13\min(\nu(C),\nu(K))>0.
\]
Because the two depths are distinct, \(A(x)\) has constant
depth \(3t\) on this entire disk. Moreover \(A(x)/A(x_0)=
1+U(u)\) with \(U(u)\in u\mathcal O[[u]]\). The latter
holds because the varying part comes from \(C/R^3\), all its
coefficients are at least as deep as \(\nu(C)\ge3t\), and
division is only by the nonzero \(A(x_0)\) of depth \(3t\).

Adjoin the cube roots of \(A(x_0)\) and the three cube roots
of unity. The three **exact** analytic branches
\[
 H_j(x)=\zeta_3^j A(x_0)^{1/3}(1+U(u))^{1/3},\qquad j=0,1,2
\]
are well-defined by the integral binomial series at \(p>3\).
Their coefficients all have depth at least \(t\), and after
division by the same element \(A(x_0)^{1/3}\) their values
at every point of the open disk have the three distinct
constant residues \(\bar\zeta_3^j\). They never intersect.

Each \(Y-H_j\) has first unit Taylor coefficient at degree
\(m\); by the formal Weierstrass preparation theorem over the
complete discrete valuation ring it has exactly \(m\) roots
counted with multiplicity in the open disk over an algebraic
closure. In detail its distinguished factor is monic degree
\(m\), all nonleading coefficients are in the maximal ideal,
and the formal unit factor has no zero on this open disk.
The standard preparation statement in this form is recorded,
for example, in the
[Mathlib power-series preparation theorem](https://leanprover-community.github.io/mathlib4_docs/Mathlib/RingTheory/PowerSeries/WeierstrassPreparation.html)
(citing Washington, Theorem 7.3).
This root count is an exact property of the genuine
analytic branch, not a count of formal residues.

The total product of the three branches' equations is
\(Y^3-A=P/R^2\). Since \(R\) is a unit, branches are disjoint,
and \(V,W\) are exactly squarefree and coprime, every actual
\(V\)-root in this disk is a root of multiplicity two in
exactly one branch. For \(m=1\) this is impossible immediately.
For \(m=2,3\) each branch allows at most one such actual
distinct \(V\)-root. If there are \(m\) actual \(V\)-roots
then they must belong to distinct branches. Consequently
their \(Y\)-values have pairwise difference of **exact**
depth \(t\), even if the points themselves have much
higher pairwise contact.

At every \(V\)-root \(v\) in this disk, differentiate the true
double-root equality \(Y^3+K-C/R^3=P/R^2=0\). It yields
\[
               3Y(v)^2Y'(v)=-3C R'(v)/R(v)^4 .
\]
Thus \(Y(v)\ne0\) has depth \(t\), and
\(\nu(Y'(v))\ge\nu(C)-2t\ge t\).

## 2. A double leading root

For \(m=2\), write the analytic Taylor coefficients about the
first actual \(V\)-root as \(A_j\). The coefficient \(A_2\)
is a unit as above; all coefficients are integral.
If \(\Delta\) is the difference to the other \(V\)-root,
of depth \(s>0\), then the difference of derivatives has
depth exactly \(s\), since its leading term is
\(2A_2\Delta\) and all higher terms are deeper.
Both derivatives have depth at least \(t\); hence \(s\ge t\).
The actual \(Y\)-value difference is
\(A_1\Delta+A_2\Delta^2+\cdots\), of depth at least \(2t>t\),
a contradiction.

## 3. A triple leading root

For \(m=3\), Taylor-expand about each of two actual \(V\)-roots.
With difference \(\Delta\) of depth \(s>0\) and unit \(A_3\),
the exact third-order trapezoid combination is
\[
 Y(v+\Delta)-Y(v)
  -\frac{\Delta}{2}\big(Y'(v)+Y'(v+\Delta)\big)
       =-\frac{A_3}{2}\Delta^3+O(\Delta^4).
\]
In the equality above, \(O(\Delta^4)\) means all terms have
depth at least \(4s\); the residue cubic coefficient \(A_3\)
is a unit at any center in the same disk. The left has depth
\(t\), because the derivative term has depth \(\ge s+t>t\).
The right has depth \(3s\). Thus every pair of the three
actual roots has exactly \(s=t/3\) separation.

Use the first root \(v_1\) as center and take
\(\delta=v_2-v_1\), so \(\nu(\delta)=s\).
The derivative difference at these two roots is
\(2A_2\delta+3A_3\delta^2+O(\delta^3)\).
Its depth is at least \(t=3s\); since the second term has
depth \(2s\), this forces \(\nu(A_2)=s\).
Also \(\nu(A_1)\ge3s\). Therefore
\[
             \delta^{-3}\big(Y(v_1+\delta X)-Y(v_1)\big)
\]
has integral Taylor coefficients and reduces to a cubic
with unit cubic coefficient. Its derivative vanishes
modulo the maximal ideal at the three distinct residues
\((v_i-v_1)/\delta\), since their original derivatives
have depth \(\ge3s\). This is impossible for the nonzero
quadratic derivative in characteristic \(p>3\).
The proof is also valid with \(\nu=+\infty\) for any
zero derivative coefficient.

The lemma applies in particular when \(\bar R=x^3,\bar
Z=xB(x),\bar V=\bar W=B(x)\). Every nonzero residue root of
the monic cubic \(B\) would have the stated multiplicity
\(m\), because \(Y\) reduces to \(B(x)/x^2\) there.
Thus in that case \(B=x^3\).

[An exact symbolic regression](../experiments/even_degree_nine_critical_branch_checks.py)
checks all Taylor coefficients used above and the elementary
cyclic residue and score identities used in the complete cut.
It is not a numerical substitute for preparation or the
valuation argument.
