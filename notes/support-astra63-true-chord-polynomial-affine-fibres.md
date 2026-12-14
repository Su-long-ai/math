# True chord-polynomial affine fibres cost only the fourth scale

**Proved on the original integer octets.** Fix a genuine integral cubic
\(f\) and \(A\subset[-M,M]\cap\mathbb Z\), \(|A|=n\). Pair the four
positive and four negative slots in any fixed way, and write
\(u_i=x_i-y_i\). Given four integral polynomials \(R_i\) of degrees
\(2\le\deg R_i\le D\) and coefficient heights \(\le (2M)^C\), any
nonzero rational coefficients \(a_i\), and any rational level \(c\),
\[
 \#\left\{(\mathbf x,\mathbf y)\in A^8:
 \sum_i[f(x_i)-f(y_i)]=0,\quad \sum_i a_iR_i(x_i-y_i)=c\right\}
 \ll_{f,D,C,\epsilon} (2M)^\epsilon n^4.                 \tag{1}
\]
More generally the zero score defect in (1) may be replaced by
\(\Delta(u_1,u_2,u_3,u_4)\), an arbitrary integer rule evaluated on
the four **true gaps before their midpoints are seen**. The same
bound holds for every such rule, with no regularity requirement.
A menu of at most \(J\) true defects for each gap vector costs a
factor \(J\), by ordering each menu and applying the rule bound.
No height bound on the rational \(a_i,c\) is needed. Either endpoint
may be pinned in each of \(s\) different prescribed chords. The
bound on each fixed anchor tuple is \(L n^{4-s/2}\), with
\(L\ll_\epsilon (2M)^\epsilon\). Consequently the polynomial row and
level can be chosen arbitrarily after those \(s\) true anchors, at
total cost \(L n^{4+s/2}\); in particular two anchors still cost at
most the fifth scale. The conditions here are **integer equalities**,
not just modular measurements.

This includes every **fixed true** cubic chord increment
\(U=\sum_i(x_i-y_i)^3\), in particular the pole direction \(U=0\).
No near-sixth input, raw spacing, residue injectivity, or amplitude
hypothesis is needed. The theorem does not supply a short early
list of true chord-polynomial levels for arbitrary excess and does
not close the unrestricted scalar eighth moment.

## 1. One fixing of the four actual gaps

