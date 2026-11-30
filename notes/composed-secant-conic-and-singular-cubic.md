# Integer secants of composed conics and singular cubics

**Proved at the fully locked \(M^\eta Jn^4\) scale.** Keep the
[true implicit forecast hypotheses](fully-locked-implicit-defect-predictors.md)
and the original \(s\)-transport condition
\(L(0,H)\not\equiv0\bmod s\), on the normalized supplied forecast.
Allow \(L(V,H)=\Psi(G_0(V),H)\), where \(\Psi\in\mathbb Q[D,H]\)
is irreducible over \(\mathbb Q\), depends on both variables, and is:

* a conic of total degree two; or
* of total degree three and geometrically singular, or not
  absolutely irreducible.

There is **no unit condition at \(q\)** on its lowest homogeneous
part. This does not cover a general smooth plane cubic or a
higher-genus relation in \(D,H\), and does not infer such a curve
from rich exact fibres. Rational polynomial graphs of degree at
most three were closed independently in the
[linear-score cut](linear-score-composed-defect-predictors.md).

## 1. Keep the integer secant, not just two curve incidences

At a true resonance, the actual second top edge has
\((U,u)=(U_2,u_2)\) with \(\Psi(U,u)=0\), and the exact
prediction supplies the second genuine point \(\Psi(d,H_2)=0\).
The second real bottom chord has length \(v=H_2-u\ne0\),
centre \(W=y_2+y_2'\), and score \(d-U\). In particular the
ordinary secant slope is an **integer**:
\[
  Q=\frac{d-U}{v}\in\mathbb Z,\qquad
  d=U+vQ,\quad H_2=u+v,\quad 4Q=v^2+3W^2+4k.             \tag{1}
\]
These are exact identities, not equations modulo \(q\) or \(s\).
After \(s\)-transport there are \(O(B_s)\) choices of the second
actual top edge, per first three anchors and forecast. Once
\((Q,v)\) is found, the actual bottom centre has at most two
values by (1), then \(d=U+vQ\) is fixed and the monic
\(G_0(v_1)=d\) leaves at most three \(v_1\)'s. Thus subpower many
integer secants **per exposed top** suffice, without paying
\(B_s\) a second time.

Write the exact polynomial in a line parameter as
\[
   \Psi(U+ZQ,u+Z)=Z A_1(Q)+Z^2 A_2(Q)+Z^3 A_3(Q),         \tag{2}
\]
omitting the last term in degree two. Then \(\deg A_i\le i\),
\(A_1(Q)=\nabla\Psi(U,u)\cdot(Q,1)\), and the top \(A_i\) is
the corresponding full homogeneous part evaluated at \((Q,1)\).
A simultaneous zero of all \(A_i\) would put an entire complex
line on \(\Psi\); this cannot happen if \(\Psi\) is absolutely
irreducible of degree at least two. An \(A_1\) identically zero
occurs only at a singular affine base point. Such possible
\((U,u)\)'s are boundedly many and fixed by \(\Psi\) before the
top choice. Pin their nonzero scores by the binary divisor
count, then spend \(B_s\) only on the first bottom mate.

For a degree-two or degree-three \(\mathbb Q\)-irreducible
\(\Psi\) that is not absolutely irreducible, the geometric
factors are Galois-conjugate lines: their degrees must be equal
and their number divides the prime total degree. Any rational
point lies on all the lines, so there is at most one. Since
the two points in (1) have different ordinary coordinates,
this case cannot occur in resonance.

## 2. Every absolutely irreducible conic

After dividing (2) by actual \(v\), one has
\(v A_2(Q)=-A_1(Q)\). The polynomials \(A_1,A_2\) have no
common algebraic root by the line obstruction above. If
\(A_2(Q)\) is nonconstant, clear all coefficients by a
common denominator. The resulting nonzero integer
\(A_2(Q)\) divides \(A_1(Q)\), hence divides the fixed
nonzero integer resultant. There are only \(M^\eta\)
integer \(Q\)'s; each pins \(v\) and gives the desired
count after the second top choice.

If \(A_2\) is constant, the conic's quadratic part depends
only on \(H\), while \(\Psi\) depends on \(D\).
It is therefore the graph \(D=F(H)\) of a rational
polynomial of degree two. Use the existing linear-score
cut; its required hypotheses hold here. There is no
automatic use of the \(q\)-lowest-form test in the
genuinely conic case.

## 3. Every geometrically singular absolutely irreducible cubic

Use a nonsingular actual base point \((U,u)\); the singular
base points were already handled. The transformed equation is
\[
          A_3(Q)v^2+A_2(Q)v+A_1(Q)=0.                     \tag{3}
\]
It is irreducible over \(\mathbb C(Q)\): on \(v\ne0\) the
change \((D,H)=(U+vQ,u+v)\) is birational with the
inverse (1), and common content of the \(A_i\) would put
a line on \(\Psi\). Since \(A_1\not\equiv0\), inverting
\(v\) does not remove a factor of (3). The leading \(A_3\)
is not the zero polynomial.

Write its nonzero discriminant as
\[
       A_2(Q)^2-4A_1(Q)A_3(Q)=S(Q)^2 R(Q),
       \qquad R\in\mathbb Q[Q]\ \text{squarefree}.
\]
An absolutely irreducible singular cubic has rational
normalization over \(\mathbb C\) (projection from its
singularity); the connected double cover of the \(Q\)-line
then has two branch places by Riemann--Hurwitz. A root of
\(R\) is a branch place and infinity branches if and only
if \(\deg R\) is odd. Thus \(\deg R=1\) or \(2\).
Alternatively degree zero would make the discriminant a
square over \(\mathbb C(Q)\) and would split (3).
All the polynomials have bounded degree and polynomial
coefficient height by elementary bounded-degree factor
height bounds. Discard the finitely many special \(Q\)
where \(A_3S=0\); each gives only boundedly many \(v\)
because the corresponding full line is not on \(\Psi\).

Else
\[
      Y=\frac{2A_3(Q)v+A_2(Q)}{S(Q)}\in\mathbb Q,
      \qquad Y^2=R(Q).
\]
Choose one fixed polynomial-height denominator \(m\)
clearing the coefficients of \(R\). Since the actual
\(Q\) is integral, \(T=mY\) is an integer (its square is
an integer). If \(\deg R=2\), the equation
\(T^2=m^2R(Q)\) is a binary quadratic norm with nonzero
discriminant. The
[fixed nonzero uniform norm count](linear-score-composed-defect-predictors.md#2-low-degree-polynomial-forecasts-at-a-prime-dividing-their-denominator)
gives only \(M^\eta\) actual \(Q,T\). Their heights are
polynomial by \(Q\)'s true cofactor formula and the
equation for \(T^2\).

If \(R(Q)=aQ+b\) with \(a\ne0\), use
\[
  Q(T)=\frac{T^2/m^2-b}{a},\qquad
  v(T)=\frac{S(Q(T))\,T/m-A_2(Q(T))}{2A_3(Q(T))}.
\]
These are fixed bounded-degree rational functions at
the exposed base. If \(v(T)\) has nonconstant reduced
denominator, actual \(v,T\) are both integers, so that
denominator divides a fixed nonzero resultant with the
numerator. It pins \(T\) up to \(M^\eta\) choices.
If \(v(T)\) is constant, the image in \((D,H)\) is a
line (or a point); impossible for the generic solution
of the irreducible (3). The zero constant is also blocked
by \(A_1\not\equiv0\).
If \(v(T)\) is a polynomial of positive degree \(j\),
then
\[
         T\longmapsto (U+Q(T)v(T),u+v(T))
\]
is generically birational onto \(\Psi\): recover \(v,Q\)
by (1) and \(T=m(2A_3(Q)v+A_2(Q))/S(Q)\). The
homogenized map to the projective plane has degree
\(j+2\), no finite basepoints (the affine constant
coordinate is one), and no basepoint at infinity
(the first coordinate has degree \(j+2\)). Pulling
back a generic line shows its image has degree
\(j+2\). The image is cubic, so \(j=1\). Now \(T\)
is a rational affine function of \(H\), giving the
polynomial graph \(D=F(H)\), \(\deg F=3\).
This is a property of the originally supplied curve,
not a new forecast obtained after seeing the top edge.
It is covered by the earlier low-degree graph theorem.
Hence there is no new polynomial-denominator-free
exception in the rational cubic case.

## 4. Count, validation, and boundary

Across all common labels, either choose \(O(B_s)\) second
top edges and a divisor-sized exact secant, or finitely
many or divisor-many second top choices and spend
\(B_s\) on the first bottom mate. For each \(q,s\) the
first three anchors cost \(nB_q\cdot n\), and the real
own gap supplies divisor-many \(p\)'s. Summing gives
\(O_\eta(M^\eta Jn^4)\), including the standard
nonresonant resultant case, since the specialized
\(\Psi(G_0(V),H_2)\) is not identically zero in \(V\)
for an irreducible \(\Psi\) depending on both variables.

The [exact fixture](../experiments/composed_secant_forecast_checks.py)
verifies an absolutely irreducible conic and an absolutely
irreducible singular cubic on a genuine reflected paired
block, with original \(s\)-transport but failure of the old
\(q\)-lowest-form rule on both. The cubic's discriminant has
squarefree degree one and the true \(v(T)\) has reduced
nonconstant denominator. The simplest secant conic and
quadratic discriminant identities are also checked in
[Lean](../GoldbachResearch/CrossedNormResultantAlgebra.lean).

For a smooth plane cubic, \(\deg R=3\) or \(4\) generically;
the resulting moving elliptic discriminant does not have a
uniform subpower integral point bound from the arguments
here. The actual bottom centre adds another exact square
condition \(3W^2=4Q-v^2-4k\). This is a supplementary
arithmetic input, not a proof that the generic high energy
forces any composed relation.
