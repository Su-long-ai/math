# Homogeneous moving square discriminants on true complementary scores

**Proved fifth-scale receiver, not a supplier.** A fixed nontrivial rational-square condition in the normalized score \(t/z\) of an actual dyad costs fifth scale on the full true equality stock and fourth scale on a typical balanced old binary match. The total score \(z\) varies across the true words. Unlike a general level-dependent polynomial \(D_z(t)\), the dependence on \(z\) is **homogeneous of fixed rational shape**, which gives a multiplicative convolution rather than an arbitrary matrix.

Let \(A\subset[1,M]\), \(|A|=n\), \(M\le n^{C_0}\); the degree-three integer polynomial \(f\) is fixed. As usual \(L=n^{o(1)}\) absorbs divisor/polylog factors. Negate \(f\) and remove a bounded number of roots if necessary so that, after depression and subtraction of the fixed central constant, the normalized cube score \(g(x)=x^3+\kappa x\) of each actual transformed root \(x=3aX+b\) is positive and all true binary scores are noncentral. The bounded exceptional root set supplies at most \(O(n^3)\) ordered owners and at most \(Ln^5\) original octets regarding these owners. Work with two actual dyads of an owner and their two true positive integer scores \(t,s\); the actual total is \(z=t+s\). If the old mark is taken on a different fixed binary pair, denote it separately by \(u\), with \(u(P)\equiv u(Q)\bmod p\); no computation below replaces that mark or the physical angle. Write \(B(t)\) for the true number of ordered dyads at binary score \(t\); then \(\|B\|_1=n^2\), \(\|B\|_2^2=T_4\ll Ln^2\), and \(B(t)\le L\). One true \(z\) has at most \(Ln^2\) ordered owners.

Fix a nonzero rational function \(D_0\) of bounded degree and polynomial-height coefficients *independent of the particular actual true level and of the test primes*. Test the genuine event \(D_0(t/z)\) is a rational square (exclude poles). Here a common fixed rational shape is essential; for example \(D_0(t/z)\) covers a fixed homogeneous polynomial discriminant in \(t,z\) after clearing an even power of \(z\), not an arbitrary \(D_z\) chosen anew for each \(z\).

## 1. Ratio character norm and the square sieve

Put \(r=t/s\). After substituting \(t/z=r/(1+r)\), write the resulting rational function as \(A_0(r)/B_0(r)\) in coprime integer numerator and denominator. At any real nonzero actual values, a rational quotient is a square if and only if its integer numerator-denominator product is a square. Set \(G(r)=A_0(r)B_0(r)\). Clearing denominators by a sufficiently large **even** power of \(s\) gives a polynomial-height integer homogeneous reading \(G_*(t,s)\) with the same square event. One may multiply by \(t^2(t+s)^2\) and an extra even power of \(s\) to make the field character zero when \(t=0,s=0\) or \(t+s=0\) modulo an auxiliary prime. At the actual positive integers these factors do not change the square test. Actual zeros or poles of the original rational function involve only bounded-many fixed \(t/s\) values, hence only \(Ln^2\) actual owners: choose the first actual dyad, which fixes its true score \(t\), and then \(s\) and its true second dyad up to \(L\) choices.

