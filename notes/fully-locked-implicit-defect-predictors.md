# Fully locked implicit forecasts and the monic quotient resonance

**Proved.** In the true fully locked square at common
\((p,q,s,d)\), the entire sector in which the three-root
completion cubic has a rational root costs
\(O_\eta(M^\eta n^4)\), with **no prediction**.
Earlier-supplied genuine implicit horizontal forecasts
have the same scale with an extra menu factor \(J\). The
only possible positive-dimensional resonance is a composition
through the common score; its extra \(q\)-adic condition below
covers the case with nonzero lowest homogeneous part modulo \(q\). In
particular a supplied numeric whole-mark multiplier
\(N_2=cN_1\) admits this finer bound for a list of \(J\)
unit-denominator \(c\)'s and every normalized depressed
cubic. These are sufficient cuts, not an unrestricted
estimate of the coupled square.

Use the input, signs, notation, and original \(q,s\)-light
caps of [the fully locked polynomial cut](fully-locked-horizontal-polynomial-predictors.md):
\(f(X)=X^3+kX\), top \(u_i=x_i-x_i'\),
\(U_i=f(x_i)-f(x_i')\), bottom \(v_i=y_i'-y_i\),
\(H_i=u_i+v_i\), and
\(d=U_i+D_{v_i}(y_i)\) on the two blocks, with
\(q\mid u_i,\ s\mid v_i,\ p\mid x_i-y_i,y_i'-x_i'\).
Here \(D_v(y)=f(y+v)-f(y)\). The common retained
subset at each actual \(q,s\) has squared \(qs\) cells
injective, all four crossed scores nonzero, and
\(s\nmid u_i\) by openness. All variables and
coefficients have polynomial height; the four
roots of each block and the eight roots of the pair
are taken distinct. The growing \(q,s\) are both \(>3\).
For the exposed anchors put
\[
 G_0(V)=U_1+D_V(y_1),\qquad G(V)=G_0(V)-U_2.
\]
The true constraint is \(G(v_1)=D_{v_2}(y_2)\), hence
\(v_2\mid G(v_1)\). The polynomial \(G\) is monic
integral cubic.

## 1. A rational root of the completion cubic is a full-label defect

This improves the absolute \(n^5\) rational-root count
in [the cross-colour rational cut](global-horizontal-rational-predictors.md#2-integer-quotients-and-the-reverse-order-for-the-only-troublesome-exception).
There are no hypotheses on polynomial forecasts.

Fix \(q,s\); first choose a true first \(q\)-edge
in \(n B_q\) ways. There are only \(O(n)\) possible
second \(q\)-edges with \(U_2\equiv U_1\bmod s\),
even though \(u_2\bmod s\) is not yet supplied.
Indeed choose \(x_2\in A\) freely; then
\(f(x_2')\equiv f(x_2)-U_1\bmod s\) has at most
three ordinary residue roots (the cubic is monic),
and \(x_2'\equiv x_2\bmod q\).
Each of these actual \(qs\) cells has at most one
root in the common retained set.

If \(\Delta=U_2-U_1\ne0\) and \(G\) has a
rational root, it is an integer \(\zeta\) by
monicity. Thus \((y_1,y_1+\zeta)\) is an integer
pair giving the prescribed nonzero score \(\Delta\);
the second entry need not belong to \(A\). The gap
divides \(\Delta\), and fixing the gap leaves a
genuine quadratic in \(y_1\), giving divisor-many
integer \(y_1\)'s. The actual nonzero gap \(x_1-y_1\)
supplies \(p\) by divisors. Choose \(y_1'\) in its
true \(s\)-row in \(B_s\) ways, and then complete
the second nonzero bottom score by divisors.
Consequently this sector costs
\[
        M^\eta \sum_{q,s} (nB_q)\,n\, B_s
                      \ll_\eta M^\eta n^4 .
\]
For \(\Delta=0\), fix the first actual block then
complete the two second crossed chords by their
fixed nonzero scores, at \(M^\eta n^4/P\) on the
actual raw first-block budget. This proves the
claim including the zero-root case. In particular
every reducible monic \(G\) can be excluded at
the finer normalization, not just the coarser
\(p,d\)-only normalization.

## 2. Implicit forecasts not composed through the common score

After the first three actual anchors
\((x_1,x_1',y_1)\) and actual labels \((p,q,s)\)
are known, supply a list of \(J\) irreducible
\(L(V,H)\in\mathbb Q[V,H]\) depending on both
variables, of fixed degree and polynomial height.
This list may not use the second top edge
or the first unexposed \(y_1'\). Keep the exact
prediction \(L(v_1,H_2)=0\). Normalize the rational
coefficients by a common denominator; require
that \(L(0,W)\) in this integral presentation
is **not** the zero polynomial modulo \(s\).

Call \(L\) composed if in \(\mathbb Q(H)[V]\)
it belongs to \(\mathbb Q(H)[G_0(V)]\), or
equivalently is a nonzero scalar depending only
on \(H\) times such a polynomial. The following
argument covers every noncomposed forecast.

Since \(v_1,v_2\equiv0\bmod s\), a true \(u_2\)
is among the boundedly many roots of
\(L(0,W)\bmod s\). It is a unit. From \(U_2\equiv
U_1\bmod s\), the depressed-cube centred identity
then fixes at most two ordinary \(s\)-residue
pairs for \(x_2,x_2'\), as in the polynomial cut.
Therefore the second actual top edge has
\(O(B_s)\) choices at fixed first three anchors.

If \(G(V)\) and \(L(V,u_2)\) are coprime, clear
coefficients and use the ordinary nonzero
resultant: true \(v_2\) divides both \(G(v_1)\)
and \(L(v_1,u_2)\), the latter by the prediction
and \(H_2=u_2+v_2\). After choosing \(v_2\) by
divisors, \(L(V,u_2+v_2)\) has boundedly many
roots: it cannot vanish identically in \(V\)
at a rational \(H\) unless \(H-(u_2+v_2)\)
is a factor, contrary to irreducibility and
dependence on both variables. Recover the
actual \(y_1'\) and the two other bottom roots
from the nonzero quadratic score. Hence per
first three anchors and forecast this
nonresonant branch costs \(M^\eta B_s\)
including the choice of the second top edge.

Remove the reducible \(G\) sector using §1.
For irreducible \(G\) the remaining resonance
is
\[
                 G_0(V)-U_2 \ \mid\ L(V,u_2).
\]
For a **noncomposed** \(L\) there are only
boundedly many algebraic pairs \((U,u)\)
with \(G_0(V)-U\mid L(V,u)\). To prove this,
their algebraic set is defined by the three
remainder coefficients of monic division by
\(G_0(V)-U\) in \(\mathbb Q[U,u][V]\).
Each fixed \(u\) gives finitely many \(U\)'s
unless \(L(V,u)\) is identically zero; the
latter is impossible even for algebraic \(u\),
since irreducibility over \(\mathbb Q\) would
then force the minimal polynomial of \(u\)
to divide \(L\) as a pure \(H\)-factor. Indeed
if all of its rational coefficient polynomials
in \(H\) vanish at algebraic \(u\), they are all
divisible by that minimal polynomial.

A positive-dimensional resonance component
therefore dominates the \(u\)-line. At generic
\(u\), over \(\overline{\mathbb Q(u)}\), it supplies
one cubic fibre \(G_0(V)-U\) dividing \(L(V,u)\).
The latter is irreducible over \(\mathbb Q(u)\)
by Gauss and separable in characteristic zero.
The supplied fibre must contain three different
roots, since it divides the separable polynomial.
Galois acts transitively on the roots of
\(L(V,u)\) and preserves \(G_0\). Consequently
every root belongs to a full three-root
\(G_0\)-fibre contained in \(L(V,u)\), by
transporting the supplied fibre to a fibre
through that root. Distinct fibres are disjoint;
their values are Galois-stable as a set.
The product of \(G_0(V)-U\) over those values,
times the leading coefficient in \(V\), is
\(L(V,u)\) over \(\mathbb Q(u)\). This is exactly
a composition, contradicted. This proof does
not say the resonance is finite for composed
forecasts; e.g. \(L(V,H)=H-G_0(V)\).

The resonance set for noncomposed \(L\) is
therefore zero-dimensional; its cardinality
is bounded in terms of degrees by the three
fixed polynomial remainder equations. Its
actual second \(q\)-edge has divisor-many
possibilities (each allowed nonzero \(U_2\)
is fixed) or just boundedly many with both
\(u_2,U_2\) fixed. Instead spend the \(B_s\)
factor on choosing \(y_1'\) in its true row,
then complete the second nonzero bottom score
by divisors. This closes resonance at the
same \(M^\eta B_s\) cost.

There are \(nB_q\) initial true \(q\)-edges
and \(n\) choices of \(y_1\) per \(q,s\).
The nonzero \(x_1-y_1\) gap gives divisor-many
\(p\)'s before the forecast list is supplied.
Summing all colours, the bound is
\(O_\eta(M^\eta J n^4)\). If instead a
composed forecast is of the explicit polynomial
type, [the earlier theorem](fully-locked-horizontal-polynomial-predictors.md)
may handle it by a different completion
argument; this lemma does not assume all such
composed cases are closed.

## 3. Composed forecasts with a nonzero lowest form at the actual q

A composed forecast can be written
\[
                  L(V,H)=\Psi(G_0(V),H)
\]
with \(\Psi(D,H)\in\mathbb Q[D,H]\), not just with
rational functions of \(H\) as coefficients. This
follows by comparing highest \(V\)-coefficients
successively: \(G_0\) is monic in \(V\), so each
coefficient of a power of \(G_0\) is an integral
polynomial combination of coefficients of \(L,G_0\)
after clearing the original rational denominators.
In particular the degree and polynomial-height
bounds remain fixed.

Use the same \(s\)-transport assumption
\(L(0,W)\not\equiv0\bmod s\). In addition, for
an integral normalization of the composed equation
\(\Psi(D,H)\) let \(m\) be the least total degree
of a nonzero monomial and require its homogeneous
part of degree \(m\) to remain nonzero modulo the
actual \(q\). This must be checked on the chosen
forecast; primitive integral coefficients alone do
not imply it for every \(q\).

A resonant pair must satisfy \(\Psi(U_2,u_2)=0\),
since reduction modulo the monic \(G=G_0-U_2\)
substitutes \(G_0=U_2\). Write the exact true
integer top cofactor
\[
       Q_2=U_2/u_2,\qquad 4Q_2=u_2^2+3S_2^2+4k .
\]
As polynomials, factor
\[
   \Psi(uQ,u)=u^m\big(\Psi_m(Q,1)+u\,R(Q,u)\big),
\]
where \(\Psi_m\) is its lowest homogeneous part.
Since real \(u_2\ne0\) and \(q\mid u_2\), this
forces \(\Psi_m(Q_2,1)=0\bmod q\).
The polynomial \(\Psi_m(Q,1)\) is nonzero
modulo \(q\): it has exactly one coefficient per
possible power of \(Q\) from the homogeneous
form. Hence there are only boundedly many
\(Q_2\bmod q\), or no solutions if it is
constant nonzero. As \(q>3\) and \(u_2\equiv0\),
there are only boundedly many \(S_2\bmod q\)
and hence one of boundedly many **ordinary q rows**
for each top endpoint. The already known boundedly
many \(s\)-residue pairs for the two top endpoints
from §2 give at most boundedly many actual top
edges by the original squared-qs-cell injection.
Now spend \(B_s\) on the first bottom mate
rather than the second top edge. Thus the
composed resonance also obeys the same
\(M^\eta J n^4\) total in the stated good
\(q\) case. This is a two-axis use of the
*actual integer cofactor*, not a formal
polynomial model of the score.

If the lowest form is zero modulo \(q\),
the first terms in its \(q\)-adic expansion
can involve the unknown unit part of the
actual \(u_2\); this proof does not turn that
case into the same bounded set of rows.
For a common coefficient menu independent
of the chosen prime and of the tuple, the
bad prime set is contained in the divisors
of the corresponding fixed nonzero contents.
Do not treat a union over arbitrarily adaptive
forecast coefficients as such a common bad set.

## 4. Numeric whole-defect multipliers at the finer normalization

For all \(k\), write the whole marks without the
common factor \(1/3\):
\[
        N_i=H_i(4d-H_i^3-4kH_i).
\]
Supply from the first three anchors and labels
any list of \(J\) nonzero polynomial-height
rational \(c\)'s with denominator prime to \(s\).
Keep \(N_2=cN_1\). The \(O_\eta(M^\eta J n^4)\)
bound holds **for the full comparison**,
not just its noncomposed factors.

The implicit polynomial at \(V=v_1,H=H_2\) is
\[
 {\cal L}(V,H)=H(4G_0(V)-H^3-4kH)
          -c(u_1+V)\big(4G_0(V)-(u_1+V)^3-4k(u_1+V)\big).
\]
At \(V=0\) it has \(H^4\) coefficient \(-1\),
which is a unit at \(s\) after clearing the
denominator of \(c\). So the local top transport
gives \(O(B_s)\) second \(q\)-edges. For any
fixed \(H\), \({\cal L}(V,H)\) has \(V^4\)
coefficient \(-3c\ne0\), so a later specialization
at a true \(H_2=u_2+v_2\) is never identically
zero. Thus the coprime resultant step works
even without choosing irreducible factors.
Remove reducible \(G\) by §1.

For irreducible \(G\), resonance means it
divides \({\cal L}(V,u_2)\). Change variable
to \(H_1=u_1+V\) and put
\[
 a=y_1-u_1,\qquad C=U_1-f(y_1).
\]
The divisor in \(H_1\) is
\[
 H_1^3+3aH_1^2+(3a^2+k)H_1+a^3+ka+C-U_2.
\]
Modulo it, the implicit equation reduces to
\[
 c H_1^4+4kcH_1^2-4cU_2H_1
           +u_2(4U_2-u_2^3-4k u_2).
\]
Hence resonance requires that the last
display equals \(c(H_1-3a)\) times the
displayed divisor: the quotient is fixed
by the top two coefficients. Comparing the
quadratic and linear coefficients yields
\[
              k=-2a^2,\qquad
              3U_2=8a^3+2ka-C .
\]
In particular the **nonzero** \(U_2\) is
pinned independently of the unexposed top
edge. Choose its actual divisor-many top
pairs, then spend \(B_s\) on the first bottom
mate and finish at the fixed second score
as earlier. The constant-coefficient equality
can only remove solutions. This covers all
resonance, including the possibility of a
composed factor of the original quartic.
The finite root table is not an assumption
about ranks of moving elliptic curves.

Compare both new cuts to
\(T/(P^2QS(\log n)^{O(1)})\) as in the
[earlier internal-colour pruning](fully-locked-horizontal-polynomial-predictors.md#3-total-budget-and-internal-diversity).
They are negligible for
\(J\le n^{1+\delta-2a-b-b'-\xi}\) in its
strict range. No \(J\)-size list of arbitrary
ratios is inferred, and equality of
squareclasses allows an unsupplied square
multiplier. Nor is a noncomposed implicit
forecast forced on the generic remainder.
