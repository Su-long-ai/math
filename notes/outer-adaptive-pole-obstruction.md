# Whole-outer-block gcd transfer and an adaptive pole obstruction

This extends the [primitive denominator reduction](true-center-quotient-primitive-denominator.md),
including to mixed coefficient functions of the actual score and
outer center. It gives fifth-scale cuts for a new class of selectors,
not a proof that a selector holds generically.

Use the same affine-family extremal record and notation:
\(T\ge M^\epsilon n^5\), two actual re-paired first chords
with original true lengths \(u_0,v_0\), and the **entire actual**
outer four-root block \(\mathcal O\), comprised of the two
other actual opposite-sign chords. The exact score of either
block is \(d_F\) in the primitive original scale. Let
\[
 \Gamma=\frac{N_0}{D u_0v_0},\qquad
 z=u_0v_0,\quad g_0=\gcd(|z|,N_0),\quad B_*=|z|/g_0.
\]
The reduced denominator \(B\) of \(\Gamma\) is a multiple
of \(B_*\) with \(B/B_*\mid |D|\). The earlier trims give
\(g_0\le M^{6\rho}\), \(\gcd(u_0,v_0)<M^\rho\) and
\(B_*\ge M^{2-8\rho}\) for any fixed small \(\rho>0\)
outside power-small mass.

## 1. Gcd transfer to an arbitrary nonzero outer label

Let \(L(\mathcal O)\) be any **one preselected** nonzero
integer label of polynomial height, depending in any way on
the complete ordered outer block alone. It may use the outer
sum \(d_F\), any other geometry of those four roots,
and the fixed entire input, but not the unexposed first block.
If one wants to restrict to some arbitrary subfamily where
the label is nonzero and specified, the statement is valid
on that subfamily; there is no default deletion of its zero
values. Then the subset with
\(\gcd(|u_0|,|L(\mathcal O)|)\ge G=M^\rho\)
has power-small mass on the above records.

For \(g\ge G\), let \(A_g(\alpha)\) be the true chord phase
sum with \(g\mid u_0\ne0\) and nonzero score, as in the
single-chord proof. Let \(C_g(\alpha)\) be the phase sum
of outer blocks with \(L(\mathcal O)
e0\) and \(g\mid L(\mathcal O)\)
and exponent their true signed score. The fourth
unmarked actual chord contributes
\(\lvert F_A(\alpha)\rvert^2\). By exact positive expansion
and then Cauchy over \(g,\alpha\), the actual mixed total is
bounded by
\[
 \sum_{g\ge G}\int A_g |F_A|^2\overline{C_g}
 \ \le\
       \left(\sum_g\int |A_g|^2|F_A|^4\right)^{1/2}
       \left(\sum_g\int |C_g|^2\right)^{1/2}.              \tag{1}
\]
This uses the unmarked **single** chord on the same side
as \(u_0\), so the second factor now handles a two-chord
label, not just a single pair. The first factor squared
is \(\ll M^\eta(TG^{-\epsilon/6}+n^2\sqrt T)\) as in the
old exact shared-score gcd trim. For the second, expand
\(\lvert C_g\rvert^2\). Each ordered pair of actual outer
blocks of equal score contributes at most divisor-many
\(g\)'s by the nonzero integer label of either block.
Thus it is \(\ll M^\eta T\), with arbitrary actual edge
weights allowed as long as they are bounded by one.
Equation (1) is
\(\ll M^\eta(TG^{-\epsilon/12}+nT^{3/4})=o(T)\)
with a fixed power margin. Apply again for \(v_0\).
No arbitrary three-chord label, and no label using
a spot from the first tested chord, is justified by this
calculation.

For example a leading coefficient \(L(\mathcal O)\)
supplied from the whole other block may depend jointly
on \(d_F,H\), without the separate-factor hypothesis
needed in the single-chord proof. Equation (3) of the
[primitive denominator note](true-center-quotient-primitive-denominator.md)
then holds with this more general outer label.

## 2. Arbitrarily adaptive polynomial images of a rational label

At each completely exposed actual outer block, supply two
rational functions with polynomial-height coefficients:

* \(P_{\mathcal O}(X)\) has a pole at infinity of fixed
  positive order \(j\). It can be any bounded-degree rational
  quotient with numerator degree minus denominator degree \(j\).
* \(Q_{\mathcal O}(Y)\) is a polynomial of fixed degree \(m\ge2\)
  with \(\gcd(j,m)=1\).

No separation of these coefficient functions inside the
outer block is imposed. The marked condition is that some
actual rational \(y\), of even unbounded height, gives
\[
                 P_{\mathcal O}(\Gamma)=Q_{\mathcal O}(y)
 \tag{2}
\]
as defined rational values. This includes a prescribed
\(m\)-th power class for \(P_{\mathcal O}(\Gamma)\) in
which the class itself is supplied by \(\mathcal O\),
by taking \(Q_{\mathcal O}(Y)=c_{\mathcal O}Y^m\).
On the specified primitive branch and after the mixed gcd
deletion of §1 for one external label, the actual marked
eighth total is
\[
                         \ll M^{(6m+6)\rho+\eta} n^5 .    \tag{3}
\]
For a given \(\epsilon\) choose \(\rho,\eta\) sufficiently
small. Thus in an extremal argument (2) cannot cover
a nonnegligible fraction of an excess. For an arbitrary
input, (3) is still valid as a branch estimate wherever
the stated gcd restrictions hold instead of being supplied
by an extremal argument.

