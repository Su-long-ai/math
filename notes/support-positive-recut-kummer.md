# Primitive positive recuts force exact elliptic and phase Kummer freedom

**Proved on a positive affine pure-cube extremal source.** This upgrades the distinct-class trimming in [the common switched-prime triangle](support-common-q-fermat-triangle.md) to multiplicative independence of the actual phase inputs. The active pairwise gcd cut here is on *same-sign positive sums*, not merely on the already treated opposite-sign score gaps. There is still no conclusion about the values taken by these independent global Kummer classes at a particular designated switched prime.

## 1. The positive affine pure-cube model is legitimate

For a hypothetical power excess on pure cubes, use the [affine-height/hereditary maximization](support-primitive-rectangle-axes.md), but maximize over the affine pure-cube family only: scores \((h x+k)^3\), with \(h,k\) coprime integers and \(h\ne0\). This family is stable under the root affine changes used in the height comparison, up to multiplying the polynomial by a constant, which leaves exact scalar energy unchanged. Scores at the maximizing input may be taken of polynomial height. In fact, if any attained collision is not universal in the shift parameter, \(s=k/h\) is a rational root of
\[
   \Delta_3+3s\Delta_2+3s^2\Delta_1=0
\]
with integer coefficients of height \(O(M^3)\), so the rational-root theorem gives the required height. If all attained collisions are universal, \(s=0\) is an alternative maximizer. Finitely many possible attained energy integers ensure existence of the maximum at each finite initial height. The starting power excess and the trivial \(O(n^7)\) count make \(M\le n^{O(1)}\) at the selected source. Separating by the sign of \(h x+k\) and using Minkowski selects one set with comparable energy and size, as in the affine-maximizer proof. Reflect the score if necessary so every physical depressed root \(X=h x+k\) is positive.

Write \(T\) for its exact eighth moment, \(n\) for its size, and \(\epsilon>0\) for the selected fixed height exponent. In particular the same source inherits the bound for every actual subset \(C\) in a root AP of index span at most \(L\):
\[
   E_8(C)\ll T(L/M)^\epsilon (|C|/n)^{5+\kappa}.
\]
Here the AP pertains to the untransformed coordinate \(x\), and the score on it is still affine pure cube. Lower-bound and transfer statements used on the source must of course be proved for this source; this reduction does not turn an arbitrary non-pure extremizer into a pure-cube one.

## 2. The large paired divisor deletion for positive pair sums