First suppose that \(G(r)\) has an odd-multiplicity nonzero geometric root, so it is not a constant times a monomial times a square over the algebraic closure. The bad auxiliary primes can be removed at divisor cost using its bounded-degree discriminants, leading coefficients and pairwise factor resultants, all of polynomial height. At a good prime \(\ell\) the character kernel on the two residues
\[
           K_\ell(t,s)=\chi_\ell\bigl(G(t/s)\bigr)
\]
on \((\mathbb F_\ell^\times)^2\) has operator norm \(O_D(\sqrt\ell)\) with counting measure (extend by zero at coordinate zero). Indeed it is multiplicative convolution: for each multiplicative character \(\rho\) its eigenvalue is the sum \(\sum_{r\in\mathbb F_\ell^\times}\chi_\ell(G(r))\overline{\rho(r)}\), omitting \(r=-1\) as above with at most a unit error. The multiplicative Weil bound is \(O_D(\sqrt\ell)\) for **every** \(\rho\); a nonzero finite odd-multiplicity root guarantees the combined character has nontrivial local exponent at a place other than \(0,\infty\). This remains uniform for varying \(\rho\) because the conductor is controlled by the number of distinct zero/pole places, not the order of the character. See [Weil's classical character bound in this standard form](https://doi.org/10.1073/pnas.34.5.204) or the [multiplicative character formulation, Schmidt, *Equations over Finite Fields*, Ch. II](https://doi.org/10.1007/BFb0080437).

Take independent distinct primes \(\ell_1,\ell_2\asymp n\) in a bank of size \(N\asymp n/\log n\) (these are **auxiliary** square-sieve primes, not the native mark). CRT tensors the two kernels, giving norm \(O_D(\sqrt{\ell_1\ell_2})=O_D(n)\). For \(m=\ell_1\ell_2\), let \(B_m(a)\) be the genuine dyad occurrence count with true score \(a\bmod m\). The absolute off-diagonal character contribution is at most \(O_D(n)\|B_m\|_2^2\), since it is the true product of two binary score distributions \(B_m\) applied to this kernel. On averaging the two primes,
\[
  \mathbb E_{\ell_1\ne\ell_2}\|B_{\ell_1\ell_2}\|_2^2
        \ll L(n^2+n^4/N^2)\ll Ln^2 .
\]
True equal integer binary scores cost \(T_4\), and any nonzero physical score difference has just divisor-many eligible pairs of distinct prime divisors. This does not assume residues with no collisions or independent uniform lifts.

For any actual nonzero square reading \(G_*(t,s)\), its quadratic characters over the good auxiliary prime bank sum to \(N-O(L)\), because that polynomial-height integer is divisible by at most \(L\) primes there. Squaring the prime sum, summing all physical ordered owners, and expanding therefore gives at most
\[
   O\left(n^4/N+
      \mathbb E_{\ell_1\ne\ell_2}
       \left|\sum_{t,s} B(t)B(s)
         \chi_{\ell_1}(G_*(t,s))\chi_{\ell_2}(G_*(t,s))\right|\right)
      \ll_D Ln^3
\]
qualifying true owners. This is the usual square-sieve inequality; no randomness in the actual words is assumed.

## 2. The monomial-character exception is an exact norm

If no such odd nonzero root exists, \(G(r)=C r^e R(r)^2\) over \(\mathbb Q\) with \(C\in\mathbb Q^\times\). Away from the bounded zero/pole set, if \(e\) is even the square event is either impossible or a tautology, according to the square class of \(C\). No bound is claimed in the tautological case (a purported discriminant condition of that type contains no information).

If \(e\) is odd and \(C<0\), positive \(t,s\) make the condition impossible. Otherwise the condition is \(C t/s\) square. Let \(k\) be the positive square-free part of \(C\) (use the square class of the product of a numerator and denominator). Exact positivity and the square condition imply
\[
 t=d\,k_1 a^2,\qquad s=d\,k_2 b^2,\qquad
 k_1k_2=k,\quad \gcd(d,k)=1,\qquad
 z=d(k_1a^2+k_2b^2).
\]
Here \(d\) is the common square-free part away from \(k\); this follows by taking the parity of valuations prime by prime in \(kts\). Choose \(d,k_1,k_2\) by the actual divisors of \(z,k\). Each remaining equation is a definite binary norm of nonzero integer level and polynomial height. The uniform \(L\) bound follows by taking norm ideals in the corresponding imaginary quadratic maximal order, as before: the norm principal ideal has divisor-many possibilities and bounded units. Thus for each exact nonzero \(z\) there are only \(L\) *true owners* in this case after recovering both dyads by their actual exact scores. This even gives unconditional fourth-scale capture, rather than the fifth scale obtained in §1.

## 3. Same native signed comparison

Multiply the §1 owner bound \(Ln^3\) by the \(Ln^2\) cap on the number of actual complementary owners at any one exact total \(z\): the captured **unmarked** original octets cost \(Ln^5\). On the unweighted native ledger \(p\asymp n\) the averaged absolute deletion is \(Ln^4\): if \(u(P)\ne u(Q)\) in the integers, the true difference is divisible by divisor-many primes; if they are exactly equal, the original full two-binary equalities supply at most \(T_4^2\ll Ln^4\) even before the extra test. This native argument works with any original real signed phase because it deletes by absolute weight. Consequently a fixed rational homogeneous discriminant family of the stated kind cannot carry a positive power-preserving fraction of the original \(T/p\) book under \(T\ge n^{5+\delta}\). This is an upper bound for such a **supplied** arithmetic contour, not an argument that an arbitrary excess supplies one.

There is also an additive version with \(D_0(a t+b s)\) of fixed polynomial or rational shape and nonzero fixed integers \(a,b\): away from their prime divisors replace the same multiplicative convolution by ordinary convolution and Fourier modulation over the additive field; a nonconstant odd factor is sufficient for the Weil norm \(\ll_D\sqrt\ell\). A generic mixed bivariate polynomial can instead have a weaker \(q^{3/4}\) character norm and needs the coupled native Cauchy argument of the parallel PTE line. Neither version treats a fresh arbitrary polynomial chosen separately inside each actual old cell.
