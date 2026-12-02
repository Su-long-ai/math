# One exact branch is a fifth-scale cut; one modular branch need not supply a second constraint

This gives an original-scale deletion for **one named exact algebraic branch**
of a true switch and a contrasting fully marked integer example. It extends
the [exact special-branch cut](support-nonpure-exact-special-branch-trim.md)
and the [pre-q partial-branch and gap cut](support-pre-q-partial-branch-and-gap-cut.md).
It does not claim that a single shared residue branch is rare in the
unrestricted weighted sum.

Work with \(P(X)=X^3+\kappa X\), in the normalized integral affine coordinate
for a fixed cubic. True stored rows are \((X,Y,A,B)\) with four distinct
physical roots, exact nonzero level \(t=P(X)-P(Y)+P(A)-P(B)\), and first
chord \(a=P(X)-P(Y)\). Use the already admissible cubic switch sector with
nonzero cubic leading coefficient and the same positive row weights when
primes are marked. Finite branch coordinates below are literal source
coordinates, not identified up to change of source coordinate.

## 1. Exact one-branch rooted divisor bound

Put \(a_0=A-X,\ b_0=B-X,\ h=Y-X\), and for this paragraph define the
integer moments \(H=a_0-b_0-h,\ C=a_0^2-b_0^2-h^2,\ D=a_0^3-b_0^3-h^3\).
The source model in its relative length variable \(r\) is
\[
        D r^3 +3 W C r^2 +(3W^2+\kappa)H r -t=0 .
\]
Its discriminant in \(r\), evaluated at \(W=z\), is denoted
\(\mathcal B_z(H,C,D)\). A finite geometric branch value gives
\(\mathcal B_z=0\); for the argument this necessary condition suffices.
A branch hit automatically has bounded degree and polynomial height:
it is a root of the nonzero discriminant of degree at most six and
polynomial-height actual coefficients. In particular a minimal polynomial
has bounded degree, integral leading coefficient bounded by the whole
polynomial's leading coefficient, and all conjugate roots bounded by
the same elementary root bound.

Use the true nonzero divisor \(\Lambda=(A-B)(A-Y)\).
Direct expansion gives the exact identities
\[
             C=-H^2+2\Lambda,\qquad D=H^3+3(b_0+h)\Lambda .
\]
For the second, use \((b_0+h+H)^3-b_0^3-h^3-H^3
=3(b_0+h)(b_0+H)(h+H)\) and
\(\Lambda=(b_0+H)(h+H)\). In particular
\[
       \gcd(\Lambda,H)\mid t,\qquad
       t=(3X^2+\kappa)H+3XC+D .
\]
If \(H=0\), this already bounds the nonzero \(\Lambda\) by a divisor of \(t\).
For general \(H\), substituting these identities into the cubic below
modulo \(\Lambda\) proves
\[
 \mathcal B_z(H,C,D)\equiv H^6 g_z\pmod{\Lambda},\qquad
 g_z=-4\kappa^3-27(P(z)-t)^2 .
\]
Indeed \(C=-H^2,D=H^3\) makes the model \(P(z)-P(z-Hr)-t\),
and scaling a cubic variable by \(H\) scales its discriminant by \(H^6\).
The same identity as a polynomial includes \(H=0\).

Let \(K=\mathbb Q(z)\) of bounded degree \(d\), and take a nonzero
bounded-height integer \(j\) with \(jz\) integral. After multiplying by
\(j^6\), the congruence is in \(\mathcal O_K/(\Lambda)\).
If the named \(z\) is an **exact** branch and \(g_z\ne0\), take norms:
\[
 |\Lambda|^d\ \big|\ H^{6d}\operatorname{Norm}_{K/\mathbb Q}(j^6g_z).
\]
Combining with \(\gcd(\Lambda,H)\mid t\) makes \(|\Lambda|\) a divisor of
the fixed nonzero \(t^{6d}\operatorname{Norm}(j^6g_z)\).
This has polynomial height. For each \(\Lambda\), its two signed divisor
factors \(A-B,A-Y\) determine \(B,Y\) in terms of \(A\), and the true level
equation is cubic in \(A\) with leading coefficient \(-1\), once the
actual start \(X\) is chosen. Hence each actual start gives
\(M^{o(1)}\) completions uniformly in the named branch.

## 2. Virtual named values introduce no unpaid exact exception