Let \(W_m^+\) count the ordered true pairs with \(m\mid X^3+Y^3\), and let \(G_m^+(\alpha)\) be their score phase. All scores here are positive and have polynomial height, so
\[
    \sum_{m\ge1} W_m^+\ll_\eta M^\eta n^2 .
\]
For odd prime factors of \(m\) no prime dividing \(h\) is admissible, since mod such a prime both roots equal the unit \(k\), giving sum \(2k^3\). At prime powers where \(h\) is invertible, the [coarse cubic pitch](extremal-affine-long-primitive-reduction.md#3-all-shared-vertical-divisors-including-critical-primes) puts each score residue in \(3^{\omega(m)}\) actual progressions of pitch at least \(m^{1/3}\), using the corresponding component.

At the possible nonunit prime \(2\), \(h\) is even and \(k\) odd. Then \(v_2(X^3+Y^3)=v_2(X+Y)\). If \(4\mid h\), the valuation is exactly 1, so the 2-component loses at most a bounded factor. If \(v_2(h)=1\) and \(2^e\mid m\), the constraint is exactly
\[
    (h/2)(x+y)+k\equiv0\bmod 2^{e-1}.
\]
Group by \(x\bmod 2^{e-1}\), pairing it with the additive complementary residue, and combine by CRT with the odd-component score groups. Thus in all cases \(G_m^+\) is the sum of \(S_{H_\gamma} S_{H_{\iota(\gamma)}}\) over a genuine partition of original roots and a complementary involution \(\iota\). Each group lies in \(M^{o(1)}\) progressions of pitch \(Q\gg m^{1/3}\); the possibly discarded fixed 2-factor only changes constants. This treats even the exceptional affine translation at 2 without enlarging a single class by \(m\).

Put \(a_\gamma=\sqrt{|H_\gamma||H_{\iota(\gamma)}|}\). Then \(\sum a_\gamma\le n\) by Cauchy and \(\sum a_\gamma^2=W_m^+\). Hölder of each pair of phases, the local affine-height bound, Minkowski over the subpower genuine AP cover and then over \(\gamma\), followed by \((\sum a_\gamma^{5/4})^4\le n^3W_m^+\), give
\[
 \|G_m^+\|_4^4
   \ll_\eta M^\eta (T/n^2)
        \min(M,m^{1/3})^{-\epsilon} W_m^+ .
\]
The extra hereditary exponent is harmless here since \(a_\gamma\le n\). For a given original octuple choose two disjoint recut pairs that lie each wholly on one side of its \(4+4\) equality. Mark it if both positive recut pair sums are divisible by some \(m\ge n^\theta\). Their combined subtotal in the original equality is represented by one of \((G_m^+)^2,G_m^+\overline{G_m^+}\), or the conjugate of the first. At a nonzero subtotal all witness \(m\)'s divide that exact subtotal, so divisor-Cauchy and Parseval pay only \(M^\eta\) before using the last fourth-norm bound and the sum of \(W_m^+\). At zero subtotal the two positive sums coincide, and the ordinary nonzero binary divisor bound pays \(O(M^\eta n^2)\) even after summing marks. Pairing against the last four actual roots by Cauchy proves power-negligible cost against \(T\) for every fixed \(\theta>0\) with sufficiently small auxiliary \(\eta\). This is the same weighted counting mechanism as the paired chord cut, now verified for true same-sign pair sums. The exact prescribed other face marks attach from nonzero true \(t,u\), so the resulting characteristic deletion transfers to the genuine third face as in the [triangular strip](support-triangular-strip-and-physical-gap-primitivity.md).

## 3. Uniform anchored count for the *exact cubic-character input*

Fix one positive physical root \(U\) and an exact cubeclass \(d\) in \(K^\times/K^{\times3}\), \(K=\mathbb Q(\omega)\), \(\omega^2+\omega+1=0\). Then
\[
   \Gamma(U,V)=\frac{U+\omega V}{U+\omega^2 V}\in d K^{\times3}
\]
allows \(O_\eta(M^\eta)\) integers \(V>0\) at polynomial height, uniformly in the anchor and the class. This is the exact algebraic input to the particular order-three finite-field character, unlike the rational norm \(S=U^3+V^3\).

To prove the bound, choose \(g=(U,V)\mid U\) at divisor cost and write the primitive Eisenstein integer \(L=U/g+\omega V/g\). The conjugates \(L,\bar L\) can share only the ramified prime above 3: subtracting gives \((\omega-\omega^2)V/g\), and primitivity excludes any other common prime. Inert primes cannot divide \(L\) since both rational coefficients would then be divisible. At 3 the valuation is at most 1: if \(3\mid (U+V)/g\), subtract \((1-\omega)V/g\) from \((U+V)/g\), using that its terms have distinct ramified valuations. For a split pair \(\pi,\bar\pi\), the class of \(L/\bar L\) prescribes its two opposite exponent residues mod 3. A nonzero residue gives at most two choices for which conjugate prime is used by \(L\) and the corresponding exponent in its cubefree part. If both residues vanish there is no nontrivial contribution to that cubefree part. The Eisenstein integers are Euclidean with six units. Thus the cubefree \(D\) in \(L=D(a+b\omega)^3\) has at most \(O(2^{\omega_{\rm split}(d)})=M^{o(1)}\) possibilities, including the bounded unit and ramified factors. If there is any solution, the fixed class has a representative from that solution of polynomial height, so its support is automatically admissible for this uniform divisor estimate. Only actual relevant \(D\)'s are kept, of polynomial height by \(N(D)\mid N(L)\); also \(a,b\) have polynomial height by the complex absolute value.

Now the coefficient of 1 in \(D(a+b\omega)^3\) is fixed at \(U/g\ne0\). This is a homogeneous integer binary cubic \(F_D(a,b)\) with three distinct real zero lines: a nonzero real-linear functional of \(D z^3\) vanishes at three different real directions of \(z=a+b\omega\) modulo sign. Thus \(F_D\) has nonzero discriminant. If reducible over \(\mathbb Q\), an integral primitive linear factor divides \(U/g\); for each signed divisor the remaining quadratic on the corresponding affine line is nonconstant, since otherwise by homogeneity it would be proportional to the square of that linear form. This costs divisor-many points. If irreducible, write \(c=F_D(1,0)\ne0\) and let \(\xi\) be a root of \(F_D(X,1)\). Then \(c\xi\) is integral and
\[
     N_{\mathbb Q(\xi)/\mathbb Q}(ca-c\xi b)=c^2 U/g .
\]
There are divisor-many ideals of the fixed nonzero norm, uniformly. For a fixed ideal compare with one actual bounded-height generator. Its conjugates and their reciprocals are bounded by powers of \(M\) by the nonzero norm and the other conjugate upper bounds. The other generators differ by units whose logarithmic vectors are in an \(O(\log M)\) box. Distinct vectors of algebraic units of degree at most three have absolute positive spacing by Northcott on the quotient unit, so uniformly only a polylog number of vectors occur, each with bounded torsion multiplicity. This avoids any uncontrolled regulator or field discriminant constant. Finally the map \((a,b)\mapsto ca-c\xi b\) is injective since \(\xi\) is irrational. This proves the anchored bound for \(\Gamma\).

## 4. Exact independence on the same actual row

A genuine three-column row has six normalized recuts, one from each top-root/moving-root pair, with true positive scores \(S_j=U_j^3+V_j^3\) and \(\Gamma_j=\Gamma(U_j,V_j)\). The top roots \(U_j\) are fixed. By the actual three-face transfer, every two recut sums are from one true frozen face (including two sums in one column), so all their pairwise gcds are less than \(n^\theta\) after §2. No condition on gcds between two *different moving rows* is claimed.

Take any nonzero exponent vector \(e_j\in\{0,1,2\}\). If \(\prod_j S_j^{e_j}\) has a prescribed rational cubeclass \(d\), choose any \(i\) with \(e_i\ne0\). At a prime outside the support of \(d\), any nonzero cubefree exponent of \(S_i\) must be compensated by another \(S_j\). Therefore the part of that cubefree representative away from \(d\) divides \(\prod_{j\ne i}\gcd(S_i,S_j)^2\), hence is \(\le n^{10\theta}\). At primes in the fixed support of \(d\) there are at most three exponents each. For polynomial-height \(d\) this gives an \(n^{10\theta+o(1)}\) menu for the single actual class of \(S_i\), before seeing \(V_i\).

The analogous \(\Gamma\) assertion is stronger by a factor two in the exponent. The nontrivial valuations of its class are the split-prime antisymmetric valuations from §3, and the rational split prime underlying each such valuation divides \(N(U_i+\omega V_i)\), hence \(S_i\). In a relation \(\prod_j\Gamma_j^{e_j}\in d K^{\times3}\), a split prime outside the support of \(d\) and active for \(\Gamma_i\) must be shared by some other \(S_j\). Thus the product of those outside primes divides \(\prod_{j\ne i}\gcd(S_i,S_j)\le n^{5\theta}\). There are only subpower choices of the exponent/sign pattern on any one such product, and a bounded unit/ramified cost. The given support carries only \(3^{O(\omega(d))}=M^{o(1)}\) choices if \(d\) has polynomial height. Thus the class of a single actual \(\Gamma_i\) belongs to a menu of size \(n^{5\theta+o(1)}\).

For \(d=1\) these are global counting deletions, not a new supplied menu hypothesis. On a face containing the constrained role, expose four top roots (\(n^4\)), choose that moving root using its anchored binary norm bound (rational norm or §3), choose one other freely (\(n\)), and complete by the exact nonzero signed binary equation. Both marks attach by true \(t,u\ne0\). Thus each menu costs at most \(n^{5+10\theta+o(1)}\) (or \(n^{5+5\theta+o(1)}\) for \(\Gamma\)); choosing \(\theta\) with slack makes this negligible in a power excess with the original face transfer. A fixed nontrivial \(d\) allowed in the same count must be supplied before the constrained role from that face's own top data, not arbitrarily from the unexposed row. On a fixed private fan the menu may also depend on previous exposed rows, since the tops are then fixed and each moving root is private.

Consequently the six rational classes \(S_j\) and the six anti-invariant \(K\)-classes \(\Gamma_j\) in one retained actual row are each multiplicatively independent modulo cubes. They are collectively independent in \(K^\times/K^{\times3}\): complex conjugation acts by \(+1\) on rational classes and by \(-1\) on the norm-one classes, with distinct eigenspaces over \(\mathbb F_3\); a rational class cannot become a cube upon adjoining the quadratic field unless it already was a rational cube. In terms of the actual specified phase, for inert \(q\) this gives
\[
          \theta_q(B_i)=\chi_3\big(\Gamma(U_i,V_i)/\Gamma(U_i',V_i')\big)
\]
in three independent, exact Kummer directions before reducing to the chosen prime. It does **not** force any one of the three values at that prime to be nontrivial.

One can extract a growing jointly independent bank even without moving-to-moving gcd control. From \(n^\gamma\) genuinely private retained rows choose \(j\) rows greedily. The prior span has at most \(3^{12j}\) classes, each represented by a product of at most \(12j\) previous actual generators of polynomial height; its support has \(O(j\log M/\log\log M)\) rational primes. For a proposed relation of a new row modulo this span, §4 gives a menu of size \(n^{10\theta+O(j/\log\log n)+o(1)}\), and a prescribed actual class costs only subpower rows by anchored counting and true privacy. If \(\theta\) is small compared with \(\gamma\), one can choose \(j\gg_\gamma\log\log n\) rows so all their \(12j\) generators are jointly independent. This uses the growing height only in the stated support bound. It is an exact Kummer field degree gain, not an estimate of small-prime Chebotarev for those growing fields.

[Finite arithmetic regression](../experiments/support-positive-recut-kummer.py) tests the affine complement and 2-adic pitch, the separable cubic norm form and the individual prime-support implication on true positive pairs. The original global bridge still requires a quantitative mechanism relating the exact independent input classes to the selected inert \(q\mid u\), or another way to impose one nontrivial phase with positive scalar mass.