**Proof.** For each \(\mathcal O\) let the one known
integer label \(L(\mathcal O)\ne0\) be the product of
\(|D|\), the denominators of the rational coefficients
of the given polynomials and numerator/denominator of
\(P_{\mathcal O}\), and the nonzero leading numerators.
The degrees are bounded, so \(L\) has polynomial height.
Including content factors or additional fixed constants
does not affect the reasoning. After §1,
\(\gcd(B_*,L(\mathcal O))\le M^{2\rho}\).

At any prime \(p\mid B_*\) with \(p\nmid L(\mathcal O)\),
put \(b=v_p(B_*)=v_p(B)>0\). Since the input \(\Gamma\)
has \(p\)-valuation \(-b\), the polynomial leading term is
the unique term of least valuation in both sides of the
rational quotient defining \(P_{\mathcal O}\).
It follows that \(v_p(P_{\mathcal O}(\Gamma))=-jb<0\).
On the right of (2), \(v_p(y)\) must be negative, so again
the leading term dominates and \(v_p(Q_{\mathcal O}(y))=
m v_p(y)\). Thus \(m\mid jb\), hence \(m\mid b\).
No height or Diophantine integrality assumption on \(y\)
has entered.

The \(m\)-free part of \(B_*\) is therefore supported on
the primes of \(\gcd(B_*,L(\mathcal O))\) and is at most
\(M^{2(m-1)\rho}\). Since \(|u_0v_0|=g_0 B_*\)
and \(g_0\le M^{6\rho}\), the \(m\)-free part of
\(|u_0v_0|\) is at most \(M^{(2m+4)\rho}\).
The \(m\)-free part of either individual actual ordinary
length is at most \(M^{(3m+3)\rho}\): at primes not shared
by the lengths its valuation is read from the product,
and the remaining contribution is bounded by
\(\operatorname{rad}(\gcd(u_0,v_0))^{m-1}\).
These are **numerical smallness bounds independent of
\(\mathcal O\)**, not a sum over one label per outer block.

In each one prescribed \(m\)-free signed class, the actual
ordered root-gap graph has \(O(M^\eta n^{3/2})\) edges.
For two different first endpoints \(x,x'\) sharing \(y\)
in a fixed signed class \(a\), combine
\(x-y=a b^m,\ x'-y=a c^m\).
The nonzero fixed \(x-x'\) is divisible by \(a(b-c)\)
and \(b-c\) fixes a polynomial of degree \(m-1\) in \(c\);
the common-neighbour degree is divisor-sized.
Cauchy on the graph degrees gives the stated edge bound.
Signs cost a constant. Apply this actual graph bound
independently to \(u_0,v_0\), with the bounded lists of
numerical \(m\)-free representatives, to get
\(O(M^{(6m+6)\rho+\eta}n^3)\) actual first blocks.
At the known exact score the outer partner cap is
\(O(M^\eta n^2)\). This proves (3).

The hypothesis on pole orders is genuine: if
\(P_{\mathcal O}(X)=X^m\) and \(Q_{\mathcal O}(Y)=Y^m\),
then (2) can hold identically, giving no class restriction.
A fixed-degree rational \(Q\) with all pole orders multiples
of \(m\) has the same implication at good primes, if one
also omits the numerator/denominator resultant and
squarefree-factor discriminants in the nonzero outer label \(L\). At a finite good pole the denominator factor
lifts to its simple \(p\)-adic zero before raising to
its prescribed pole multiplicity. Away from a finite
pole or infinity its value cannot have negative valuation.
The polynomial version above already includes all stated
class and polynomial-image applications.

## 3. A bounded-degree algebraic-curve version

The same pole argument is not limited to separated polynomials.
For each outer block give a nonzero bounded-degree polynomial
\[
             \Phi_{\mathcal O}(X,Y)=\sum_{(i,j)\in E} c_{ij}X^iY^j
\]
with rational polynomial-height coefficients, nonzero on its
specified support \(E\). In the nonzero rational \(y\) mark
\(\Phi_{\mathcal O}(\Gamma,y)=0\), require the following
uniform combinatorial condition on each supplied support:
for every rational \(t\) at which the maximum of \(i-tj\)
on \(E\) is nonunique, \(t\) in lowest terms has denominator
divisible by \(m\). If there are no such \(t\), no point with
a good denominator prime is possible. This is a condition
on the supporting edges in the direction with positive first
coordinate, not a claim that every algebraic curve passes it.

Use all coefficient numerators and denominators in the product
\(L(\mathcal O)\) from §1. At a good prime of \(B_*\) put
\(b=v_p(B_*)>0\), \(a=v_p(y)\). A zero sum requires its least
valuation to be attained at least twice, so the maximum of
\(i-(a/b)j\) on \(E\) is nonunique. The support hypothesis
implies \(m\mid b/\gcd(|a|,b)\), and hence \(m\mid b\).
Thus the proof of (3) applies without change. This includes
(2), but also some equations involving both variables jointly.
For instance \(X^a+X^bY^m+Y^{2m}\), with \(0\le b<a\),
\(b>a/2\), and \(\gcd(a-b,m)=\gcd(b,m)=1\), has the two
relevant slopes \((b-a)/m\) and \(-b/m\) when written
as \(i-tj\), both with denominator \(m\).
Do not apply the bound to a zero \(y\) on a component on
which the curve vanishes identically, or to a curve allowing
a slope with denominator one.

**Remaining gap.** Neither the exact common cubic score
nor the forced large-prime relation with a true center
has yielded an outer-predictable opposite-degree pole
condition of this kind. This gives a larger cut to aim
for, without inferring a generic Selmer, square-class, or
rational-image constraint that the actual tuples do not
yet satisfy.

[Finite rational regression](../experiments/outer_adaptive_pole_checks.py) checks the exact denominator formulas, representative pole valuations and supporting slopes. It does not test the asymptotic extremal reduction.