If \(g_z=0\), write \(P(z)-t=P(c)\) where \(P'(c)=0\).

* **Nonpure, \(z\notin\mathbb Q\).** The rational branch polynomial also
  vanishes at all conjugates of \(z\). Use any two distinct conjugates
  in the [nonpure two-branch decoder](support-two-finite-branch-value-decoder.md).
  Its proof needs only the discriminant equations. There are boundedly
  many genuine exact shapes, and for each true start a cubic gives
  the next true root. No rationality of the named conjugates is needed.
* **Rational \(z\).** If \(\kappa\ne0\), then
  \(P(c)=2\kappa c/3\), so \(c\) is rational and is integral from
  \(3c^2+\kappa=0\). If \(\kappa=0\), \(c=0\). Monicity then makes
  \(z\) integral. All exact true rows at levels \(t=P(z)-P(c)\) for an
  integral \(z\) and one of the finitely many rational critical \(c\)'s
  together cost \(n^{3+o(1)}\): choose \(X,Y,A\); then
  \[
              P(z)+P(B)=P(X)-P(Y)+P(A)+P(c).
  \]
  A nonzero right side gives a divisor-size binary fibre by factoring
  in \(z+B\) and solving the residual quadratic. The zero right side
  comes from at most \(O(n^2)\) triples (choose \(X,Y\); solve the cubic
  for \(A\)); then choose the actual \(B\) in at most \(n\) ways.
  Each row's opposite true row at its particular fixed nonzero \(t\)
  costs at most \(n^{2+o(1)}\) by the ordinary nonzero companion-score
  divisor fibre. Thus these levels cost \(n^{5+o(1)}\) outright.
* **Pure, remaining \(z\).** The virtual condition is \(z^3=t\ne0\).
  Scale the source and relative gap by \(z\). The branch discriminant
  factorization in the preceding [pre-q gap note](support-pre-q-partial-branch-and-gap-cut.md#2-a-single-branch-plus-an-ordinary-gap-line-including-virtual-branches)
  then applies at \(W=t=1\). Its nonalias factor
  \(9(L-1)^2+4\alpha(L-1)+4\alpha^2\) is positive definite in the
  two real quantities \(L-1,\alpha\). It cannot vanish for any
  genuine exact rational shape. The other factors repeat roles.

Choose the original first four-root block in \(n^4\) ways and the
partner true start in \(n\) ways. Consequently \(J\) supplied exact
branch values per first true block cost \(J n^{5+o(1)}\), with the
rational virtual levels already included. In particular two true
edges with any exact common branch are paid by the exact branch
palette of the first edge. The same count can include the original
native and switched prime labels: \(p\mid t\), and \(q\) divides the
genuine nonzero chord difference \(a-a'\), so they add only the divisor
budget. Their original four reciprocal pad bounds give
\(J(PQ)^2n^{-3+o(1)}\) before the outside \(n^{-4}\), as usual.
The congruence modulo \(\Lambda\) is not licensed from the weaker
condition \(q\mid\mathcal B_z\): whole-\(q\) root cleanliness makes
\(\Lambda\) a \(q\)-unit.

## 3. A true single modular alias on both original prime marks

Take \(P(X)=X^3+3X,\ p=193,\ t=12352=64p,\ q=2441\).
Here are two genuine alternating physical four-cycles, in stored
orientations. Traverse the second and fourth rows backwards (swap
\(X,Y\) and \(A,B\), and negate \(t\)).
\[
\begin{array}{c|rrrr|rrrr}
 & \multicolumn{4}{c|}{C} & \multicolumn{4}{c}{C'}\\
1&54&32&76&82&43&1&12&41\\
2&19&32&53&48&13&1&31&27\\
3&19&56&57&16&13&6&22&7\\
4&54&56&38&29&43&6&58&64
\end{array}
\]
Both marked atoms are row 3 in stored orientation. Their exact first
chords are \(-168868\) and \(2002\), different integers with common
absolute \(q\)-colour \(2002\). Their companion scores share the
original colour \(2002-t\) modulo \(q\). The 24 actual positive roots,
48 signed cubic scores and 24 derivatives are injective and units
where applicable at both primes; there are eight distinct native
\(p\)-colours and each contour is internally \(q\)-rainbow.

The source branch sextics on the two marked rows have ascending
coefficients
\[
\begin{split}
 &[504,1428,2424,2183,1018,0,1498],\\
 &[994,2366,994,1783,1466,0,646].
\end{split}
\]
Their monic gcd at \(q\) is \(W-1321\); that value is not any actual
root, a critical base, zero, or virtual (the virtual discriminant
is \(116\bmod q\)). The sextics are coprime at the auxiliary
**verification** prime 101 with preserved degrees, certifying that
there is no exact common branch. The counting statement never
substitutes that auxiliary prime for either mark.
Ordering the six differences of the direction list
\((0,1,L,L+\alpha)\) by increasing larger index, the two normalized
gap lists at the real \(q\) are
\[
       (1,2243,2242,67,66,265),\qquad
       (1,1047,1046,2091,2090,1044).
\]
All fifteen corresponding ordinary-gap ratios differ.
This concerns fixed rolewise gap ratio matches; a rational affine
line chosen *after* seeing both modular shapes would not be a pre-q
forecast.

In each marked orientation, for every prefix length one through
four the discriminant of the opposite marked first edge meets the
entire reference prefix branch **superset** in precisely \(W-1321\).
The superset is computed by the same discriminant–resultant
pullback as in the [two-branch decoder](support-two-finite-branch-value-decoder.md#3-both-primes-and-all-true-q-weights-can-coexist-with-disjoint-contour-branch-palettes).
The finite regression also checks both-direction squarefree smooth
gates, all 32 reversed-prefix innovation tests, all leading
root-of-unity exclusions, and a closure nonidentity witness at
literal \(W_0=0\) for each cycle. Thus even a true common rational
branch on the independently tied original \(q\) and complete short
geometric contours does not force a second named branch or an
ordinary rolewise gap ratio.

This is an exact finite obstruction to those pairwise implications,
not a growing family or an estimate for dense weighted contours.
After the exact cut the residual same-branch event is genuinely
modular: the original \(q\) divides both the nonzero true score gap
and a nonzero branch resultant. No independence of those two
integer divisibilities has been established.
[Exact regression](../experiments/check_support_exact_single_branch_and_true_alias.js).