Depress \(f(X)=aX^3+bX^2+c_1X+c_0\) using the injective integer
coordinate \(X'=3aX+b\):
\[
 27a^2 f(X)=(X')^3+\kappa X'+\beta,\qquad
 \kappa=9ac_1-3b^2.
\]
After multiplying each transformed \(R_i\) by a fixed power of
\(3a\), absorb that factor into its rational \(a_i\). Thus the letters
below may be the depressed letters and we write \(g(X)=X^3+\kappa X\).
Put \(z_i=x_i+y_i\). When the actual \(u_i\) is given, the choices for
the two actual letters in slot \(i\) are equivalent to a set of
\(m_i(u_i)\) integers \(z_i\), with \(|z_i|=O_f(M)\). This remains
true with either endpoint pinned. The original equality is
\[
 3\sum_i u_i z_i^2=-\sum_i (u_i^3+4\kappa u_i).          \tag{2}
\]
For a chosen defect rule, the right side just acquires
\(4\Delta(u_1,\dots,u_4)\) in depressed coordinates. Its size is
automatically \(M^{O_f(1)}\) whenever there is a credited word. The
proof below depends only on the right side being fixed once the
true gaps are fixed. Zero gaps contribute no terms to (2) and are
treated separately.
For any set \(I\) of two, three, or four nonzero gaps, we claim that
the number of choices of their \(z_i\)'s satisfying (2) is
\[
                              \ll L\prod_{i\in I}m_i(u_i)^{1/2}.
                                                               \tag{3}
\]
An empty letter set gives zero immediately.

The following elementary binary estimate is uniform in all the
coefficients that occur. For nonzero integers \(a_0,b_0,C_0\) of
polynomial height in \(M\), the equation
\(a_0 s^2+b_0 t^2=C_0\) has \(L\) solutions in the height box.
After multiplying by \(a_0\), count elements
\(a_0s+t\sqrt{-a_0b_0}\) of norm \(a_0C_0\). In a quadratic field,
their principal integral ideals have absolute norm \(|a_0C_0|\);
prime ideal factorization gives at most \(\tau(|a_0C_0|)^2\)
choices, uniformly in the field. Imaginary quadratic fields have
at most six units. In real quadratic fields the two embeddings of
the element are at most \(M^{O(1)}\) and their nonzero integral
norm is at least one in modulus; each unit orbit therefore meets
the box at most \(O(\log(2M))\) times, since a real quadratic unit
outside the roots of unity has a larger absolute embedding at
least \((1+\sqrt5)/2\). The split algebra is the usual integer
factorization into two factors of \(a_0C_0\). For \(C_0=0\) and
same-sign coefficients there is at most one solution. In the
opposite-sign case in any two designated sets of sizes \(m,m'\)
there are at most \(2\min(m,m')\), by taking a square root in either
coordinate.

* **Two active slots.** Apply the binary bound directly. The
  zero-residual split case obeys (3) by the minimum bound.
* **Three active slots.** Pin the coordinate having the smallest
  \(m_i\) and solve the other two by the binary bound. If they have
  opposite signs, a zero residual requires one of at most two
  pinned values because its coefficient in (2) is nonzero. That
  part costs at most four times the smaller of the two remaining
  sizes. Both counts are bounded by (3).
* **Four active slots, two coefficient signs of each kind.**
  Leave the two variables of one sign unpinned. Choose the fixed
  pair to have the smaller product of its two sizes, which is at
  most the geometric mean of all four sizes. The binary bound is
  definite in the free pair, including the zero residual.
* **Four active slots, other sign patterns.** Pin the two smallest
  sizes. If the unpinned coefficients have one sign the same
  argument applies. Otherwise the two pinned coefficients have
  the same sign. A zero residual for the unpinned binary form
  imposes a definite binary equation on the pinned pair, which
  has at most \(L\) choices, including its zero value. Each costs
  at most twice the smaller of the two unpinned sizes. The
  nonzero-residual branch again costs \(L\) times the product of
  the two smallest sizes.

This proves (3) with no positivity hypothesis on the original
letters or on either member of a chord. With one nonzero gap,
(2) has at most two \(z_i\)'s once \(u_i\) is fixed; its additional
polynomial reading fixes at most \(D\) values of \(u_i\). Four zero
gaps are just the literal pair diagonals.

## 2. Summing the active gaps without charging the rational height

For a nonzero-gap slot put
\[
 S_i(\theta)=\sum_{u\ne0}m_i(u)^{1/2}e(\theta R_i(u)).
\]
The degree and height hypotheses give
\[
 \int |S_i|^2\ll_D\sum_u m_i(u),\qquad
 \int |S_i|^4\ll L\Big(\sum_u m_i(u)\Big)^2.               \tag{4}
\]
For the fourth estimate, a nonzero difference
\(R_i(u)-R_i(v)=d\) first fixes a nonzero divisor \(u-v\) of \(d\).
For each such divisor \(h=u-v\), \(R_i(v+h)-R_i(v)\) is a polynomial of
degree \(\deg R_i-1\) in \(v\), with nonzero leading coefficient.
Thus each nonzero difference has \(L\) pairs. For difference zero,
each value of \(R_i\) has at most \(D\) preimages; use Cauchy on
these fibres. This also gives the quadratic estimate. The divisor
loss in (4) uses the height of \(R_i\), **not** the rational
coefficient multiplying it in the combined equation.

Fix the active slots \(I\) and move the zero-gap readings to the
right side. Clear all rational denominators in the combined
constraint (or get zero solutions if the new right side is not
integral). By (3), orthogonality, and Hölder, the active count is
\[
   L\!\int \prod_{i\in I}|S_i(k_i\theta)|\,d\theta
    \ \le\ L\prod_{i\in I}\Big(\sum_{u}m_i(u)\Big)^{1/2},   \tag{5}
\]
where the \(k_i\)'s are nonzero integers and multiplication by
each preserves Haar measure on the circle. This uses
\(\|S_i\|_{|I|}\), bounded by (4) and interpolation for
\(|I|=2,3,4\). The one-active and zero-active cases use §1 directly.
Each unpinned active chord has \(\sum m_i\le n^2\), each pinned
active chord has \(\sum m_i\le n\), and each inactive chord supplies
at most \(n\) or one choices respectively. If \(t\) of the \(s\)
pins are active, the total exponent is
\(4-s+t/2\le4-s/2\). Summing the finitely many patterns proves (1)
and the anchor assertion.

For comparison, in the original zero-score case one can permit
**zero** coefficients \(a_i\) in the unanchored claim at the weaker
absolute scale \(Ln^5\), if at least
one coefficient is nonzero. With one nonzero coefficient the raw
gap has \(O_D(1)\) options and there are at most \(n\) choices for
that chord, while the complementary six-score coefficient is at
most \(T_6\ll Ln^4\). With two, choose the first chord and then
the second gap with at most \(D\) choices; the second chord has
at most \(n\) lifts and the complementary four-score coefficient
is at most \(T_4\ll Ln^2\). With three nonzero coefficients use
(4) with weights \(m_i\) in place of their square roots and
\(\sum m_i^2\le n^3\); the resulting three-chord count is
\(Ln^{9/2}\). A nonzero complementary true score difference
has \(L\) realizations and a zero one comes from the scalar
sixth moment times \(O_f(n)\). Here \(T_4\) and these complementary
counts follow from the same genuine polynomial-difference divisor
argument, and \(T_6\le n^2T_4\).

## 3. Modular transfer, and what is not supplied

For the fixed integer \(U=\sum_i(x_i-y_i)^3\), let \(\Omega\)
be any nonempty stock of actual equal-score octets (or octets for one
fixed gap-dependent defect rule), possibly already marked at
one old prime, with nonnegative weights \(w_\omega\le1\), total
\(W\). For any bank of \(m\) auxiliary primes in \([P,2P]\) with
\(P\ge M^\eta\), \(\eta>0\) fixed, put
\(\nu_q(r)=W^{-1}\sum_{U(\omega)\equiv r\bmod q}w_\omega\). Then
\[
 \mathbb E_q\sum_r\nu_q(r)^2\ll
              (2M)^\epsilon n^4/W + O_\eta(1/m).           \tag{6}
\]
The true equal-\(U\) pairs cost the first term by (1); each nonzero
integer \(U-U'\) of height \(O(M^3)\) has \(O_\eta(1)\) bank
divisors. In particular the globally fixed modular pole \(U=0\bmod q\)
has bank-averaged weight \(Ln^4+O_\eta(W/m)\).
These assertions retain the old integer octets. They do not use
a new mod-\(q\) equality in place of (2) and do not transfer an
unweighted count relative to a smaller signed sum.

The additional secant direction on the true equal-score surface
needs both \(U\) and a mixed quadratic reading, as in the
[original two-read decoder](../checkpoints/original-two-true-secant-readings-fifth-scale-decoder.md).
A supplied native stock is not yet shown to concentrate on a short
list of true \(U\)'s, before or after giving a secant direction.
In particular (6) at an independent bank does not supply a
second saving at the **same** prime that already marked a stock.

[Finite regression](../experiments/astra63_true_chord_polynomial_fibres.py)
checks the exact quadratic identity, the sign cases and zero
residuals, gap-dependent exact defects, source anchoring, disparate
slot polynomials, and the
difference between the real and the modular readout in small actual
cubic alphabets. It is not the asymptotic proof.


## 4. No height, or even rationality, needed for the polynomial row

In (1) the whole exact equation may also use arbitrary **real**
coefficients provided its degree in each of the four individual
gaps is at least two and at most \(D\), with no mixed terms.
For a nonempty credited stock fix one of its gap tuples.
Subtract its vector of all single-slot powers \(u_i^j\)
(\(1\le j\le D\)) from each such vector in the stock.
These differences are integral of height \(M^{O_D(1)}\).
Their common nullspace has an integral spanning family of height
\(M^{O_D(1)}\) by bounded-order minors and clearing denominators.
For each slot choose a nonlinear coefficient of the original real
row that is nonzero. None of these four coordinate functionals
vanishes identically on the nullspace. A bounded integral
combination of the spanning vectors avoids the four zero
hyperplanes simultaneously (use a five-element grid for each
coefficient). It defines a new bounded-height integer equation,
using the fixed representative to set the level, that contains
the credited stock and retains a nonlinear term in every slot.
Now apply (1). This argument also works after fixing the specified
anchors; it is an exact inclusion, not a rounding of coefficients.

In the unanchored version one can also allow \(j\) genuinely linear
slots and \(b\) absent slots at cost
\(L n^{4+j/2+b}\), even for the gap-dependent defect.
For each fixed pattern of nonzero gaps continue to use (3).
Each active nonlinear slot contributes at most \(Ln\) by (4).
A linear one contributes at most \(n^{3/2}\) up to constants by
interpolating \(\|S_i\|_2\le n\), \(\|S_i\|_\infty\le n^2\)
to the fourth norm. An absent one contributes at most \(n^2\)
by \(\sum\sqrt{m_i}\le\sum m_i\). Each zero gap contributes \(n\);
the one-active-gap case also follows by the at-most-two midpoint
bound and either prescribing the gap by a nonconstant polynomial
or paying the \(n^2\) absent-slot cost. For real coefficients in
these patterns restrict the feature set in the preceding argument
to keep the absent terms absent and the linear terms linear.
In particular two genuine nonlinear and two linear slots,
or three nonlinear slots and a missing slot, still cost at most
the fifth scale.

Original proof and finite ledger:
[research snapshot](https://github.com/Su-long-ai/math/commit/15b8fa37b0b7a4ee217e5fefb7a21488c6336703).
