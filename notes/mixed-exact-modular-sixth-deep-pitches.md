# Exact primary phase in a modular sixth moment with deep prime-power pitches

The terminal population estimate in Wooley's congruencing proof can
be replaced by a true exact mixed sixth moment. At arbitrary actual
occupancy, this gives a target-scale estimate for a single deep
prime power or for a product of deep prime powers. It does **not**
settle a prescribed prime-square modulus with a general quadratic
auxiliary phase.

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|>0\), and let \(P\)
be an integral cubic (or a bounded-degree nonlinear polynomial)
of polynomial coefficient height in \(M\). Let \(Q\) be an integral
polynomial of bounded degree, possibly chosen after the modulus
\(g\) and actual independent anchors are fixed. Write
\[
 W(x)=P'(x)Q''(x)-P''(x)Q'(x).
\]
For each \(\eta>0\) there exists \(B_0(\eta)\) such that, if
\(g\le M^C\), \(p>2\) and \(b\ge B_0(\eta)\) for all \(p^b\Vert g\),
and every \(x\in A\) satisfies \((W(x),g)=1\), then
\[
 J_g(A):=\#\{\Delta P=0,\ \Delta Q\equiv0\bmod g\}
 \ll_{\eta,C} M^\eta(1+M/g)n^3.                         \tag{1}
\]
The difference \(\Delta\) is the sum on three actual \(A\)-roots
minus the sum on another three. All degrees and polynomial-height
exponents used for \(P\) are fixed in the implicit constants.
The coefficients of \(Q\) may be reduced modulo \(g\). A bounded
number of further original modular phases may be retained or
discarded, and any prescribed offsets for the original exact and
modular equations satisfy the same upper bound by Fourier
coefficient domination. Arbitrary prescribed signs in the six
actual slots are also permitted for this upper bound.

## One prime: keep both the original characters and the exact phase

Write \(J(A)\) for the zero-defect mixed moment with the exact \(P\)
phase and all original modular phases, including
\[
 \Delta P\equiv\Delta Q\equiv0\bmod p^b
\]
for the chosen prime. The first congruence is redundant but its
independent character is included. Any other original constraints,
including those at other primes, remain in \(J\).
Denote the full vector of original phases by \(\alpha\); it
contains a continuous exact \(P\)-coordinate and the two independent
normalized \(p^b\)-characters, plus the other characters. Write its
integral by \(\int_\alpha\), using normalized Haar measure in every
coordinate. For any actual subset \(A'\), let \(F_{A'}(\alpha)\)
be its corresponding phase polynomial. Then
\(J(A')=\int_\alpha |F_{A'}(\alpha)|^6\).

