# An anisotropic shared-chart count and a sufficient thin-cover benchmark

This links a **proved** thinner real coordinate box on the genuine
large-centroid degree-nine chart to an **explicit conjectural**
monodromy input for the remaining invariant genus-zero shape
quotients. No claim of that input or of the scalar eighth bound
is made. The quantitative threshold is appreciably weaker than
requiring a quadratic parameter cover.

## 1. A coefficient-uniform anisotropic count on a chart

Consider such a genuine score chart with the usual
polynomial-height rational model, all actual physical coordinates
bounded by \(CM\). Suppose the actual integer coordinates in one
role among \(s,z,t\) range in an interval of length \(B\ge1\),
and the function in that role has pole order \(d\in\{6,8,9\}\).
Then the whole supplied chart contributes at most
\[
                      O_\eta(M^\eta(1+B^{1/d}))
\]
actual integral affine triples in that box. A finite number of
singular affine points can be included directly.

Here one may subtract an integer origin from the thin coordinate
without changing its pole order. The
[exact pole semigroup](sheared-degree-nine-pole-semigroup-and-adjoint-inversion.md)
lets one choose, for each sufficiently high pole weight \(k\)
in a run of \(h\) such weights, a monomial in the physical
coordinates made from \(O(1)\) other factors and the thin
coordinate to exponent \(k/d+O(1)\). To see this, for each
residue modulo \(d\) fix one bounded semigroup representative
using the other physical coordinates and translate by powers
of the thin one. The chosen monomials have distinct pole
orders, and their archimedean evaluation determinant has size
at most
\[
                    B^{h^2/(2d)} M^{O(h)}
\]
for fixed \(h\). The largest pole among them is \(h+O(1)\).

Choose an auxiliary prime \(p\asymp B^{1/d}M^{\epsilon}\)
outside the bounded-complexity polynomial-height denominators,
leading coefficients and Weierstrass discriminant of the
chosen ordinary normalization model. Such a prime exists for
any fixed \(\epsilon>0\), by the prime bound and the number
of prime divisors of a polynomial-height integer. This is
an auxiliary counting prime, not a true native mark.
All nonsingular actual integral affine points lift to
the integral affine normalization there: if the normalization
point reduced to the pole, the physical function of pole
nine, with unit leading coefficient and integral lower
coefficients, would have negative valuation. On the good
normalization, there are \(O(p)\) residue points. On one
smooth residue disk the integral evaluation determinant
in the chosen monomials is divisible by \(p^{h(h-1)/2}\):
expand in a smooth integral local parameter whose argument
has depth at least one, and use distinct powers in the
Cauchy--Binet determinant expansion. For large fixed \(h\)
this beats the archimedean bound by the factor
\(M^{\epsilon h^2/2-O(h)}\).
A nonzero combination therefore vanishes at the whole
actual disk; its pole bound allows at most \(h+O(1)\) zeros.
The \(O(p)\) disks prove the assertion.

The polynomial-height assumption is not a small coefficient
condition. It follows in the usual actual finite-incidence
subclass by bounded elimination. In this specific pole pattern
one can normalize the short Weierstrass coordinates by the
leading ratios
\[
 \operatorname{lc}(z)/\operatorname{lc}(s)=-3,\qquad
 \operatorname{lc}(t)/\operatorname{lc}(s)=6
\]
in the respective true pole weights. The leading cubic score
relationship writes the original ratios as \(-3u^2,6u^3\)
for one rational \(u\ne0\), so this scaling is rational.
Short elliptic models with fixed origin differ by such
rational scalings; the finite marked incidence now determines
a fixed-size quotient of models, so elimination controls
the normalized coefficients at polynomial height. No small
height of the elliptic modulus is used in the point count.

## 2. Leading coefficient bounds force a thinner \(z\) range

