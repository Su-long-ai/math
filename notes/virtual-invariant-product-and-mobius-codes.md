# Fixed products and all nondegenerate Möbius comparisons of actual virtual invariants

**A uniform two-endpoint arithmetic theorem.** Let \(J=J_d\) be the
normalized cubic [virtual score product](shared-virtual-chord-moduli.md)
at a fixed nonzero integer \(d\), with
\[
     J(h)=\frac{C(h)}{27h^3},\qquad \deg C=9,\quad C(0)=-d^3 .
\]
All input integers and rational coefficients have polynomial height in
\(M\). For supplied nonconstant rational-coefficient polynomials
\(P_1,P_2\) of fixed bounded degrees, and a supplied nonzero rational
\(b\), there are uniformly \(O_\eta(M^\eta)\) ordered integer pairs
\(a_1,a_2\ne0\) of polynomial height with
\[
                     P_1(J(a_1))P_2(J(a_2))=b.                 \tag{1}
\]
This is a bound for **one fixed product fibre**, not just the
multiplicative energy from the fixed-ratio result in the
[two-endpoint score-code note](two-endpoint-virtual-edge-and-score-codes.md).
Including repeated integers in (1) is harmless.

## 1. Split the two numerators arithmetically

Write \(r=\deg P_1>0\), \(s=\deg P_2>0\). Since the pole at zero and
the leading term at infinity are both nonzero, after fixed denominator
clearing we obtain
\[
      U(a_1)V(a_2)=B a_1^{3r}a_2^{3s},\qquad
      \deg U=9r,\quad\deg V=9s,\quad U(0)V(0)B\ne0,             \tag{2}
\]
where \(U,V\) have integer coefficients and \(B\) is a nonzero
rational of polynomial height. Include the primes of the reduced
numerator and denominator of \(B\), and those of \(U(0)V(0)\), in a
fixed exceptional support \(S\). These are the prime divisors of a
single nonzero polynomial-height integer.

At a prime \(p\notin S\), both \(a_1,a_2\) cannot be divisible by
\(p\), since then the two left factors are units but the right side
is not. If \(p\mid a_2\), \(V(a_2)\) is a unit and
\(v_p(U(a_1))=3s v_p(a_2)\); symmetrically with the two indices
reversed. If neither is divisible, the left factors are integral
and both are units by (2). Thus
\[
                  U(a_1)=\lambda a_2^{3s},\qquad
                  V(a_2)=\mu a_1^{3r},\qquad \lambda\mu=B        \tag{3}
\]
for nonzero rational \(\lambda,\mu\) supported only on \(S\).
Their numerators and denominators in lowest terms retain
polynomial height, **without** a bound on the individual
\(p\)-adic exponent inside \(S\).

There are uniformly \(M^{o(1)}\) such possibilities for these supported
rational numbers. For example the number of positive integers
\(u\le Y\le M^C\) supported on \(S\) is bounded, for each fixed
\(0<\alpha<1\), by
\[
 Y^\alpha\prod_{p\in S}(1-p^{-\alpha})^{-1}
     \le M^{C\alpha}\exp\big(O_\alpha((1+\log M)^{1-\alpha})\big)
     =M^{C\alpha+o(1)} .
\]
Sort the primes to bound their negative powers by the same sum
over consecutive integers and use \(|S|=O(\log M)\). Apply to
both numerator and denominator, count the two signs, and choose
\(\alpha\) in terms of the desired output exponent. This handles
large powers at the exceptional primes instead of treating them
as divisors of a fixed value without justification.

## 2. Only finitely many pairs at fixed coefficients

For fixed realizable \(\lambda,\mu\), the two polynomial equations
(3) have no common positive-dimensional component over \(\mathbb C\).
Indeed an irreducible affine curve in \(\mathbb C^2\) is unbounded;
along any unbounded sequence in a common component, (3) makes
both coordinates tend to infinity along a subsequence. The degrees
of the two genuine polynomials then give simultaneously
\[
               |a_2|^s\asymp |a_1|^{3r},\qquad
               |a_1|^r\asymp |a_2|^{3s},
\]
a contradiction as the first coordinate tends to infinity. The
constants here are allowed to depend on the fixed pair \(\lambda,\mu\)
and polynomial coefficients; only **existence of an unbounded
sequence** is tested. By affine Bézout there are at most
\(\max(9r,3s)\max(9s,3r)\) isolated complex pairs. Combine with the subpower menus to prove (1).

A supplied zero product is a different statement: it can admit
an entire row or column, since it merely fixes a root of one
coordinate polynomial. It must not be combined with the nonzero
product estimate.

## 3. Möbius comparisons and the true coefficient budget

For supplied \(\alpha,\beta,\gamma,\delta_0\in\mathbb Q\) with
\(\alpha\delta_0-\beta\gamma\ne0\), the off-diagonal exact comparison
\[
                  J(a_1)=\frac{\alpha J(a_2)+\beta}
                                   {\gamma J(a_2)+\delta_0}
\]
(with denominator nonzero) has at most \(M^\eta\) ordered integer
pairs. If \(\gamma=0\), this is the previously proved affine comparison
using the pole and leading monomials, with the identity diagonal
\(a_1=a_2\) removed when necessary. For \(\gamma\ne0\), it is equivalent
on its domain to the particular **nonzero** product
\[
             (\gamma J(a_1)-\alpha)(\gamma J(a_2)+\delta_0)
                        =\beta\gamma-\alpha\delta_0 ,
\]
covered by (1). Thus even the comparisons that send the pole to a
finite value are controlled, with no large-gcd assumption.

The labels may depend on an already supplied exact \(p,d\) or
fully locked colour, not on either unknown endpoint of the
comparison. A list of \(L\) such comparisons has total off-diagonal
degree at most \(M^\eta L\) in both endpoint weights. By the existing
ordinary-horizontal square bound this gives \(M^\eta L n^5\)
when summed in the \(p,d\)-only paired projection and \(M^\eta L n^4\)
in the fully locked comparison; the two different lower budgets
are not interchangeable. A fixed-size actual rate or product
menu is therefore a genuine at-scale cut. Neither the true
\(D,L\) congruence contacts nor the two marked endpoint congruences
supply such an exact menu automatically.

[Exact small checks](../experiments/virtual_invariant_product_checks.py)
verify the normalized Möbius equation and the valuation split
for finite polynomial-height data. They do not substitute for the
uniform norm or Bézout arguments.
