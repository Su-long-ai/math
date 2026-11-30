# Whole-defect squareclasses for a general depressed cubic

**Proved arithmetic bound; conditional transfer, not a proof of the residual.**
For the pure cube the elementary [whole-defect lemma](both-open-whole-defect-squareclass.md)
already gives a divisor-sized fibre for every level, even if its pure cubic field
has large 2-torsion. The following is an extension to nonzero depressed linear
term, not an improvement to that pure-cube bound.

For the actual integer polynomial \(f(x)=x^3+kx\), put
\(F_d(X)=X^3+4kX-4d\). Assume \(d\ne0\), all heights polynomial in \(M\),
and a true block with \(H=u+v\) and \(N=-HF_d(H)/3\ne0\).
The same identities as for pure cubes hold after subtracting \(kH\) from the
observed \(d\); in particular \(N\) is integral and the same two marked
primes see nonzero squares on the retained both-open blocks.
For a supplied signed squarefree class \(e\), write \(N=e z^2\).
Set \(h_d=1\) if \(F_d\) is reducible over the rationals, and otherwise let
\(h_d=|\mathrm{Cl}(\mathcal O_{K_d})[2]|\), the order of the 2-torsion
subgroup in the ordinary ideal class group of \(K_d=\mathbb Q(\alpha)\),
where \(F_d(\alpha)=0\). Then
\[
 \#\{H:\ -HF_d(H)=3ez^2\ne0,\ |H|\le M^{O(1)}\}
 \ll_\eta M^\eta h_d.
\]
A class not attained by a polynomial-height integer \(N\) contributes zero.

## Proof

Since \(\gcd(H,F_d(H))=\gcd(H,4d)\) in absolute value, the signed
squarefree parts of \(H=a r^2\) and \(F_d(H)=b t^2\) are supported on
the primes dividing \(6de\). Indeed the valuation away from these primes
cannot be positive in both factors, while its sum in their product is even.
There are \(M^{o(1)}\) choices for \(a,b\), including signs.