We prove the local inequality, with \(h=\lceil b/2\rceil\) and
\(A_r=A\cap(r+p^h\mathbb Z)\), \(m_r=|A_r|\):
\[
 \frac{J(A)}{n^3}
 \ll_{\zeta} p^{b\zeta}
  \sum_{\substack{r\bmod p^h\\m_r>0}}
  \frac{m_r}{n}\frac{J(A_r)}{m_r^3} ,
 \qquad b\ge B_0(\zeta).                               \tag{2}
\]
This is the weighted localization in the proof of
[Wooley, Theorem 11.1, (11.5)–(11.9), and Corollary 3.2](https://arxiv.org/pdf/1708.01220),
with the original characters kept on the right. The steps are as
follows.

Choose \(c=\lceil\tau b\rceil\) for a small fixed \(\tau>0\) and
first partition \(x\equiv\xi\bmod p^c\). Put \(A_\xi=A\cap
(\xi+p^c\mathbb Z)\), \(m_\xi=|A_\xi|\). By Cauchy followed by
Jensen (or Wooley's (11.5)),
\[
 \frac{J(A)}{n^3}
 \le p^{3c}\!\sum_{\xi:m_\xi>0}
       \frac{m_\xi}{n}
       \frac{\int_\alpha |F_{A_\xi}(\alpha)|^6}{m_\xi^3}.
 \tag{3}
\]
The estimate is pointwise in all characters before integration.

For an inhabited initial class put \(x=\xi+p^c y\).
The matrix with columns consisting of the first and second Taylor
coefficients of \((P,Q)\) at \(\xi\) has unit determinant modulo
\(p\) (up to the unit \(2\), its determinant is \(W(\xi)\)).
Take its inverse modulo \(p^b\) with integer entries. After applying
it to the two Taylor expansions with constants removed, we have
\[
 (P,Q)\text{ transformed at }\xi+p^c y
 \equiv \big(p^c\Psi_1(y),\,p^{2c}\Psi_2(y)\big)\pmod{p^b},
 \qquad \Psi_j(y)\equiv y^j\pmod{p^c}.
\]
Indeed the higher Taylor terms have factors at least \(p^{3c}\);
only the degree-one and degree-two Taylor terms need the matrix
inverse. Thus the original two congruences at \(p^b\) imply
\(\Delta\Psi_1=\Delta\Psi_2=0\bmod p^{b-2c}\).
Inserting an independent two-dimensional character \(\gamma\)
testing these latter conditions therefore does not change
\(\int_\alpha|F_{A_\xi}(\alpha)|^6\). This is an exact equality
after integration over the original characters, not an equality
at fixed \(\alpha\). It holds as well with all other original
conditions present.

For each fixed \(\alpha\), the inner \(\gamma\)-sum now has
coefficients of absolute value one on the actual \(\xi\)-cell
and zero otherwise, and \(p^c\)-spaced system \(\Psi\).
Wooley's Corollary 3.2 on these possibly complex coefficients,
with depth \(b-2c\) and final local depth
\(\lceil(b-2c)/2\rceil=h-c\), bounds its normalized mean by
\(O_\zeta(p^{b\zeta/2})\) times the normalized population-weighted
sum of these same means on cells modulo \(p^{h-c}\) in \(y\).
One fixes \(\tau\) sufficiently small compared with \(\zeta\);
the spacing \(c\) is a positive fixed fraction of \(b-2c\), and
all depth conditions hold for sufficiently large \(b\).
In original coordinates the final cells are exactly \(A_r\) as
in (2), and their weights within \(A_\xi\) are \(m_r/m_\xi\).

We next integrate over **all** original \(\alpha\). Each resulting
small-cell moment counts the original constraints and, additionally,
the transformed congruences detected by \(\gamma\). Orthogonality
and nonnegative indicator weights allow discarding **only those
extra transformed congruences**. The result on a cell of size \(m_r\)
is at most \(J(A_r)/m_r^3\); in particular neither original
\(p^b\)-congruence nor the continuous exact \(P\)-phase is lost.
Multiply by (3), absorb \(p^{3c}\) into \(p^{b\zeta/2}\) by first
choosing \(\tau\) small and then \(b\) large, and compose the
population weights to obtain (2).

## Iterate distinct primes and finish with the exact phase

Iterate (2) over the distinct primes of \(g\) with every original
phase retained, subdividing each inhabited cell independently.
One may reindex a current cell as \(x=r_0+d_0y\); for the next
prime \(p\), the previous pitch \(d_0\) is a unit, and the transformed
Wronskian is \(d_0^3 W(r_0+d_0y)\). Thus the same unit condition
holds and the terminal pitch is
\[
 D=\prod_{p^b\Vert g}p^{\lceil b/2\rceil}.
\]
Equivalently one can work with \(x\) throughout and use CRT at the
end. The resulting weights on the actual final \(D\)-cells are
their populations divided by \(n\). The product of constant factors
in (2) is \(M^{o(1)}\) since \(g\) has polynomial height and
\(\omega(g)=O(\log M/\log\log(3M))\). Also \(g^\zeta\le M^{C\zeta}\).

In a final cell \(x=r+D y\), let \(H_1=\Delta y\). For every
\(p^b\Vert g\) one has \(p^b\mid D^2\), so the retained original
congruences imply
\[
 D P'(r) H_1\equiv D Q'(r) H_1\equiv0\bmod p^b .
\]
At least one of \(P'(r),Q'(r)\) is a unit by the Wronskian hypothesis.
It follows that \(p^{\lfloor b/2\rfloor}\mid H_1\).
Consequently \(H_1\) is a multiple of \(g/D\) and has absolute
value \(O(M/D)\). There are \(O(1+M/g)\) possible exact values.
For each value, the two phases \(y\) and \(P(r+D y)\) are independent,
and the true exact mixed sixth moment (including prescribed
offsets) on the actual reindexed cell has at most
\(O_\eta(M^\eta m_r^3)\) lifts by the
[coefficient-uniform version of Wooley's exact theorem](uniform-moment-defect-plane.md#1-a-coefficient-uniform-weighted-sixth-moment-for-two-independent-phases).
The reindexed support has polynomial height, and the coefficients
of the nonlinear polynomial remain of polynomial height. If a
cell contains more than one actual root, one may choose its
representative \(r\) in \([1,M]\); a singleton is immediate.
Therefore the normalized terminal factor is at most
\(O_\eta(M^\eta(1+M/g))\), with no maximum population factor.
Use the population weights summing to one and reassign the
subpower exponents to prove (1).

For offsets and signed roles, expand the original integrals using
characters; the modulus of the integrand is \(|F_A|^6\) for any
prescribed choices of conjugated factors, and phase factors for the
offsets have absolute value one. Thus all signed offset counts are
bounded by the zero-defect balanced moment just estimated.

At critical size \(n\asymp\sqrt M\), this includes a modulus
\(p^b\asymp M\) with fixed \(b\) sufficiently large, even if each
terminal progression has many points. An eighth mixed moment
with the same constraints is at most \(n^2 J_g(A)\) by its trivial
supremum and hence is at the fifth-power scale for \(g\gtrsim M\).
The distinction from \(b=2\) is essential to this proof:
(2) uses \(b-2c\) sufficiently large for Corollary 3.2 and the
loss \(p^{3c}\) subpower relative to \(p^b\). A linear auxiliary
\(Q\bmod p^2\) modulo the exact primary phase, with unit linear
coefficient, is an elementary exception: the ordinary defect
has only \(O(1+M/p^2)\) lifts already before localization.
For a general moving genuinely quadratic \(Q\bmod p^2\), the
argument above supplies neither a fixed-modulus bound nor a way
to remove the Wronskian-singular branches.

## Moderate valuations and the complete fixed-form extremal cut

The same method permits a quantitative loss rather than requiring a unit at every retained root. For each \(p^b\Vert g\) suppose every actual retained root has \(v_p(W(x))\le w_p\le b/10\). Write \(R=\prod_{p^b\Vert g}p^{w_p}\). With the same depth assumption (enlarging \(B_0\) if necessary),
\[
 \boxed{\displaystyle
  J_g(A)\ll_{\eta,C} M^\eta R^3(1+MR^2/g)n^3 .}
\tag{4}
\]
The proof still permits other original modular and exact phases in the localization step. Only the original \(P\) exact and the original \(P,Q\bmod g\) phases are needed at the last step.

For a single prime write \(w=w_p\), and use \(c=w+\lceil\tau b\rceil\) in (3), where \(0<\tau\) is sufficiently small. In an occupied initial \(\xi\)-cell, the valuation \(v=v_p(W(\xi))\le w\) equals that at every actual root of the cell, since \(c>w\). Apply the **integer adjugate** of the Taylor matrix used above, rather than a possibly nonexistent inverse. Its determinant is \(p^v\) times a unit because \(p>2\). Normalize by an integer inverse of that unit modulo \(p^{b-v}\). The transformed first and second Taylor coefficients are now \(p^v\) times the identity modulo \(p^b\); all terms of higher order still have a factor \(p^{3c}\). Dividing the \(j\)th equation by \(p^{v+jc}\) gives \(\Psi_j(y)\equiv y^j\bmod p^{c-v}\), and the common available depth is \(b-v-2c\). This is a fixed positive fraction of \(b\), and \(c-v\ge\tau b\). Thus the same Corollary 3.2 applies, with the original phases retained as before.

In the original coordinate the last depth is \(h=c+\lceil(b-v-2c)/2\rceil=\lceil(b-v)/2\rceil\). It can vary with the initial cell, without affecting locality: each final cell genuinely refines its own initial cell. The cost \(p^{3c}\) from (3) becomes \(p^{3w+b\zeta}\) after the choice of \(\tau,B_0\); the same population weights \(m_r/n\) telescope. At later primes the previously imposed pitches are units, preserving all the valuations in question. This gives a terminal CRT partition of variable pitches \(D=\prod p^{h_p}\), with total loss \(M^\eta R^3\).

In one terminal class retain both original \(p^b\)-congruences, then reduce them to \(p^{b-v}\). Since \(2h\ge b-v\), their quadratic terms vanish at this smaller power. The first derivative of at least one of \(P,Q\) has valuation \(t\le v\): if both first derivatives were divisible by \(p^{v+1}\), their Wronskian would be too. Thus \(H_1=\Delta y\) has a \(p\)-power pitch of at least \(p^{\max(0,b-v-h-t)}\). Multiplying that pitch by the root pitch \(p^h\) yields at least \(p^{b-2w_p}\). By CRT the number of possible actual \(H_1\), whose range is \(O(M/D)\), is \(O(1+MR^2/g)\). Apply the same exact \((\Delta P,H_1)\) sixth estimate on this last cell and sum the normalized weights. This proves (4). It does not invoke a unit derivative on a genuinely singular cell.

**A fixed congruence is negligible on the affine extremal family, including singular roots.** In the setting of the [fifth-power extremal reduction](extremal-affine-long-primitive-reduction.md), fix one auxiliary \(Q\) of bounded degree and polynomial height, possibly chosen using the entire maximizing input but not any individual tuple. Let \(W\) be nonzero and not identically zero modulo any prime factor of \(g\). Suppose every \(p^b\Vert g\) is odd and deep as above and \(M\le g\le M^C\). Then the subcount of the scalar eighth moment on which the auxiliary defect \(\Delta Q\) takes any one prescribed value modulo \(g\) is \(o(T)\) at the growing record inputs. No maximum cell population or assumption on each individual root's Wronskian is needed. For example, for the pure cube and a primitive \(Q=ux+vx^2\), \(W=-6x(u+vx)\), so the coefficient primitivity holds at all primes \(p>3\).

To see this, fix a small \(\delta>0\) and first throw away the tuples with a root satisfying \(\gcd(g,W(x))\ge M^\delta\). For some \(d\mid g\) with \(d\ge M^\delta\), it is a root of \(W(x)\equiv0\bmod d\). For a polynomial of degree \(D_0\ge1\) not identically zero modulo the relevant primes, the [coarse interpolation lemma](extremal-affine-long-primitive-reduction.md#3-all-shared-vertical-divisors-including-critical-primes) with \(D_0+1\) nodes instead of four places all such roots in at most \(D_0^{\omega(d)}\) progressions of pitch
\(\prod_{p^e\Vert d}p^{\lceil e/D_0\rceil}\ge d^{1/D_0}\).
Indeed \(D_0+1\) nodes in distinct such classes would make every coefficient of each Lagrange interpolation summand \(p\)-divisible. For constant \(W\) the root class is empty. The number of possible divisors \(d\) and the number of resulting progressions are subpower. For one root in one such progression, the extremal local-height gain followed by Hölder against the other seven roots is a relative power saving in \(T\), at least \(M^{-\epsilon\delta/(8D_0)}\) up to fixed constants and rounding. Choose intermediate subpower exponents sufficiently small. This argument is for a fixed global \(W,g\), not one chosen after seeing the unknown marked root.

On the remaining tuples define \(v_p\) as the maximum over their eight Wronskian valuations, **truncated at \(b\)** for \(p^b\Vert g\). Their profile obeys \(\prod p^{v_p}\le M^{8\delta}\), with at most \(\tau(g)\) profiles. Omit those entire prime powers with \(v_p>b/10\); their product is at most \(M^{80\delta}\). On the retained modulus \(g'\ge g/M^{80\delta}\) restrict each root to satisfy its profile's valuation caps, dropping any restrictions on the omitted primes. Therefore \(R\le M^{8\delta}\) in (4), \(1+MR^2/g'\ll 1+M^{96\delta}\), and the positive eighth coefficient is bounded using (4) and the trivial squared supremum by \(O_\eta(M^{\eta+120\delta}n^5)\). This includes an arbitrary moving center for the **one fixed** modular count because its Fourier coefficient is dominated by the zero balanced moment. Choose \(\delta\) and then \(\eta\) small compared with the record exponent \(\epsilon\) and absorb the subpower number of profiles. The asserted \(o(T)\) follows. There is no claim for a \(W\) with coefficient content sharing the large depth of \(g\), for a polynomially long list of congruences with a large exponent, or for the unrestricted complement outside this prescribed condition.

## Heterogeneous auxiliary congruence after two actual anchors

Return to the \(m=6,8\) [separable system](two-anchor-separable-polynomial-cut.md). Put one exact condition on \(\sum P_i(x_i)\) and one mod-\(g\) condition on \(\sum Q_i(x_i)\), with independent and parallel slopes defined as there. Assume the coefficient-level nonredundancy, clear all rational slopes by an integer multiplier (this can only enlarge the congruence), and work with a product of deep odd prime powers. On each independent slot require \(v_p(W(P_i,Q_i)(x_i))\le w_p\le b/10\); on each possible outlying slot after translating by a parallel slope \(c\), require \(v_p((Q_i-cP_i)'(x_i))\le w_p\), with the same \(w_p\). On a slot with its own parallel slope \(c\) there is no condition for that one translation. Then on genuinely retained actual roots the bounds are
\[
                  O_\eta\big(M^\eta R^3(1+MR^2/g)n^{m-3}\big).
\]
In particular \(g\gtrsim M\) and \(R=1\), or subpower \(R\), supply one essential six-root modular cut after two actual anchors, without hypotheses on class occupancy. The forms and modulus can depend on those anchors.

For an independent vertex in the exponent argument use (4), and use the supremum for the extra two powers when \(m=8\). For a parallel vertex condition on the original primary frequency, translate by the common parallel slope, and take the conditional outlier second moment with the shifted auxiliary polynomial \(H_i=Q_i-cP_i\). A congruence \(H_i(x)=u\bmod p^b\) with derivative valuation \(t\le w_p\) lifts to a genuine \(p\)-adic root of \(H_i(X)-u\) modulo \(p^{b-t}\) by strong Hensel, since \(b>2t\). There are at most \(\deg H_i\) such roots, so use the common coarser pitch \(p^{b-w_p}\). Thus across primes there are \(M^\eta\) actual residue lanes of combined pitch \(g/R\), and the conditional second moment is \(O_\eta(M^\eta n(1+MR/g))\). It suffices against the scalar parallel moment by the same exponent argument. This root bound also treats a sole outlier, by subtracting the common slope times the exact primary equation. Rank conditions are required on the actual input sets in this adaptive theorem; the preceding extremal treatment of large rank valuations does not automatically apply to an arbitrary anchor-dependent \(W\).

The [integer checks](../experiments/mixed_exact_modular_pitch_checks.py) verify the Taylor normalization with unit and nonunit determinants and the terminal congruences across three distinct prime powers. They are regression tests of the algebraic steps, not an experimental assertion of the analytic estimate.
