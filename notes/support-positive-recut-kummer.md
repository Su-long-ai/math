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

## 5. Six large physical phase conductors, primitive also to their native shifts

The exponent in the actual support supply is much larger than the fan-size exponent. Let \(J(U,V)\) be the product of rational split primes where the class of \(\Gamma(U,V)\) has nonzero exponent. The analogous product outside any *fixed* prime support of a polynomial-height integer works as well. If \(J(U,V)\le R\), the number of possible classes is at most \(R M^{o(1)}\): choose the squarefree support of size at most \(R\), the two nonzero exponents at each split pair, and a bounded unit factor. The fixed exempted support, if any, costs \(M^{o(1)}\). By §3 the graph of actual pairs satisfying this condition has maximum degree \(R M^{o(1)}\) in either direction and at most \(nR M^{o(1)}\) edges.

For any actual positive pair set \(E\) of this size let \(G_E=\sum_{(U,V)\in E} e(\alpha(U^3+V^3))\). The actual nonzero binary score bound gives \(\|G_E\|_2^2\le M^{o(1)}|E|\) while \(\|G_E\|_\infty\le |E|\). Thus
\[
 \|G_E\|_4^4\le M^{o(1)}(nR)^3.
\]
Pair this with the remaining six genuine root phases by Hölder to bound its original octuple mass by \(T^{3/4}\|G_E\|_4\). When \(T\ge n^{5+\delta}\), taking \(R=n^{(2+\delta)/3-\xi}\) gives a fixed-power deletion for any fixed \(\xi>0\) with auxiliary divisor slack. Consequently every surviving genuine recut on the three faces has \(J>R\). This is not merely a subpower list for a single preselected top; it uses the original scalar energy of all source pairs. The fixed exempted support here cannot depend arbitrarily on the other unexposed roots of the face.