Write the true affine section \(\Phi=\alpha s^3+\Phi_2(s,z,t)\)
with \(\deg\Phi_2\le2\). Suppose
\(H(\Phi_2)/|\alpha|\ll M^\lambda\), where \(H\) here is the
ordinary archimedean maximum coefficient size. Actual points
on it satisfy
\[
                  |s|\ll M^{(2+\lambda)/3}.
\]
If \(|L|\gg M^{3-\delta}\) and
\(3-\delta>2+(2+\lambda)/3\) with fixed margin, the true score
\[
                   4z^3+s(3t^2+s^2)=4L
\]
puts \(z\) within \(O(M^{2/3+(\lambda+2\delta)/3})\) of the
real cube root of \(L\). Indeed the score error is
\(O(M^{2+(2+\lambda)/3})=o(|L|)\), so the real cubing
derivative on the relevant segment is
\(\gg M^{2-2\delta/3}\). This handles either sign of \(L\).
The pole-eight \(z\) function and §1 then give a partner
exponent
\[
                       \gamma=\frac1{12}
                                      +\frac{\lambda+2\delta}{24}.
\]
A true prime mark attaches from the nonzero original gap
after the actual pair of endpoints is chosen.

## 3. A sufficient many-anchor sieve condition

For one invariant genus-zero quotient left in the
[shape quotient cut](pure-elliptic-shape-quotient-cubeclass-cut.md),
consider its actual projected plane incidence. A rational
chart gives a rational parameter point over the projected
true \([X:Y:Z]\). Let \(U(x,y)\) be the set of ordinary
integers \(z\) for which the two exposed actual roots \(x,y\)
admit such a rational shape over \([x:y:z]\).

For some fixed integer \(k\ge2\), impose the following
**unproved cover hypothesis**. Outside a fixed-degree proper
exception in the \(2k\) anchor coordinates
\((x_i,y_i)\), the integers in
\(\bigcap_{i=1}^k U(x_i,y_i)\) occupy at most
\(a p+O(\sqrt p)\) residue classes modulo every prime outside
the divisors of one nonzero polynomial-height integer
depending on the anchor tuple. Here \(0<a<1\) and the
constants are fixed. One way this would follow is if the
projected one-variable covers in the third root really have
product geometric monodromy with a fixed-point-prime-field
fraction at most \(a\), and this is retained at their
controlled good specialization primes. Generic dominance
or geometric dimension alone does not prove that hypothesis.

The larger sieve gives
\(\left|\bigcap_i U(x_i,y_i)\cap[-CM,CM]\right|
  \ll_\eta M^{a+\eta}\) at each allowed anchor tuple.
To see the numerical exponent, if a set occupies \(\nu(p)\)
classes, total log-prime divisibility over its distinct
differences is at most \(|S|(|S|-1)\log(2CM)\), and
Cauchy at each prime gives at least
\((|S|^2/\nu(p)-|S|)\log p\).
Taking primes up to \(M^{a+\epsilon}\) makes the denominator
\(\sum_p\log p/\nu(p)-\log(2CM)\) positive of order
\(\epsilon\log M\) by Mertens; the \(O(\sqrt p)\) size
error is summable in this comparison. Omitting factors of
one polynomial-height integer loses only \(O(\log\log M)\)
in \(\sum\log p/p\) (split primes below and above \(O(\log M)\)).
This proves the stated exponent after rescaling \(\epsilon\).

Let \(d(z)\) count eligible anchor pairs for the actual
third root \(z\), with each input role of size at most \(n\).
The allowed anchor \(k\)-tuples give \(O_\eta(M^\eta n^{2k}M^a)\)
to \(\sum_z d(z)^k\). The fixed-degree exceptional
\(k\)-tuples contribute \(O(n^{2k-1}\cdot n)\) by the product
root bound. Hence Hölder gives
\[
        \#\{\text{first triples}\}
              \ll_\eta M^\eta n^{3-1/k} M^{a/k}.
\]
At \(n\asymp M^{1/2}\) this saves
\(M^{(1/2-a)/k}\) over \(n^3\).
Thus the actual partner family is paid if
\(\gamma<(1/2-a)/k\), with \(\gamma\) from §2.

For example take \(k=4\). For four independent symmetric
monodromy groups of order type \(S_m\), \(m\ge4\),
the largest fraction of elements with a fixed point is
\(19/30\) (from the alternating derangement sum, with
maximum at \(m=5\)). This would permit \(a=(19/30)^4\).
Then the strict numerical room for §2 is
\[
               \lambda+2\delta < \frac{4679}{135000}.
\]
This is only a concrete benchmark for certifying a projected
cover. In particular neither the required symmetric monodromy,
its independence across actual anchor specializations, nor
the thinner real box for all remaining scores has been proved.
The result supplies a route and a sharp enough exponent
on a specified real chart window, not a generic upper.