In the reducible case take a simple rational zero \(\alpha\), which is a
nonzero integer. Such a zero exists even for a repeated-root depressed
cubic: a repeated irrational root would have a repeated conjugate, whereas
a rational triple root forces \(d=0\). In the irreducible case fix an
algebraic integer root in its cubic field. In both cases work in
\(K=\mathbb Q(\alpha)\) and use the integral identity
\[
 F_d(H)=(H-\alpha)(H^2+\alpha H+\alpha^2+4k).
\]
A prime ideal dividing both factors divides \(3\alpha^2+4k=F'_d(\alpha)\ne0\).
Let \(S\) comprise the prime ideals over rational primes dividing
\(6de\operatorname{Norm}_{K/\mathbb Q}(F'_d(\alpha))\). This nonzero
integer has polynomial height because all conjugates of \(\alpha\) do. The
number of these ideals is \(O(\omega(|6de\operatorname{Norm}(F'_d(\alpha))|))=
o(\log M)\), since the degree is bounded. This formula also covers the
repeated-root reducible case, in which the full discriminant would be zero.
Outside \(S\), every valuation of \(H-\alpha\) is even: at a prime ideal
which divides it, the complementary factor is a unit and the valuation of
\(F_d(H)=bt^2\) is even. In particular the argument is in \(K\) itself,
not deduced after a potentially ramified base change.

There are at most \(2^{|S|}\,|\mathcal O_K^\times/
(\mathcal O_K^\times)^2|\,|\mathrm{Cl}(\mathcal O_K)[2]|\) possible
classes \(c=[H-\alpha]\in K^\times/K^{\times2}\). To see this, record
the valuation parities on \(S\); the kernel consists of elements with
every valuation even. For such an element \(w\), write \((w)=\mathfrak a^2\)
as fractional ideals. The map to \([\mathfrak a]\in\mathrm{Cl}(\mathcal O_K)[2]\)
has kernel represented by units up to squares. The unit factor is bounded
absolutely by the degree and Dirichlet's unit theorem. This costs
\(M^{o(1)}h_d\), with the rational class group trivial.

Fix \(a,c\) and choose any representative of \(c\). No bound on that
representative's height or the field discriminant is needed. The field
\(L=K(\sqrt a,\sqrt c)\) has degree at most 12. It contains both
\(\sqrt H\) and \(\sqrt{H-\alpha}\), which are algebraic integers regardless
of the chosen square roots. Consequently the integers
\[
 X=\sqrt H+\sqrt{H-\alpha},\qquad Y=\sqrt H-\sqrt{H-\alpha}
\]
obey \(XY=\alpha\ne0\). For every embedding both absolute values are
\(O(M^{C})\) for a fixed height exponent \(C\).
The integral ideal \((X)\) divides \((\alpha)\); there are \(M^{o(1)}\)
ideal-divisor choices uniformly, since its absolute norm is polynomial-height,
and at most 12 primes lie above each rational prime. For a fixed such
ideal, two generating candidates differ by a unit. All the logs of the
absolute values of the conjugates of any candidate \(X\) are \(O(\log M)\)
in modulus: the upper bound is explicit, and the lower follows from the
nonzero integral absolute norm and the other conjugates' upper bounds.
The archimedean logarithms of their ratios are thus in a box of this width.
For completeness, non-torsion algebraic units of degree at most 12 have
a positive, degree-uniform lower bound on their absolute logarithmic height:
Northcott finiteness at height at most one and Kronecker's theorem suffice.
Thus distinct log vectors of such units in a single \(L\) are uniformly
separated in sup norm. Packing in the bounded ambient dimension, and
counting the degree-bounded roots of unity, gives \(O((1+\log M)^{12})\)
possible generators. Each \(X\) determines \(Y=\alpha/X\) and
\(H=(X+Y)^2/4\). Summing proves the bound. For \(k=0\), use the earlier
inhomogeneous binary norm over the rationals instead of this torsion loss.

## Precisely what the estimate transfers

In the [paired mean](paired-both-open-four-exclusive-primes.md) let
\(B_p(d,H)\) count true marked blocks and \(K_{p,d,e}\) their class
profile. The crossed labels are summed before squaring. Cauchy in each
class, followed by disjointness of the classes for a given \(H\), gives
\[
 \sum_{p,d,e} K_{p,d,e}^2
 \ll_\eta M^\eta \sum_{p,d} h_d\sum_H B_p(d,H)^2.
\]
The same calculation works inside one full fixed colour; it does not
change the normalization of either mean. Thus, on levels with
\(h_d\le n^\lambda\), the equal-class paired sector costs
\(O_\eta(M^\eta n^{5+\lambda})\) by the unweighted joint energy bound.
This is negligible versus the \((p,d)\)-only lower
\(T/(P^2(\log n)^{O(1)})\) for \(T\ge n^{5+\delta}\), \(P=n^a\) and
\(\lambda<\delta-2a\) with fixed slack. Equivalently in the full-colour
extraction, if the equal-\(H\) squared fraction is at most \(\rho\), the
maximum single-class fraction there is \(O_\eta(M^\eta\sqrt{h_d\rho})\).

[Bhargava–Hanke–Shankar](https://arxiv.org/abs/2010.15744) study means
over height-ordered families of monogenized cubic fields. A further thin
family in [Shankar–Siad–Swaminathan](https://doi.org/10.1112/plms.70039)
fixes the leading and constant coefficients of binary cubics while the
two middle coefficients vary. Here the linear coefficient \(4k\) is fixed
and the constant term varies, the chosen order need not be maximal, and
the required weights are the actual joint-energy weights of an arbitrary
input \(A\). Neither result supplies the displayed weighted bound. The
general pointwise [Bhargava et al. bound](https://arxiv.org/abs/1701.02458)
has a fixed positive discriminant exponent rather than a divisor-size
loss. No missing mean or pointwise subpower bound is being assumed.