All removed overlaps in the following claim are **independent original counting cuts**. Besides the existing pairwise \((S_i,S_j)<n^\theta\), one may require each \((U_i,V_i)<n^\theta\) under affine maximization. Indeed for a common divisor \(m\mid U_i,V_i\), \(m\) is coprime to \(h\) and both raw roots lie in one residue class of pitch \(m\). If \(A_m\) is that actual root class, Hölder and the affine comparison bound the marked mass by
\[
 T\min(M,m)^{-\epsilon/4} (|A_m|/n)^{(5+\kappa)/4}.
\]
The sum over \(m\ge n^\theta\) is power-small since \(\sum_m |A_m|\le n M^{o(1)}\) by true nonzero root divisors, and the displayed exponent of the population ratio exceeds 1. Also \((S_i,u)=(S_i,S_i')<n^\theta\) because the two paired exact sums in a column differ by \(u\).

**Native-level overlap.** For any one true face and either of its recut sums \(S\) (one top and one moving root in a same-sign pair), its native level \(t\) satisfies \((S,t)<n^\theta\) after a power-small original deletion. Here \(t\) ranges over the original records, not a predetermined list.
For modulus \(m\), define \(W_m\) as the number of nonzero actual binary differences divisible by \(m\), and call \(m\) light if \(W_m\le n^{1+\tau}\), \(0<\tau<\delta\). In a light row every difference-score residue has \(O(n^{1+\tau})\) actual chords: Cauchy across score classes bounds it by \(n+W_m\). First reveal the two actual roots in \(S\) (\(n^2\)) and divisor-attach \(m\mid S\). Reveal one further top root (\(n\)). The other two top roots can be taken to be the two slots of an actual opposite-sign chord: reveal the unexposed partner of the top chord containing the given top root. The residue constraint \(t\equiv0\bmod m\) now prescribes a single light residue of that other top chord. Choose one more moving root (\(n\)) and complete with the remaining true binary score at divisor cost. A zero difference would repeat a frozen root. Thus the union of all light moduli costs \(n^{5+\tau+o(1)}\), before assigning any other label.

There are only \(n^{1-\tau+o(1)}\) heavy moduli because \(\sum_m W_m\le n^2M^{o(1)}\). For a single eligible heavy modulus use two complete additive character averages imposing \(S\equiv t\equiv0\bmod m\) inside the original integrated eighth count. After dropping phase conjugations for the upper bound, the four group directions \((t,S)\) are
\[
 (1,\pm1),\, (1,0),\, (0,\pm1),\, (0,0)
 \quad\hbox{with respective multiplicities}\quad 1,3,1,3.
\]
The sign \(\pm1\) depends only on whether the recut sum uses two positive or two negative slots. If \(A,B,C,D\) denote the four shifted absolute values of the original one-root sum, then
\[
 A B^3 C D^3 \le \tfrac12(A^2 B^2 D^4+B^4 C^2 D^2).
\]
In each term the three directions are affine-unimodular. Translate the main frequency by the fourth-power phase direction. The two other phase shifts are then independent averages modulo \(m\), giving the same positive upper \(\int |F_A|^4(n+U_m)^2\), where \(U_m\) is the phase of true nonzero opposite-sign chords divisible by \(m\). Since \(m\mid S\), admissible moduli are coprime to the affine slope \(h\) outside 2. At 2 the difference of two odd cubes has valuation \(v_2(X-Y)\); for \(v_2(h)=1\) a \(2^e\)-score cell thus has pitch \(2^{e-1}\), while for \(v_2(h)\ge2\) admissibility of the positive sum enforces \(e\le1\). In all cases the affine pitch and hence the opposite-score estimate of §2 apply to \(U_m\). Summing over heavy \(m\ge n^\theta\), the constant part is \(\ll n^{5-\tau+o(1)}\), the linear part \(\ll n^{5+o(1)}\) by nonzero true-chord divisor attachment, and the quadratic part is power-small by the same positive paired-divisor calculation (sum \(U_m^2\), then Cauchy against \(|F_A|^4\)). This proves the native-level overlap cut with no unconstrained modulus sum.

On an actual three-column row, each \(S_i\) belongs to the two visible faces using its column. Hence the latter cut controls overlaps with each of those **two incident** native levels; no claim for the nonincident third level is used. Define \(m_i\) from its actual squarefree \(J_i\) by deleting primes shared with another recut sum, with the raw \((U_i,V_i)\), or with the two incident native levels. The removed product is at most \(n^{8\theta}\), with the overlap with \(u\) already included by its paired sum. Thus each \(m_i\ge n^{(2+\delta)/3-\xi-8\theta}\); the six \(m_i\) are pairwise coprime, coprime to \(u\) and their own incident native levels, and their product exceeds \(n^{4+c\delta}\) for small \(\xi,\theta\) relative to \(\delta\). At every component prime \(\ell\mid m_i\), the actual two roots are units and their ratio is one of the two roots of \(R^2-R+1=0\) modulo \(\ell\), since \(\ell\mid N(U_i+\omega V_i)\). The ramification marks therefore have genuine two-root content and size. They divide the respective positive exact recut sums, not one common scalar, so the product bound is not by itself an impossibility or a small-divisor menu.

## 6. A bare six-fold CRT envelope has degree at least twelve

Here is a formal limitation on one possible use of the product bound. Work over \(K=\mathbb Q(\omega,\text{top})(u)\) with the true shift \(u\) a parameter. The generic three-column moving variety is the product of three affine curves
\[
 R_i=K[z_i,w_i]/(z_i^3-w_i^3-a_i+u),\qquad i=0,1,2 .
\]
The possible new conductor constraints on each factor are vanishing of
\[
 (w_i^2-x_i w_i+x_i^2),\qquad (z_i^2-y_i z_i+y_i^2),
\]
respectively. On the generic curve each polynomial cuts six reduced points: the fixing root has two analogues and the companion cubic gives three distinct possibilities. The two sets are disjoint, since simultaneous vanishing would give \(z_i^3=-y_i^3,\ w_i^3=-x_i^3\) and hence \(u=0\). Thus the reduced ideal of their union is generated by the product \(f_i\) of the two displayed quadratics (intersection of comaximal ideals).

For the full product, the reduced ideals of the three unions of cylinders are \(f_i R\), with \(R=R_0\otimes_K R_1\otimes_K R_2\). Their intersection is \(f_0 f_1 f_2 R\): over a field the three separate vector-space inclusions \((f_i)\subset R_i\) split, and the intersection of the three corresponding tensor subspaces is their tensor product. With total moving degree (the coefficients in \(K\), including \(u\), have degree zero), the associated graded ring is \(K[z_i,w_i]_{i=0}^2/(z_i^3-w_i^3)_{i=0}^2\). For example take any graded term order where the lead monomials \(z_i^3\) are pairwise relatively prime to verify this Gröbner assertion. The leading monomial of \(f_0f_1f_2\) is \(\prod_i z_i^2 w_i^2\), a nonzerodivisor in this graded ring: none of the \(z_i,w_i\) vanish identically on a component of the respective squarefree infinity cones, and tensoring over \(K\) preserves that injectivity. Hence every nonzero polynomial function vanishing identically on all six indicated divisor cylinders has moving degree at least 12. This is an obstruction only to *universal vanishing* as the way to make all six independently restricted primes divide one small score. It does not exclude arithmetic or inter-row constraints. The [fully frozen finite control](support-common-q-fermat-triangle.md#6-fully-frozen-common-prime-control-and-a-large-conductor-countertest) gives all six conductors of product exceeding the sixth power of the physical height on a single real surviving-for-these-tests row.

## 7. Superlogarithmically many jointly independent complete rows

The last selection in §4 can in fact use the pivot argument of [the squareclass shorter-word lemma](truncated-squareclass-span-and-superlog-rank.md), in characteristic three. The group \(K^\times/K^{\times3}\) has coordinates in \(\mathbb F_3\) given by its unit direction and the prime-ideal valuations modulo 3 in the Euclidean Eisenstein order. A class coming from any word in the twelve generators of *one* potential actual row has a representative of polynomial height, because that word has bounded arity. Its total prime-ideal support is thus at most \(D\ll\log M/\log\log M\); at most two prime ideals over any rational prime can contribute. This height fact concerns a possible new word, not an arbitrary long old word.

For any rank-\(r\) old span, select \(r\) pivot coordinates such that projection to them is injective on that span. The number of its classes with at most \(D\) nonzero coordinates is at most
\[
    \sum_{j\le D}\binom rj 2^j.
\]
If \(r\le(\log M)^{1+\zeta}\) this is \(M^{O(\zeta)+o(1)}\), with the constant in \(O(\zeta)\) depending only on the fixed height exponent. In considering a first dependence modulo the old span, only these short old words can equal the bounded-arity new word. Each such class permits subpower choices on its own prime support, and the menu away from that support still costs \(n^{10\theta+o(1)}\), by §4. The mixed rational/anti-invariant word can be separated by taking \((1+\text{conjugation})/2\) and \((1-\text{conjugation})/2\) in \(\mathbb F_3\); at least one of its two partial words is nonzero on the new row, and the projected old class also has bounded height if it is actually attained. Thus the positive pairwise gcd argument applies to that part of the first dependence.

With \(\theta,\zeta>0\) sufficiently small relative to the surplus \(\gamma\) and the fixed polynomial height bound, the private \(n^\gamma\)-row bank therefore admits \(\gg(\log n)^{1+\zeta}\) complete rows with all \(12j\) exact classes jointly independent. No stronger across-row gcd assumption is used. This gives a superpolynomial Kummer degree; it still does not provide an effective small-prime Frobenius distribution at the actual selected \(q\mid u\).
